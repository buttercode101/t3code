// oxlint-disable effecttsgo/node-builtin-import -- Tests verify product env isolation from legacy developer files.
import * as NodeFS from "node:fs";
import * as NodeOS from "node:os";
import * as NodePath from "node:path";
import { afterEach, describe, expect, it } from "vite-plus/test";

import { loadAgentPlatformEnv } from "./agent-platform-env.ts";

const temporaryDirectories: string[] = [];

afterEach(() => {
  for (const directory of temporaryDirectories.splice(0)) {
    NodeFS.rmSync(directory, { recursive: true, force: true });
  }
});

describe("loadAgentPlatformEnv", () => {
  it("loads only Agent Platform values and ignores inherited T3 credentials", () => {
    const repoRoot = makeTemporaryDirectory();
    NodeFS.writeFileSync(
      NodePath.join(repoRoot, ".env"),
      [
        "AGENT_PLATFORM_RELAY_URL=https://relay-root.example.test",
        "AGENT_PLATFORM_CLERK_PUBLISHABLE_KEY=pk_root",
        "T3CODE_RELAY_URL=https://legacy.example.test",
        "T3CODE_CLERK_PUBLISHABLE_KEY=pk_legacy",
        "EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_legacy_public",
      ].join("\n"),
    );
    NodeFS.writeFileSync(
      NodePath.join(repoRoot, ".env.local"),
      [
        "AGENT_PLATFORM_RELAY_URL=https://relay-local.example.test",
        "T3CODE_RELAY_URL=https://legacy-local.example.test",
      ].join("\n"),
    );

    const env = loadAgentPlatformEnv({
      repoRoot,
      baseEnv: {
        AGENT_PLATFORM_RELAY_URL: "https://relay-ci.example.test",
        T3CODE_RELAY_URL: "https://legacy-ci.example.test",
        T3CODE_CLERK_PUBLISHABLE_KEY: "pk_legacy_ci",
      },
    });

    expect(env.AGENT_PLATFORM_RELAY_URL).toBe("https://relay-ci.example.test");
    expect(env.AGENT_PLATFORM_CLERK_PUBLISHABLE_KEY).toBeUndefined();
    expect(Object.keys(env)).not.toContain("T3CODE_RELAY_URL");
    expect(Object.keys(env)).not.toContain("T3CODE_CLERK_PUBLISHABLE_KEY");
    expect(Object.keys(env)).not.toContain("EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY");
  });

  it("does not materialize undefined environment variables", () => {
    const env = loadAgentPlatformEnv({ baseEnv: {}, repoRoot: makeTemporaryDirectory() });
    expect(Object.values(env).every((value) => value !== "undefined")).toBe(true);
    expect(env.AGENT_PLATFORM_RELAY_URL).toBeUndefined();
  });
});

function makeTemporaryDirectory() {
  const directory = NodeFS.mkdtempSync(NodePath.join(NodeOS.tmpdir(), "agent-platform-env-"));
  temporaryDirectories.push(directory);
  return directory;
}
