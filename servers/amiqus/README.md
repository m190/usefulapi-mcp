# Amiqus MCP by usefulapi

Use your [Amiqus](https://amiqus.co) account from Claude, Cursor, or any MCP client. Read clients, verification records, cases and steps, and get case status summaries. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://amiqus.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://amiqus.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http amiqus https://amiqus.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=amiqus&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Famiqus.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "amiqus": {
      "url": "https://amiqus.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Amiqus credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/amiqus/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Amiqus personal access token** (Amiqus → Developer Settings → Personal access tokens). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `amiqus_get_account` | read | Get connected account |
| `amiqus_get_current_team` | read | Get current team |
| `amiqus_list_clients` | read | List clients |
| `amiqus_get_client` | read | Get client |
| `amiqus_list_client_records` | read | List client records |
| `amiqus_list_records` | read | List records |
| `amiqus_get_record` | read | Get record |
| `amiqus_list_record_steps` | read | List record steps |
| `amiqus_list_cases` | read | List cases |
| `amiqus_get_case` | read | Get case |
| `amiqus_list_case_items` | read | List case items |
| `amiqus_list_case_reviews` | read | List case reviews |
| `amiqus_list_available_steps` | read | List available steps |
| `amiqus_case_status_summary` | read | Get case status summary |
| `amiqus_usage_status` | meta | Usage status (free-tier meter) |
| `amiqus_request_feature` | meta | Request a missing feature |
| `amiqus_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `amiqus_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/amiqus/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `amiqus_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `amiqus_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `amiqus_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
