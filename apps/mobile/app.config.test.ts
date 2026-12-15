import { afterEach, expect, it, vi } from "vite-plus/test";

// Keep config parsing independent of local env files and signing credentials.
vi.mock("../../scripts/lib/agent-platform-env.ts", () => ({
  loadAgentPlatformEnv: () => ({
    APP_VARIANT: process.env.APP_VARIANT,
    AGENT_PLATFORM_IOS_PERSONAL_TEAM: process.env.AGENT_PLATFORM_IOS_PERSONAL_TEAM,
    AGENT_PLATFORM_IOS_PERSONAL_TEAM_BUNDLE_IDENTIFIER:
      process.env.AGENT_PLATFORM_IOS_PERSONAL_TEAM_BUNDLE_IDENTIFIER,
  }),
}));

afterEach(() => {
  vi.unstubAllEnvs();
});

async function loadConfig(variant: string | undefined) {
  vi.resetModules();
  vi.stubEnv("APP_VARIANT", variant);
  return (await import("./app.config.ts")).default;
}

it.each(["prod"])("rejects APP_VARIANT=%j before selecting production IDs", async (value) => {
  await expect(loadConfig(value)).rejects.toThrow(
    "APP_VARIANT must be development, preview, or production.",
  );
});

it.each([
  [undefined, "Agent Platform", "agent-platform", "systems.buttercode.agentplatform"],
  ["production", "Agent Platform", "agent-platform", "systems.buttercode.agentplatform"],
  [
    "preview",
    "Agent Platform Preview",
    "agent-platform-preview",
    "systems.buttercode.agentplatform.preview",
  ],
  [
    "development",
    "Agent Platform Dev",
    "agent-platform-dev",
    "systems.buttercode.agentplatform.dev",
  ],
])("uses independent app identity for APP_VARIANT=%j", async (value, name, scheme, identifier) => {
  const config = await loadConfig(value);
  expect(config.name).toBe(name);
  expect(config.slug).toBe("agent-platform");
  expect(config.scheme).toBe(scheme);
  expect(config.ios?.bundleIdentifier).toBe(identifier);
  expect(config.android?.package).toBe(identifier);
  expect(config.version).toBe("0.1.0");
  expect(config.updates?.enabled).toBe(false);
  expect(config.updates?.url).toBeUndefined();
  expect(config.owner).toBeUndefined();
  expect(config.ios?.appleTeamId).toBeUndefined();
  expect(config.ios?.associatedDomains).toBeUndefined();
  expect(config.android?.intentFilters).toBeUndefined();
  expect((config.extra as { eas?: { projectId?: string } }).eas?.projectId).toBeUndefined();
  expect((config.extra as { relay?: { url?: string | null } }).relay?.url).toBeNull();
  expect((config.extra as { clerk?: { publishableKey?: string | null } }).clerk?.publishableKey).toBeNull();
  expect(String(config.icon)).toContain("assets/generated/agent-platform-icon.png");
  expect(String(config.android?.adaptiveIcon?.foregroundImage)).toContain(
    "assets/generated/agent-platform-mark.png",
  );
});
