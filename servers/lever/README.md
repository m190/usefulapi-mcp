# Lever MCP by usefulapi

Use your [Lever](https://www.lever.co) account from Claude, Cursor, or any MCP client. Read opportunities, postings, stages, users and interview feedback, and add notes, move opportunities between stages or archive them. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://lever.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://lever.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http lever https://lever.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=lever&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Flever.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "lever": {
      "url": "https://lever.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Lever credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/lever/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Lever API key** (a Super Admin creates it under **Settings → Integrations and API → API Credentials**) and **your Lever email**, which picks the Lever user that writes are recorded as. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `lever_list_opportunities` | read | List opportunities |
| `lever_get_opportunity` | read | Get an opportunity |
| `lever_list_notes` | read | List notes on an opportunity |
| `lever_list_feedback` | read | List interview feedback on an opportunity |
| `lever_list_postings` | read | List job postings |
| `lever_get_posting` | read | Get a job posting |
| `lever_list_stages` | read | List pipeline stages |
| `lever_list_archive_reasons` | read | List archive reasons |
| `lever_list_users` | read | List Lever users |
| `lever_get_user` | read | Get a Lever user |
| `lever_add_note` | **write** | Add a note to an opportunity |
| `lever_change_stage` | **write** | Move an opportunity to a stage |
| `lever_archive_opportunity` | **write** | Archive an opportunity |
| `lever_usage_status` | meta | Usage status (free-tier meter) |
| `lever_request_feature` | meta | Request a missing feature |
| `lever_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `lever_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/lever/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `lever_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `lever_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `lever_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
