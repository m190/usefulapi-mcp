# Wobaka MCP by usefulapi

Use your [Wobaka](https://wobaka.com) account from Claude, Cursor, or any MCP client. Read contacts, tasks and pipelines, and create contacts, tasks and notes, or update contacts and opportunities. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://wobaka.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://wobaka.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http wobaka https://wobaka.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=wobaka&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fwobaka.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "wobaka": {
      "url": "https://wobaka.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Wobaka credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/wobaka/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Wobaka API key**, created at **app.wobaka.com/settings/api**. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `wobaka_list_contacts` | read | List contacts |
| `wobaka_get_contact` | read | Get a contact |
| `wobaka_get_contact_feed` | read | Get a contact's feed |
| `wobaka_list_contact_notes` | read | List a contact's notes |
| `wobaka_list_tasks` | read | List tasks |
| `wobaka_list_contact_tasks` | read | List a contact's tasks |
| `wobaka_get_company` | read | Show the company |
| `wobaka_list_members` | read | List members |
| `wobaka_list_statuses` | read | List contact statuses |
| `wobaka_list_pipelines` | read | List pipelines |
| `wobaka_create_contact` | **write** | Create a contact |
| `wobaka_update_contact` | **write** | Update a contact |
| `wobaka_create_task` | **write** | Create a task |
| `wobaka_create_note` | **write** | Add a note to a contact |
| `wobaka_create_opportunity` | **write** | Create an opportunity |
| `wobaka_update_opportunity` | **write** | Update an opportunity |
| `wobaka_usage_status` | meta | Usage status (free-tier meter) |
| `wobaka_request_feature` | meta | Request a missing feature |
| `wobaka_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `wobaka_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/wobaka/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `wobaka_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `wobaka_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `wobaka_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
