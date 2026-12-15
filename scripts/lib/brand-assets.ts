import { generateAgentPlatformIcons } from "./generate-agent-platform-icons.ts";

// Build-time only: create deterministic product icons before native/web bundlers read these paths.
generateAgentPlatformIcons();

const iconPng = "assets/generated/agent-platform-icon.png";
const iconIco = "assets/generated/agent-platform-icon.ico";
const favicon16 = "assets/generated/agent-platform-icon-16.png";
const favicon32 = "assets/generated/agent-platform-icon-32.png";
const appleTouch = "assets/generated/agent-platform-icon-180.png";
const pwa192 = "assets/generated/agent-platform-icon-192.png";
const pwa512 = "assets/generated/agent-platform-icon-512.png";
const manifest = "assets/generated/agent-platform.webmanifest";
const faviconSvg = "apps/site/public/favicon.svg";

export const BRAND_ASSET_PATHS = {
  developmentIconComposerProject: iconPng,
  developmentDesktopIconPng: iconPng,
  developmentMacIconPng: iconPng,
  developmentLinuxIconPng: iconPng,
  developmentWindowsIconIco: iconIco,
  developmentIosIconPng: iconPng,
  developmentUniversalIconPng: iconPng,
  developmentWebFaviconSvg: faviconSvg,
  developmentWebFaviconIco: iconIco,
  developmentWebFavicon16Png: favicon16,
  developmentWebFavicon32Png: favicon32,
  developmentWebAppleTouchIconPng: appleTouch,
  developmentWebPwaIcon192Png: pwa192,
  developmentWebPwaIcon512Png: pwa512,
  developmentWebPwaMaskableIcon512Png: pwa512,
  developmentWebManifestPath: manifest,

  nightlyIconComposerProject: iconPng,
  nightlyDesktopIconPng: iconPng,
  nightlyMacIconPng: iconPng,
  nightlyLinuxIconPng: iconPng,
  nightlyWindowsIconIco: iconIco,
  nightlyIosIconPng: iconPng,
  nightlyUniversalIconPng: iconPng,
  nightlyWebFaviconSvg: faviconSvg,
  nightlyWebFaviconIco: iconIco,
  nightlyWebFavicon16Png: favicon16,
  nightlyWebFavicon32Png: favicon32,
  nightlyWebAppleTouchIconPng: appleTouch,
  nightlyWebPwaIcon192Png: pwa192,
  nightlyWebPwaIcon512Png: pwa512,
  nightlyWebPwaMaskableIcon512Png: pwa512,
  nightlyWebManifestPath: manifest,

  productionIconComposerProject: iconPng,
  productionDesktopIconPng: iconPng,
  productionMacIconPng: iconPng,
  productionLinuxIconPng: iconPng,
  productionWindowsIconIco: iconIco,
  productionIosIconPng: iconPng,
  productionUniversalIconPng: iconPng,
  productionWebFaviconSvg: faviconSvg,
  productionWebFaviconIco: iconIco,
  productionWebFavicon16Png: favicon16,
  productionWebFavicon32Png: favicon32,
  productionWebAppleTouchIconPng: appleTouch,
  productionWebPwaIcon192Png: pwa192,
  productionWebPwaIcon512Png: pwa512,
  productionWebPwaMaskableIcon512Png: pwa512,
  productionWebManifestPath: manifest,
} as const;


export const WEB_ASSET_CHANNELS = ["latest", "nightly"] as const;
export type WebAssetChannel = (typeof WEB_ASSET_CHANNELS)[number];
export type WebAssetBrand = "development" | "nightly" | "production";

export function resolveWebAssetBrandForChannel(channel: WebAssetChannel): WebAssetBrand {
  return channel === "nightly" ? "nightly" : "production";
}

export interface WebIconOverride {
  readonly sourceRelativePath: string;
  readonly targetRelativePath: string;
}

