# Agent Platform

> Working name. Independent multi-agent orchestration product in active development.

Agent Platform is being built as a dependable control plane for coding agents across desktop, mobile, and self-hosted Linux environments. The goal is not to maximize feature count; it is to make concurrent agent work observable, bounded, recoverable, and safe to supervise.

**This is not a stable release.** Desktop and mobile application identities are being separated from the inherited project. Public installers, hosted accounts, and production remote relay are not available yet.

## Product surfaces

- **Desktop application:** local execution host, isolated workspaces, terminals, diffs, approvals, and supervised native helpers.
- **Mobile application:** remote session inspection, approvals, notifications, and safe recovery.
- **Self-hosted runtime:** Linux/VPS-first execution with explicit resource budgets and process lifecycle management.
- **Public website:** [Agent Platform preview](https://agent-platform-site-git-butter-ff8293-butters-projects-ad226a08.vercel.app/).

## Engineering priorities

1. Enforce global and per-agent resource budgets instead of merely displaying usage.
2. Bound event queues, history, telemetry cardinality, process trees, and retained state.
3. Make provider completion, cancellation, quota waits, and reconnect recovery deterministic.
4. Prefer accessibility-tree computer control; make vision and continuous capture explicit opt-in modes.
5. Keep credentials, permissions, and remote access transparent and least-privileged.
6. Verify the complete desktop, mobile, server, and web workflows under concurrent load.

See [Product direction](./docs/PRODUCT_DIRECTION.md) for the current architecture and acceptance requirements.

## Development status

- Marketing website: Vercel preview exists; the latest documentation changes still need a successful redeploy and route smoke test.
- Server: bounded resource attribution, bounded live-stream buffers, and global provider-turn admission (default 4, configurable 1–16) are implemented in source. Per-agent OS-enforced CPU/memory/process quotas are not yet implemented.
- Desktop: independent package/update identity and product-owned hosted-auth gating are in source; installer build and runtime workflows are not yet verified.
- Mobile: independent Android/iOS identifiers, deep links and environment isolation are in source; the Android preview APK workflow has not yet passed.
- Releases: no signed public installers or store builds have been published.
- Hosted accounts and managed relay: intentionally disabled until Agent Platform operates its own services.

See [Implementation status](./docs/IMPLEMENTATION_STATUS.md) for the exact distinction between source implementation, verified builds, deployments and outstanding acceptance gates.

Do not use this branch as a production deployment or connect it to sensitive production credentials.

## Engineering foundation and attribution

This repository began as a fork of [pingdotgg/t3code](https://github.com/pingdotgg/t3code). The existing codebase is an engineering foundation, not the product identity or hosted infrastructure for Agent Platform. Upstream license and copyright notices are retained; this repository does not claim authorship of inherited code.

The independent product must not reuse T3 Code branding, app-store identifiers, EAS project IDs, hosted credentials, relay services, or release infrastructure.

## License

See [LICENSE](./LICENSE). Inherited third-party notices and license obligations remain applicable.
