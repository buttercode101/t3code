import type { ResourceAttributionEntry, ResourceAttributionSnapshot } from "@t3tools/contracts";
import * as Context from "effect/Context";
import * as DateTime from "effect/DateTime";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Ref from "effect/Ref";

export interface ResourceAttributionRecord {
  readonly component: string;
  readonly operation: string;
  readonly logicalReadBytes?: number;
  readonly logicalWriteBytes?: number;
  readonly count?: number;
  readonly durationMs?: number;
}

export class ResourceAttribution extends Context.Service<
  ResourceAttribution,
  {
    readonly record: (input: ResourceAttributionRecord) => Effect.Effect<void>;
    readonly snapshot: Effect.Effect<ResourceAttributionSnapshot>;
  }
>()("t3/resourceTelemetry/ResourceAttribution") {}

const MAX_ENTRIES = 128;
const MAX_LABEL_LENGTH = 96;
const OVERFLOW_KEY = "\u0000resource-attribution-overflow";
const OVERFLOW_ENTRY = { component: "other", operation: "overflow" } as const;

function boundedLabel(value: string): string {
  return value.slice(0, MAX_LABEL_LENGTH);
}

function key(input: Pick<ResourceAttributionRecord, "component" | "operation">): string {
  return `entry:${boundedLabel(input.component)}\u0000${boundedLabel(input.operation)}`;
}

function nonNegativeInteger(value: number | undefined, fallback: number): number {
  if (value === undefined) return fallback;
  if (!Number.isFinite(value)) return 0;
  return Math.min(Number.MAX_SAFE_INTEGER, Math.max(0, Math.round(value)));
}

function saturatingAdd(current: number, next: number): number {
  return Math.min(Number.MAX_SAFE_INTEGER, current + next);
}

function add(
  current: ResourceAttributionEntry | undefined,
  input: Pick<ResourceAttributionRecord, "component" | "operation"> & {
    readonly logicalReadBytes?: number;
    readonly logicalWriteBytes?: number;
    readonly count?: number;
    readonly durationMs?: number;
  },
): ResourceAttributionEntry {
  return {
    component: input.component,
    operation: input.operation,
    logicalReadBytes:
      saturatingAdd(current?.logicalReadBytes ?? 0, nonNegativeInteger(input.logicalReadBytes, 0)),
    logicalWriteBytes:
      saturatingAdd(current?.logicalWriteBytes ?? 0, nonNegativeInteger(input.logicalWriteBytes, 0)),
    count: saturatingAdd(current?.count ?? 0, nonNegativeInteger(input.count, 1)),
    durationMs: saturatingAdd(current?.durationMs ?? 0, nonNegativeInteger(input.durationMs, 0)),
  };
}

const make = Effect.fn("resourceTelemetry.resourceAttribution.make")(function* () {
  const entries = yield* Ref.make(new Map<string, ResourceAttributionEntry>());

  const record: ResourceAttribution["Service"]["record"] = (input) =>
    Ref.update(entries, (current) => {
      const next = new Map(current);
      const entryKey = key(input);
      const existing = next.get(entryKey);
      if (existing !== undefined) {
        next.set(entryKey, add(existing, {
          ...input,
          component: boundedLabel(input.component),
          operation: boundedLabel(input.operation),
        }));
        return next;
      }

      // Reserve one slot for overflow so dynamic labels cannot grow this map without bound.
      if (next.size >= MAX_ENTRIES - 1) {
        const overflow = next.get(OVERFLOW_KEY);
        next.set(OVERFLOW_KEY, add(overflow, {
          ...OVERFLOW_ENTRY,
          logicalReadBytes: input.logicalReadBytes,
          logicalWriteBytes: input.logicalWriteBytes,
          count: input.count,
          durationMs: input.durationMs,
        }));
        return next;
      }

      next.set(entryKey, add(undefined, {
        component: boundedLabel(input.component),
        operation: boundedLabel(input.operation),
        logicalReadBytes: input.logicalReadBytes,
        logicalWriteBytes: input.logicalWriteBytes,
        count: input.count,
        durationMs: input.durationMs,
      }));
      return next;
    });

  return ResourceAttribution.of({
    record,
    snapshot: Effect.gen(function* () {
      const readAt = yield* DateTime.now;
      const current = yield* Ref.get(entries);
      return {
        readAt,
        entries: [...current.values()].toSorted(
          (left, right) => right.logicalWriteBytes - left.logicalWriteBytes,
        ),
      };
    }),
  });
});

export const layer = Layer.effect(ResourceAttribution, make());
