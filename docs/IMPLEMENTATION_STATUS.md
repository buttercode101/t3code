# Implementation and release status

Last updated: 15 December 2026

This document separates code present in the repository from behavior that has passed a build, test or deployment check. A commit is not evidence that a binary works.

## Product identity

- Working product label: Agent Platform (not a final brand decision).
- Independent CLI package: `@buttercode/agent-platform`.
- Executable: `agent-platform`.
- Independent mobile application identifiers and URL schemes are configured.
- Inherited T3 Code hosted authentication, relay URLs, package defaults and updater ownership are not product dependencies.
- The source repository is derived from the MIT-licensed upstream project; upstream copyright and trademark notices remain.

## Implemented in source

- Resource attribution stores at most 128 label pairs, bounds labels to 96 characters and aggregates excess cardinality into an overflow entry.
- Live thread streams have a 1,000-item / 8 MiB retained-buffer budget and coalesce replaceable updates.
- Provider turn starts are globally admission-limited. The default is 4 concurrent turns; `AGENT_PLATFORM_MAX_CONCURRENT_TURNS` is clamped to 1–16.
- Development child processes use an Agent Platform environment allowlist and strip inherited T3 and legacy Clerk credentials.
- Hosted auth and relay configuration require explicit product-owned values. Hosted pairing is disabled when those values are absent.
- Direct LAN and private-network pairing paths are documented. The host remains the execution environment.

## Present but not yet release-verified

- Electron desktop application.
- Expo / React Native mobile application.
- Server orchestration and provider adapters.
- Astro marketing website.
- Linux desktop preview and Android debug APK workflow.
- Draft-release assembly workflow, gated on a successful build for the exact commit.

## Not implemented or not yet verified

- Per-agent and per-thread CPU, memory, process-count and disk quotas enforced at the OS boundary.
- Per-environment resource profiles and a durable resource-aware waiting state.
- A bounded admission wait queue with user-visible queue position and recovery after server restart.
- A product-operated hosted identity service and remote relay.
- Signed Linux, macOS or Windows production installers.
- Signed Android release APK/AAB and iOS provisioning / App Store distribution.
- Production domain, production deployment and public release.
- Sustained-load evidence for 1 / 5 / 10 / 20 concurrent agents, process-leak checks and constrained-memory recovery.

## Deployments

- Marketing preview: https://agent-platform-site-git-butter-ff8293-butters-projects-ad226a08.vercel.app/
- The preview deployment existed before the latest documentation changes. The latest site revision still needs a successful deployment and route smoke test.
- No production custom domain has been selected or verified.

## Release acceptance gates

1. The full CI workflow passes on the exact release commit.
2. Linux AppImage and Android debug APK workflows both complete and their uploaded artifacts pass identity and checksum checks.
3. Desktop launches, pairs to a local server, runs a provider task, displays output and diffs, and recovers after server/client disconnects.
4. Android installs, pairs to the same host, displays live state, approves a consequential action and reconnects without replaying stale commands.
5. Resource admission and live-stream buffers survive sustained concurrent load, event floods, large histories, quota waits and process restarts.
6. No build silently reads upstream credentials, hosted services, signing identities or app-store identifiers.
7. Production signing, privacy/terms, support and a real product domain are completed before a public release.

Until those gates pass, describe the product as an active development preview, not production-ready software.
