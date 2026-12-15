// oxlint-disable effecttsgo/node-builtin-import -- Expo app config runs before an Effect runtime exists.
import * as NodeFS from "node:fs";
import * as NodePath from "node:path";
import * as NodeURL from "node:url";
import * as NodeUtil from "node:util";

type Environment = Readonly<Record<string, string | undefined>>;

const REPO_ROOT = NodePath.resolve(NodeURL.fileURLToPath(import.meta.url), "../../..");
const AGENT_PLATFORM_KEYS = [
  "APP_VARIANT",
  "AGENT_PLATFORM_IOS_PERSONAL_TEAM",
  "AGENT_PLATFORM_IOS_PERSONAL_TEAM_BUNDLE_IDENTIFIER",
  "AGENT_PLATFORM_RELAY_URL",
  "AGENT_PLATFORM_MOBILE_VERSION",
  "AGENT_PLATFORM_MOBILE_VERSION_POLICY",
  "AGENT_PLATFORM_ANDROID_GOOGLE_SERVICES_FILE",
  "AGENT_PLATFORM_CLERK_PUBLISHABLE_KEY",
  "AGENT_PLATFORM_CLERK_JWT_TEMPLATE",
  "AGENT_PLATFORM_CLERK_GOOGLE_WEB_CLIENT_ID",
  "AGENT_PLATFORM_CLERK_GOOGLE_IOS_CLIENT_ID",
  "AGENT_PLATFORM_CLERK_GOOGLE_ANDROID_CLIENT_ID",
  "AGENT_PLATFORM_CLERK_GOOGLE_IOS_URL_SCHEME",
  "AGENT_PLATFORM_OTLP_TRACES_URL",
  "AGENT_PLATFORM_OTLP_TRACES_DATASET",
  "AGENT_PLATFORM_OTLP_TRACES_TOKEN",
  "AGENT_PLATFORM_SHOWCASE_CAPTURE_BUILD",
] as const;

function readEnvFile(path: string): Record<string, string | undefined> {
  return NodeFS.existsSync(path) ? NodeUtil.parseEnv(NodeFS.readFileSync(path, "utf8")) : {};
}

/**
 * Read only this product's build configuration. Inherited T3 Code variables and credentials are
 * intentionally excluded, even if they remain in a developer's old .env file.
 */
export function loadAgentPlatformEnv(input?: {
  readonly baseEnv?: Environment;
  readonly repoRoot?: string;
}): Record<(typeof AGENT_PLATFORM_KEYS)[number], string | undefined> {
  const repoRoot = input?.repoRoot ?? REPO_ROOT;
  const merged = {
    ...readEnvFile(NodePath.join(repoRoot, ".env")),
    ...readEnvFile(NodePath.join(repoRoot, ".env.local")),
    ...(input?.baseEnv ?? process.env),
  };
  const entries = AGENT_PLATFORM_KEYS.flatMap((key) => {
    const value = merged[key];
    return typeof value === "string" && value.length > 0 ? [[key, value] as const] : [];
  });
  return Object.fromEntries(entries) as Record<
    (typeof AGENT_PLATFORM_KEYS)[number],
    string | undefined
  >;
}
