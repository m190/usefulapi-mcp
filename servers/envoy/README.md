# Envoy MCP by usefulapi

Use your [Envoy](https://envoy.com) account from Claude, Cursor, or any MCP client. Read locations, desks, reservations and work schedules, and book or cancel reservations. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://envoy.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://envoy.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http envoy https://envoy.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=envoy&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fenvoy.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "envoy": {
      "url": "https://envoy.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Envoy credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/envoy/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Envoy Client API Key**, created by a Global Admin in the Envoy **Dev Dashboard** with the **locations.read** scope (more scopes depend on the tools you use). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `envoy_list_locations` | read | List locations |
| `envoy_get_location` | read | Get a location |
| `envoy_list_employees` | read | List employees |
| `envoy_get_employee` | read | Get an employee |
| `envoy_list_spaces` | read | List spaces |
| `envoy_list_desks` | read | List desks |
| `envoy_list_reservations` | read | List reservations |
| `envoy_get_reservation` | read | Get a reservation |
| `envoy_create_reservation` | **write** | Book a desk or room |
| `envoy_cancel_reservation` | **write** | Cancel a reservation |
| `envoy_list_work_schedules` | read | List work schedules |
| `envoy_get_work_schedule` | read | Get a work schedule |
| `envoy_usage_status` | meta | Usage status (free-tier meter) |
| `envoy_request_feature` | meta | Request a missing feature |
| `envoy_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `envoy_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/envoy/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `envoy_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `envoy_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `envoy_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
