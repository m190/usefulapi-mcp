# Rock RMS MCP by usefulapi

Use your [Rock RMS](https://rockrms.com) account from Claude, Cursor, or any MCP client. Read people, groups, campuses, attendance, connection requests and giving records by id. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://rock-rms.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://rock-rms.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http rock-rms https://rock-rms.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=rock-rms&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Frock-rms.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "rock-rms": {
      "url": "https://rock-rms.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Rock RMS credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/rock-rms/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Rock instance host** (for example rock.yourchurch.org) and a **Rock REST key** (Admin Tools → Settings → REST Keys, with Execute Read on the REST controllers). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `rockrms_find_person` | read | Find a person |
| `rockrms_get_person` | read | Get a person |
| `rockrms_get_person_attributes` | read | Get a person's attribute values |
| `rockrms_get_group` | read | Get a group |
| `rockrms_get_group_member` | read | Get a group member |
| `rockrms_get_campus` | read | Get a campus |
| `rockrms_get_attendance` | read | Get an attendance record |
| `rockrms_get_connection_request` | read | Get a connection request |
| `rockrms_get_financial_transaction` | read | Get a financial transaction |
| `rockrms_usage_status` | meta | Usage status (free-tier meter) |
| `rockrms_request_feature` | meta | Request a missing feature |
| `rockrms_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `rockrms_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/rock-rms/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `rockrms_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `rockrms_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `rockrms_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
