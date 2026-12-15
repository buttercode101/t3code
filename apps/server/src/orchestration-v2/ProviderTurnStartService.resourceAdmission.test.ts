import { describe, expect, it } from "vite-plus/test";

import {
  DEFAULT_MAX_CONCURRENT_PROVIDER_TURNS,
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
