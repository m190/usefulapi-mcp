# Zonka Feedback MCP by usefulapi

Use your [Zonka Feedback](https://www.zonkafeedback.com) account from Claude, Cursor, or any MCP client. Read surveys, responses, contacts, devices and tasks, and create single-use survey links. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://zonka-feedback.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://zonka-feedback.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http zonka-feedback https://zonka-feedback.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=zonka-feedback&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fzonka-feedback.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "zonka-feedback": {
      "url": "https://zonka-feedback.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Zonka Feedback credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/zonka-feedback/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **data centre** (US or EU) and a **Zonka Feedback API token** (Company Settings → Developers → API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `zonka_list_workspaces` | read | List workspaces |
| `zonka_list_surveys` | read | List surveys |
| `zonka_get_survey` | read | Get a survey |
| `zonka_list_locations` | read | List locations |
| `zonka_get_location` | read | Get a location |
| `zonka_list_responses` | read | List responses |
| `zonka_get_response` | read | Get a response |
| `zonka_list_contacts` | read | List contacts |
| `zonka_get_contact` | read | Get a contact |
| `zonka_list_contact_segments` | read | List contact segments |
| `zonka_list_survey_links` | read | List survey links |
| `zonka_get_survey_link` | read | Get a survey link |
| `zonka_create_survey_link` | **write** | Create a survey link |
| `zonka_list_devices` | read | List devices |
| `zonka_get_device` | read | Get a device |
| `zonka_get_device_uptime` | read | Get device uptime |
| `zonka_get_device_responses` | read | Get device response counts |
| `zonka_list_users` | read | List users |
| `zonka_get_user` | read | Get a user |
| `zonka_list_tasks` | read | List tasks |
| `zonka_list_distribution_logs` | read | List distribution logs |
| `zonka_usage_status` | meta | Usage status (free-tier meter) |
| `zonka_request_feature` | meta | Request a missing feature |
| `zonka_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `zonka_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/zonka-feedback/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `zonka_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `zonka_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `zonka_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
