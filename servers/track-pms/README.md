# Track MCP by usefulapi

Use your [Track](https://trackhospitality.com/) account from Claude, Cursor, or any MCP client. Read units, unit types, availability, reservations and housekeeping zones. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://track-pms.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://track-pms.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http track-pms https://track-pms.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=track-pms&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftrack-pms.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "track-pms": {
      "url": "https://track-pms.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Track credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/track-pms/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Track subdomain** (the `yourname` part of `yourname.trackhs.com`) and a **server key** with its **secret** (created under Configuration > Company Setup > General > API Keys in Track). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `trackpms_list_units` | read | List units |
| `trackpms_get_unit` | read | Get a unit |
| `trackpms_list_unit_types` | read | List unit types |
| `trackpms_get_unit_type` | read | Get a unit type |
| `trackpms_list_lodging_types` | read | List lodging types |
| `trackpms_list_bed_types` | read | List bed types |
| `trackpms_list_housekeeping_zones` | read | List housekeeping zones |
| `trackpms_list_unit_changes` | read | List changed units |
| `trackpms_get_unit_availability` | read | Get unit availability |
| `trackpms_search_reservations` | read | Search reservations |
| `trackpms_get_reservation` | read | Get a reservation |
| `trackpms_usage_status` | meta | Usage status (free-tier meter) |
| `trackpms_request_feature` | meta | Request a missing feature |
| `trackpms_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `trackpms_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/track-pms/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `trackpms_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `trackpms_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `trackpms_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
