# Humaans MCP by usefulapi

Use your [Humaans](https://humaans.io) account from Claude, Cursor, or any MCP client. Read people, job roles, org units and time away, and book time away. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://humaans.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://humaans.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http humaans https://humaans.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=humaans&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhumaans.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "humaans": {
      "url": "https://humaans.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Humaans credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/humaans/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Humaans API access token** (API access tokens, created with the scopes you allow). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `humaans_token_info` | read | Show token scopes and expiry |
| `humaans_get_me` | read | Get my profile |
| `humaans_list_people` | read | List people |
| `humaans_get_person` | read | Get a person |
| `humaans_list_job_roles` | read | List job roles |
| `humaans_list_locations` | read | List locations |
| `humaans_list_org_units` | read | List org units |
| `humaans_list_contract_types` | read | List contract types |
| `humaans_list_working_patterns` | read | List working patterns |
| `humaans_list_custom_fields` | read | List custom fields |
| `humaans_list_custom_values` | read | List custom values |
| `humaans_list_time_away` | read | List time away |
| `humaans_list_time_away_types` | read | List time away types |
| `humaans_list_time_away_policies` | read | List time away policies |
| `humaans_list_time_away_allocations` | read | List time away allocations |
| `humaans_list_timesheet_entries` | read | List timesheet entries |
| `humaans_create_time_away` | **write** | Book time away |
| `humaans_usage_status` | meta | Usage status (free-tier meter) |
| `humaans_request_feature` | meta | Request a missing feature |
| `humaans_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `humaans_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/humaans/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `humaans_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `humaans_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `humaans_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
