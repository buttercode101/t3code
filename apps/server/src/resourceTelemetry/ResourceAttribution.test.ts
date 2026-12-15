import { describe, expect, it } from "@effect/vitest";
import * as Effect from "effect/Effect";

import * as ResourceAttribution from "./ResourceAttribution.ts";

describe("ResourceAttribution", () => {
  it.effect("bounds label cardinality and aggregates excess records", () =>
    Effect.gen(function* () {
      const attribution = yield* ResourceAttribution.ResourceAttribution;
      for (let index = 0; index < 400; index++) {
        yield* attribution.record({
          component: `dynamic-component-${index}`,
          operation: "record",
          logicalWriteBytes: 10,
        });
      }
      // Existing keys continue to receive exact attribution after the cap is reached.
      yield* attribution.record({ component: "dynamic-component-0", operation: "record" });
      const snapshot = yield* attribution.snapshot;

      expect(snapshot.entries).toHaveLength(128);
      expect(
        snapshot.entries.find((entry) => entry.component === "dynamic-component-0")?.count,
      ).toBe(2);
      const overflow = snapshot.entries.find(
        (entry) => entry.component === "other" && entry.operation === "overflow",
      );
      expect(overflow?.count).toBe(273);
      expect(overflow?.logicalWriteBytes).toBe(2_730);
    }).pipe(Effect.provide(ResourceAttribution.layer)),
  );

  it.effect("bounds component and operation label lengths", () =>
    Effect.gen(function* () {
      const attribution = yield* ResourceAttribution.ResourceAttribution;
      yield* attribution.record({
        component: "c".repeat(200),
        operation: "o".repeat(200),
      });
      const snapshot = yield* attribution.snapshot;
      expect(snapshot.entries[0]?.component).toHaveLength(96);
      expect(snapshot.entries[0]?.operation).toHaveLength(96);
    }).pipe(Effect.provide(ResourceAttribution.layer)),
  );
});
