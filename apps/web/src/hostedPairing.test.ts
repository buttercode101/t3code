import { afterEach, describe, expect, it, vi } from "vite-plus/test";

import {
  buildHostedPairingUrl,
  buildHostedChannelSelectionUrl,
  configuredHostedAppUrl,
  isHostedStaticApp,
  hasHostedPairingRequest,
  readHostedPairingRequest,
} from "./hostedPairing";

describe("hostedPairing", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("uses the desktop's explicitly bundled hosted origin when present", () => {
    vi.stubEnv("VITE_HOSTED_APP_URL", "");
    vi.stubGlobal("window", {
      desktopBridge: {
        connectConfig: {
          clerkPublishableKey: "pk_test",
          clerkJwtTemplate: "agent-platform",
          relayUrl: "https://relay.example.test",
          hostedAppUrl: "https://desktop-auth.example.test",
        },
      },
    });
    expect(configuredHostedAppUrl()).toBe("https://desktop-auth.example.test");
  });

  it("does not enable hosted pairing without an explicit product-owned hosted URL", () => {
    vi.stubEnv("VITE_HOSTED_APP_URL", "");
    expect(isHostedStaticApp(new URL("https://preview.agent-platform.example"))).toBe(false);
    expect(() => buildHostedPairingUrl({ host: "127.0.0.1:3773", token: "token" })).toThrow(
      "Hosted pairing is disabled until Agent Platform operates its own hosted service.",
    );
    expect(() => buildHostedChannelSelectionUrl({ channel: "latest" })).toThrow(
      "Hosted channel selection is disabled until Agent Platform operates its own hosted service.",
    );
  });

  it("reads hosted pairing host and query token parameters", () => {
    const url = new URL("https://auth.agent-platform.example/pair?host=100.64.1.2:3773&token=ABCD1234");

    expect(readHostedPairingRequest(url)).toEqual({
      host: "100.64.1.2:3773",
      token: "ABCD1234",
      label: "",
    });
    expect(hasHostedPairingRequest(url)).toBe(true);
  });

  it("prefers hash tokens so generated hosted links do not put credentials in search params", () => {
    vi.stubEnv("VITE_HOSTED_APP_URL", "https://preview.agent-platform.example");

    const url = new URL(
      buildHostedPairingUrl({
        host: "https://backend.example.com:3773",
        token: "pairing-token",
        label: "Workstation",
      }),
    );

    expect(url.origin).toBe("https://preview.agent-platform.example");
    expect(url.pathname).toBe("/pair");
    expect(url.searchParams.get("host")).toBe("https://backend.example.com:3773");
    expect(url.searchParams.get("label")).toBe("Workstation");
    expect(url.searchParams.has("token")).toBe(false);
    expect(url.hash).toBe("#token=pairing-token");
  });
});
