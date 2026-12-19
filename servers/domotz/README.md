# Domotz MCP by usefulapi

Use your [Domotz](https://www.domotz.com) account from Claude, Cursor, or any MCP client. Read collectors, devices, device history, alerts, rules and the audit log, and resolve alerts or set device inventory fields. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://domotz.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://domotz.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http domotz https://domotz.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=domotz&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdomotz.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "domotz": {
      "url": "https://domotz.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Domotz credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/domotz/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Domotz API key** (Settings → API Keys in the Domotz Portal) and the **region** of your account (us or eu). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `domotz_get_account` | read | Get account details |
| `domotz_get_api_usage` | read | Get API usage and limits |
| `domotz_list_organizations` | read | List organizations |
| `domotz_list_collectors` | read | List collectors |
| `domotz_get_collector` | read | Get a collector |
| `domotz_get_collector_uptime` | read | Get collector uptime |
| `domotz_get_network_topology` | read | Get network topology |
| `domotz_list_devices` | read | List devices |
| `domotz_list_unmanaged_devices` | read | List unmanaged devices |
| `domotz_get_device` | read | Get a device |
| `domotz_get_device_uptime` | read | Get device uptime |
| `domotz_get_device_status_history` | read | Get device status history |
| `domotz_get_device_rtd_history` | read | Get device round-trip history |
| `domotz_get_device_inventory` | read | Get device inventory |
| `domotz_list_device_variables` | read | List device variables |
| `domotz_list_alerts` | read | List alerts |
| `domotz_resolve_alert` | **write** | Resolve an alert |
| `domotz_list_alert_rules` | read | List alert rules |
| `domotz_get_alert_rule` | read | Get an alert rule |
| `domotz_list_contact_channels` | read | List contact channels |
| `domotz_list_audit_logs` | read | List audit logs |
| `domotz_set_device_inventory_field` | **write** | Set a device inventory field |
| `domotz_usage_status` | meta | Usage status (free-tier meter) |
| `domotz_request_feature` | meta | Request a missing feature |
| `domotz_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `domotz_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/domotz/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `domotz_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `domotz_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `domotz_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
