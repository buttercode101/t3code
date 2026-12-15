# Install Agent Platform

Agent Platform is in active development. Public installers, signed desktop packages, store builds, hosted accounts and a managed relay are not available yet. Do not install binaries from the original upstream project and treat them as Agent Platform releases.

## Requirements

- Linux, macOS or Windows for the server/desktop development environment.
- Node.js 26.14.0 and pnpm 12.26.0 (the versions pinned by the repository).
- Git and a supported shell.
- At least one coding-agent provider installed and authenticated on the host before starting agent work.

## Build from source

Clone the independent repository and install the pinned workspace dependencies:

```bash
git clone https://github.com/buttercode101/t3code.git
cd t3code
corepack enable
pnpm install
```

Build the server package:

```bash
vp run --filter @buttercode/agent-platform build
```

Run the server from the workspace:

```bash
vp run --filter @buttercode/agent-platform start
```

The CLI command is `agent-platform`. It is not yet published to npm, so `npx agent-platform` is not a supported installation method.

## Desktop

The Electron desktop application is present in the repository, but public signed installers are not published. For development, use the root development runner:

```bash
node scripts/dev-runner.ts dev:desktop
```

## Android preview

The Expo application has an independent Android package identity. A local debug APK can be built after installing the Android SDK and Java 17:

```bash
cd apps/mobile
APP_VARIANT=preview npx expo prebuild --clean --platform android
cd android
./gradlew assembleDebug
```

This produces a debug build for testing, not a signed store release. iOS distribution requires independent Apple signing and provisioning.

## First run and providers

Install and authenticate the provider CLI on the same host that will execute agent sessions. Agent Platform orchestrates provider CLIs; it does not include or resell their model subscriptions.

## Remote access

Local-network and private-network pairing are supported. Hosted account sign-in and a managed relay are disabled until Agent Platform operates its own services. See [Remote access](./remote-access.md).

## Release status

- Source development: available.
- Marketing website: preview deployed.
- Desktop installers: build pipeline in progress; no signed public release.
- Android APK: preview build pipeline in progress; no public APK published yet.
- iOS App Store / Google Play: not published.
