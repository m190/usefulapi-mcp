# EstatePrime MCP by usefulapi

Use your [EstatePrime](https://estateprime.gr) account from Claude, Cursor, or any MCP client. Read listings, contacts, tasks and users, and create tasks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://estateprime.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://estateprime.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http estateprime https://estateprime.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=estateprime&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Festateprime.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "estateprime": {
      "url": "https://estateprime.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your EstatePrime credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/estateprime/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **subdomain** (the part before .estateprime.gr), and the **public key and secret key** that your EstatePrime administrator issues. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `estateprime_list_listings` | read | List listings |
| `estateprime_get_listing` | read | Get a listing |
| `estateprime_list_contacts` | read | List contacts |
| `estateprime_get_contact` | read | Get a contact |
| `estateprime_list_tasks` | read | List tasks |
| `estateprime_get_task` | read | Get a task |
| `estateprime_create_task` | **write** | Create a task |
| `estateprime_list_users` | read | List users |
| `estateprime_list_usergroups` | read | List user groups |
| `estateprime_usage_status` | meta | Usage status (free-tier meter) |
| `estateprime_request_feature` | meta | Request a missing feature |
| `estateprime_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `estateprime_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/estateprime/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `estateprime_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `estateprime_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `estateprime_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
