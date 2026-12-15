import * as Effect from "effect/Effect";
import { describe, expect, it } from "vite-plus/test";

import {
  DEFAULT_MAX_CONCURRENT_PROVIDER_TURNS,
  makeProviderTurnAdmission,
  MAX_CONCURRENT_PROVIDER_TURNS,
  normalizeMaxConcurrentProviderTurns,
} from "./ProviderTurnStartService.ts";

describe("normalizeMaxConcurrentProviderTurns", () => {
  it("uses the conservative default for non-finite values", () => {
    expect(normalizeMaxConcurrentProviderTurns(Number.NaN)).toBe(
      DEFAULT_MAX_CONCURRENT_PROVIDER_TURNS,
    );
    expect(normalizeMaxConcurrentProviderTurns(Number.POSITIVE_INFINITY)).toBe(
      DEFAULT_MAX_CONCURRENT_PROVIDER_TURNS,
    );
  });

  it("clamps the configured limit to the supported range", () => {
    expect(normalizeMaxConcurrentProviderTurns(-4)).toBe(1);
    expect(normalizeMaxConcurrentProviderTurns(0)).toBe(1);
    expect(normalizeMaxConcurrentProviderTurns(1.9)).toBe(1);
    expect(normalizeMaxConcurrentProviderTurns(4)).toBe(4);
    expect(normalizeMaxConcurrentProviderTurns(80)).toBe(MAX_CONCURRENT_PROVIDER_TURNS);
  });
});

it("never admits more provider turns than the configured limit under contention", async () => {
  const limit = 3;
  const admission = await Effect.runPromise(makeProviderTurnAdmission(limit));
  let active = 0;
  let peak = 0;

  await Promise.all(
    Array.from({ length: 48 }, () =>
      Effect.runPromise(
        admission.withPermits(1)(
          Effect.gen(function* () {
            active += 1;
            peak = Math.max(peak, active);
            yield* Effect.sleep("5 millis");
            active -= 1;
          }),
        ),
      ),
    ),
  );

  expect(peak).toBe(limit);
  expect(active).toBe(0);
});
