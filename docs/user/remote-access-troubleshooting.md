# Remote access troubleshooting

Agent Platform remote access supports direct network connections. A hosted relay is optional and is not enabled in the current preview build.

## The host does not answer

1. Confirm the Agent Platform server is running on the host machine.
2. Confirm the host and client are using the same current address and port.
3. Check the host firewall and local network policy.
4. If the host is behind a VPN or private network, verify that both devices have a route to each other.
5. Restart the server only after capturing the relevant diagnostic output.

## The remote address does not resolve or answer

- Check that the address is spelled correctly and still belongs to the host.
- For local-network access, use an address reachable from the client network.
- For private-network access, verify the VPN or Tailscale connection on both devices.
- Avoid exposing the server directly to the public internet without an authenticated, encrypted access path.

## This device cannot reach the remote host

- Confirm both devices are connected to the expected network.
- Check client isolation on Wi-Fi access points and firewall rules.
- Try a private network such as Tailscale rather than opening an unauthenticated public port.
- Re-pair only after confirming the server identity and the address being used.

## The host runs an older Agent Platform version

Update the desktop/server host and mobile client together. Pairing and API contracts can change between preview builds.

## Remote access returned an error

The hosted relay is intentionally disabled until Agent Platform operates its own relay and hosted authentication service. Use direct LAN pairing or a private network connection in the meantime.

## Credential safety

- Approve only devices you recognize.
- Never paste pairing credentials, access tokens, or private keys into support requests.
- Revoke a device from the host if it is lost or no longer trusted.
- Do not enable public unauthenticated access to the server.
