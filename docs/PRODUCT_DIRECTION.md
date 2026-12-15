# Product Direction

> Status: active product constraints for the independent product built from this repository.
> This document does not grant permission to ship T3 Code branding, trademarks, icons, copy, or trade dress.

## Product promise

A dependable control plane for running and supervising multiple coding agents across local machines and remote environments, without requiring high-end hardware or surrendering control of credentials, permissions, or compute.

The product wins through bounded resource use, predictable orchestration, useful remote control, and honest operational visibility. It does not win by maximizing feature count.

## First-class product surfaces

These are one product, sharing contracts, server behavior, identity, environment connections, and product language.

1. **Public website and marketing**
   - Independent product identity and original visual system.
   - Explain the problem, operating model, resource guarantees, privacy and permission model.
   - Show real desktop and mobile product states, not fabricated feature mockups presented as shipped functionality.
   - Clear platform downloads, setup, documentation, compatibility, changelog, and support.
   - Feature claims must be linked to verified implementation and release status.
2. **Desktop application**
   - Primary local execution host and full control surface.
   - Workspaces, isolated worktrees, agent runs, diffs, terminals, approvals, environment management, resource budgets, and recovery.
   - Native OS integrations are isolated behind supervised helpers; a failed helper must not freeze the renderer or orchestration server.
   - Linux is a first-class target alongside macOS and Windows.
3. **Mobile application**
   - First-class remote control surface, not a reduced marketing companion.
   - Secure pairing and environment switching, run status, approvals, notifications, conversation inspection, diffs, and safe recovery actions.
   - Offline and reconnect states must be explicit; stale state must never imply a live command succeeded.
   - Keep expensive desktop-only operations on the execution host and expose clear remote capability boundaries.

## Non-negotiable runtime requirements

### Resource bounds

- Define configurable global, per-environment, per-agent, and per-thread limits for memory, CPU, process count, concurrency, and retained state.
- Enforce limits at the process/container boundary where the platform supports it; UI-only limits are not enforcement.
- On pressure, apply deterministic admission control, pause or queue eligible work, and terminate only according to an explicit policy.
- Idle terminals and provider processes must sleep or exit according to lifecycle policy; cleanup must cover descendants, not only the direct child.
- History, activity payloads, diffs, telemetry labels, caches, and indexes need explicit size/cardinality/age bounds.
- Provide a low-resource profile suitable for 8–16 GB machines and modest Linux VPS instances.
- On Linux, each thread-owned agent scope is capped at 40% of host RAM (minimum 2 GiB, while reserving 4 GiB for the host), with an 80% memory-high threshold when swap exists, a CPU quota capped at two cores, and a 128-process task limit. The parent agent slice retains its separate host-wide memory cap. Shared provider sessions retain the parent cap but do not receive per-thread memory kill limits. Windows and macOS currently provide process-tree containment and cleanup; equivalent per-agent CPU/memory quotas are not yet claimed.

### Deterministic orchestration

- Keep command decisions free of external I/O.
- Persist intent before running side effects; make effects idempotent and recoverable.
- Bound event queues, subscriber buffers, replay windows, and per-client delivery rates.
- Coalesce replaceable telemetry and progress events; never drop state transitions required for correctness.
- Provider completion must settle the run independently of slow follow-up work.
- A run must not remain active after the provider has definitively completed or failed.
- Reconnect and recovery must reconcile persisted server state rather than trust client clocks or optimistic local state.

### Computer interaction

- Accessibility tree / semantic control is the default path where supported.
- Use stable, scoped element references and structured actions rather than repeated full-screen screenshots.
- Use screenshots or short capture sessions only when semantics are unavailable or inadequate.
- Continuous video is an explicit opt-in high-cost mode with visible capture state, time/quota budget, and stop control.
- Run native capture/accessibility helpers out of process with deadlines and health supervision.

### Credentials and permissions

- Never silently read, import, or inject credentials from Keychain, auth files, shells, or unrelated applications.
- Every credential source must be explicitly selected, scoped, and visible to the user.
- Default to least privilege and ask before consequential actions.
- Provide an auditable activity trail for permission grants, credential use, command execution, and remote access.
- Make provider quota waits durable states that resume without duplicate work.

## Delivery and quality gates

- Preserve useful inherited capabilities, but do not preserve inherited branding or product decisions automatically.
- Do not add feature breadth until core concurrency, recovery, resource enforcement, and remote control are reliable.
- Validate at 1, 5, 10, and 20 concurrent agents, including long-running sessions and reconnects.
- Test constrained memory/CPU, provider disconnects, quota exhaustion, event floods, large histories, process leaks, and mobile network transitions.
- Test real workflows across desktop, mobile, and web at narrow and wide viewports, with keyboard, touch, screen reader, dark/light, and offline/reconnect states.
- Separate implemented, tested, shipped, and externally available states in product UI and marketing copy.
- Never claim a limit is enforced, a platform is supported, or a workflow is complete without executable evidence.

## Product sequence

1. Establish the independent product identity and map inherited surfaces, dependencies, and licensing/trademark boundaries.
2. Harden runtime lifecycle, process-tree cleanup, admission control, bounded event delivery, persistence, and provider completion.
3. Deliver resource budgets and transparent permission/credential controls end to end.
4. Make desktop and remote/mobile workflows reliable against the same server contracts.
5. Replace the inherited public site with the independent marketing experience and verified product demonstrations.
6. Run sustained load, recovery, security, and cross-device acceptance before public release.

## Explicit exclusions

- No pivot to Orca, SkyDive, or another existing product.
- No always-on desktop video stream by default.
- No silent credential harvesting or YOLO permission defaults.
- No unbounded agent concurrency, event retention, process spawning, or activity history.
- No feature checklist marketing that outruns the implementation.
- No use of T3 Code names, logos, icons, or trade dress in the independent public product.
