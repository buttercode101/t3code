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
  "AGENT_PLATFORM_APPLE_TEAM_ID",
  "AGENT_PLATFORM_MACOS_PROVISIONING_PROFILE",
  "AGENT_PLATFORM_CLERK_PASSKEY_RP_DOMAINS",
  "AGENT_PLATFORM_DESKTOP_PLATFORM",
  "AGENT_PLATFORM_DESKTOP_TARGET",
  "AGENT_PLATFORM_DESKTOP_ARCH",
  "AGENT_PLATFORM_DESKTOP_VERSION",
  "AGENT_PLATFORM_DESKTOP_OUTPUT_DIR",
  "AGENT_PLATFORM_DESKTOP_SKIP_BUILD",
  "AGENT_PLATFORM_DESKTOP_KEEP_STAGE",
  "AGENT_PLATFORM_DESKTOP_SIGNED",
  "AGENT_PLATFORM_DESKTOP_VERBOSE",
  "AGENT_PLATFORM_DESKTOP_MOCK_UPDATES",
  "AGENT_PLATFORM_DESKTOP_MOCK_UPDATE_SERVER_PORT",
  "AGENT_PLATFORM_DESKTOP_WSL_RUNTIME",
  "AGENT_PLATFORM_DESKTOP_REUSE_RESOURCE_MONITOR",
  "AGENT_PLATFORM_DESKTOP_REUSE_LINUX_CAPTURE_HELPERS",
  "AGENT_PLATFORM_DESKTOP_UNTRUSTED_BUNDLE",
  "AGENT_PLATFORM_DESKTOP_UPDATE_REPOSITORY",
  "AGENT_PLATFORM_DESKTOP_APP_USER_MODEL_ID",
  "AGENT_PLATFORM_DESKTOP_LAN_HOST",
  "AGENT_PLATFORM_DESKTOP_HTTPS_ENDPOINTS",
  "AGENT_PLATFORM_DEV_REMOTE_SERVER_ENTRY_PATH",
  "AGENT_PLATFORM_COMMIT_HASH",
  "AGENT_PLATFORM_HOME",
  "AGENT_PLATFORM_MODE",
  "AGENT_PLATFORM_PORT",
  "AGENT_PLATFORM_HOST",
  "AGENT_PLATFORM_LAN",
  "AGENT_PLATFORM_NO_BROWSER",
  "AGENT_PLATFORM_LOG_LEVEL",
  "AGENT_PLATFORM_TRACE_FILE",
  "AGENT_PLATFORM_TRACE_MAX_FILES",
  "AGENT_PLATFORM_TRACE_MIN_LEVEL",
  "AGENT_PLATFORM_TRACE_TIMING_ENABLED",
  "AGENT_PLATFORM_TRACE_MAX_BYTES",
  "AGENT_PLATFORM_TRACE_BATCH_WINDOW_MS",
  "AGENT_PLATFORM_AUTO_BOOTSTRAP_PROJECT_FROM_CWD",
  "AGENT_PLATFORM_LOG_WS_EVENTS",
  "AGENT_PLATFORM_TAILSCALE_SERVE",
  "AGENT_PLATFORM_TAILSCALE_SERVE_PORT",
  "AGENT_PLATFORM_DEV_AUTH_TOKEN",
  "AGENT_PLATFORM_FEATURE_FLAGS",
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
