# Remote access

Agent Platform supports direct connections from a second desktop or mobile device to a running host. The host must remain awake and the Agent Platform server must remain running.

Hosted accounts and a managed public relay are not available in this preview. Remote access therefore uses a local network or a private network such as Tailscale. Do not expose the server directly to the public internet.

## Pair over a local network

1. On the host, open **Settings → Sharing & access → Network access** and enable local network access.
2. On a CLI host, run `agent-platform up --lan` for a background service or `agent-platform serve --lan` in the foreground.
3. On the host, run `agent-platform pair` to create a one-time pairing link or QR code.
4. Open the link in the Agent Platform desktop or mobile app and approve the pairing on the host.
5. Keep the host online. If its address changes, create a new pairing link.

Use a trusted private Wi-Fi network. Local network access is not intended to make the host publicly reachable.

## Pair over Tailscale

1. Install and sign in to Tailscale on both devices.
2. Confirm that both devices are in the same trusted tailnet and can reach each other.
3. On the host, run `agent-platform pair --tailscale` or enable **Settings → Sharing & access → Tailscale HTTPS** in the desktop app.
4. Complete pairing in the client app.

For a foreground server, `agent-platform serve --tailscale-serve` can configure Tailscale Serve when the host is authorized to do so. Review your tailnet access policy before enabling it.

## Manage the host

- Run `agent-platform status --json` to inspect the local service state.
- Run `agent-platform doctor` to collect diagnostics.
- Use **Settings → Sharing & access** to inspect and revoke paired devices.
- Use `agent-platform auth session revoke <id>` where the CLI exposes a session identifier.

Only approve devices you recognize. Treat pairing links and codes as credentials: do not post them in chat, logs, issue reports, or screenshots.

## Hosted remote access

Hosted sign-in, account-based device discovery, and a managed relay are intentionally disabled until Agent Platform operates its own authentication and relay services. No T3 Code hosted account or relay is used by this preview.

## Browser and remote environments

Browser tabs and agent sessions belong to the host environment. The client may display remote session state, but commands still execute on the host. If a client disconnects, reconnect and reconcile the current server state before repeating an action.

## Troubleshooting

See [Remote access troubleshooting](./remote-access-troubleshooting.md) for network, pairing, and recovery guidance.
