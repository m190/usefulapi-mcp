# Sympla MCP by usefulapi

Use your [Sympla](https://www.sympla.com.br) account from Claude, Cursor, or any MCP client. Read events, orders, sessions and attendees, and check in attendees at the door. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://sympla.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sympla.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sympla https://sympla.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sympla&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsympla.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sympla": {
      "url": "https://sympla.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Sympla credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sympla/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Sympla access token** (`s_token`, from Sympla → Minha Conta → Integrações). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sympla_list_events` | read | List events |
| `sympla_get_event` | read | Get an event |
| `sympla_list_presentations` | read | List presentations |
| `sympla_get_presentation` | read | Get a presentation |
| `sympla_list_orders` | read | List orders |
| `sympla_get_order` | read | Get an order |
| `sympla_list_participants` | read | List participants |
| `sympla_get_participant` | read | Get a participant |
| `sympla_get_participant_by_ticket` | read | Find a participant by ticket |
| `sympla_check_in_participant` | **write** | Check in a participant by ID |
| `sympla_check_in_by_ticket` | **write** | Check in a participant by ticket |
| `sympla_usage_status` | meta | Usage status (free-tier meter) |
| `sympla_request_feature` | meta | Request a missing feature |
| `sympla_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sympla_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sympla/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sympla_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sympla_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sympla_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