export function resolveWebIconOverrides(
  brand: WebAssetBrand,
  targetDirectory: string,
): ReadonlyArray<WebIconOverride> {
  const assets = {
    development: [
      { sourceRelativePath: BRAND_ASSET_PATHS.developmentWebFaviconSvg, fileName: "favicon.svg" },
      { sourceRelativePath: BRAND_ASSET_PATHS.developmentWebFaviconIco, fileName: "favicon.ico" },
      { sourceRelativePath: BRAND_ASSET_PATHS.developmentWebFavicon16Png, fileName: "favicon-16x16.png" },
      { sourceRelativePath: BRAND_ASSET_PATHS.developmentWebFavicon32Png, fileName: "favicon-32x32.png" },
      { sourceRelativePath: BRAND_ASSET_PATHS.developmentWebAppleTouchIconPng, fileName: "apple-touch-icon.png" },
      { sourceRelativePath: BRAND_ASSET_PATHS.developmentWebPwaIcon192Png, fileName: "icon-192x192.png" },
      { sourceRelativePath: BRAND_ASSET_PATHS.developmentWebPwaIcon512Png, fileName: "icon-512x512.png" },
      { sourceRelativePath: BRAND_ASSET_PATHS.developmentWebManifestPath, fileName: "manifest.webmanifest" },
    ],
    nightly: [
      { sourceRelativePath: BRAND_ASSET_PATHS.nightlyWebFaviconSvg, fileName: "favicon.svg" },
      { sourceRelativePath: BRAND_ASSET_PATHS.nightlyWebFaviconIco, fileName: "favicon.ico" },
      { sourceRelativePath: BRAND_ASSET_PATHS.nightlyWebFavicon16Png, fileName: "favicon-16x16.png" },
      { sourceRelativePath: BRAND_ASSET_PATHS.nightlyWebFavicon32Png, fileName: "favicon-32x32.png" },
      { sourceRelativePath: BRAND_ASSET_PATHS.nightlyWebAppleTouchIconPng, fileName: "apple-touch-icon.png" },
      { sourceRelativePath: BRAND_ASSET_PATHS.nightlyWebPwaIcon192Png, fileName: "icon-192x192.png" },
      { sourceRelativePath: BRAND_ASSET_PATHS.nightlyWebPwaIcon512Png, fileName: "icon-512x512.png" },
      { sourceRelativePath: BRAND_ASSET_PATHS.nightlyWebManifestPath, fileName: "manifest.webmanifest" },
    ],
    production: [
      { sourceRelativePath: BRAND_ASSET_PATHS.productionWebFaviconSvg, fileName: "favicon.svg" },
      { sourceRelativePath: BRAND_ASSET_PATHS.productionWebFaviconIco, fileName: "favicon.ico" },
      { sourceRelativePath: BRAND_ASSET_PATHS.productionWebFavicon16Png, fileName: "favicon-16x16.png" },
      { sourceRelativePath: BRAND_ASSET_PATHS.productionWebFavicon32Png, fileName: "favicon-32x32.png" },
      { sourceRelativePath: BRAND_ASSET_PATHS.productionWebAppleTouchIconPng, fileName: "apple-touch-icon.png" },
      { sourceRelativePath: BRAND_ASSET_PATHS.productionWebPwaIcon192Png, fileName: "icon-192x192.png" },
      { sourceRelativePath: BRAND_ASSET_PATHS.productionWebPwaIcon512Png, fileName: "icon-512x512.png" },
      { sourceRelativePath: BRAND_ASSET_PATHS.productionWebManifestPath, fileName: "manifest.webmanifest" },
    ],
  } satisfies Record<WebAssetBrand, ReadonlyArray<{ readonly sourceRelativePath: string; readonly fileName: string }>>;

  return assets[brand].map(({ sourceRelativePath, fileName }) => ({
    sourceRelativePath,
    targetRelativePath: \`\${targetDirectory.replace(/[\\\\/]+$/u, "")}/\${fileName}\`,
  }));
}
