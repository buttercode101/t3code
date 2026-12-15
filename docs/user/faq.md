# Frequently asked questions

## Is Agent Platform a coding agent?

No. It is a control plane for coding-agent providers. The provider CLIs execute work on the host machine; Agent Platform supervises sessions, workspaces, approvals and remote clients.

## Is the product ready for public production use?

Not yet. The independent source build and marketing preview are available, but desktop installers, mobile store builds, hosted authentication and a managed relay are not released. Treat this as an active development preview.

## Does it use the original T3 Code hosted service?

No. The product must not depend on inherited hosted accounts, relay infrastructure, credentials, app-store identifiers or release channels. Hosted sign-in and the managed relay remain disabled until independent services are deployed.

## How do I connect from my phone?

Use direct LAN pairing or a trusted private network such as Tailscale. The host must remain online. See [Remote access](./remote-access.md).

## Where do agents run?

Agent processes run on the selected host environment. Mobile and web clients supervise work; they do not move execution onto the phone or browser.

## Does Agent Platform provide model subscriptions?

No. Users connect provider CLIs and accounts they already use. Provider availability, usage limits and terms remain controlled by those providers.

## Where can I download the apps?

There are no public installers or store listings yet. The [downloads page](https://agent-platform-site-git-butter-ff8293-butters-projects-ad226a08.vercel.app/downloads) reports the current release state.
