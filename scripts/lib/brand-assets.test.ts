import { describe, expect, it } from "vite-plus/test";

import {
  BRAND_ASSET_PATHS,
  WEB_ASSET_CHANNELS,
  resolveWebAssetBrandForChannel,
  resolveWebIconOverrides,
} from "./brand-assets.ts";

describe("web brand assets", () => {
  it("maps release channels to independent product asset brands", () => {
    expect(WEB_ASSET_CHANNELS).toEqual(["latest", "nightly"]);
    expect(resolveWebAssetBrandForChannel("latest")).toBe("production");
    expect(resolveWebAssetBrandForChannel("nightly")).toBe("nightly");
  });

  it("emits every required web icon and manifest override", () => {
    const overrides = resolveWebIconOverrides("production", "/tmp/agent-platform-web");
    expect(overrides.map((item) => item.targetRelativePath)).toEqual([
      "/tmp/agent-platform-web/favicon.svg",
      "/tmp/agent-platform-web/favicon.ico",
      "/tmp/agent-platform-web/favicon-16x16.png",
      "/tmp/agent-platform-web/favicon-32x32.png",
      "/tmp/agent-platform-web/apple-touch-icon.png",
      "/tmp/agent-platform-web/icon-192x192.png",
      "/tmp/agent-platform-web/icon-512x512.png",
      "/tmp/agent-platform-web/manifest.webmanifest",
    ]);
    expect(overrides[0]?.sourceRelativePath).toBe(BRAND_ASSET_PATHS.productionWebFaviconSvg);
    expect(overrides.at(-1)?.sourceRelativePath).toBe(BRAND_ASSET_PATHS.productionWebManifestPath);
  });
});
