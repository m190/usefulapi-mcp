# EchtPost MCP by usefulapi

Use your [EchtPost](https://echtpost.de) account from Claude, Cursor, or any MCP client. Read and update contacts, check card text fit, and send or cancel postcards (real ones with a live key). Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://echtpost.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://echtpost.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http echtpost https://echtpost.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=echtpost&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fechtpost.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "echtpost": {
      "url": "https://echtpost.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your EchtPost credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/echtpost/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **EchtPost API key** (EchtPost → Mein Konto → API-Schlüssel). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `echtpost_get_account` | read | Get account |
| `echtpost_get_credits` | read | Get credits and prices |
| `echtpost_list_contacts` | read | List contacts |
| `echtpost_get_contact` | read | Get a contact |
| `echtpost_create_contact` | **write** | Create a contact |
| `echtpost_update_contact` | **write** | Update a contact |
| `echtpost_list_groups` | read | List groups |
| `echtpost_get_group` | read | Get a group |
| `echtpost_list_templates` | read | List card templates |
| `echtpost_get_template` | read | Get a card template |
| `echtpost_list_motives` | read | List motives |
| `echtpost_get_motive` | read | Get a motive |
| `echtpost_list_cards` | read | List cards |
| `echtpost_get_card` | read | Get a card |
| `echtpost_preview_card_fit` | read | Check text fit |
| `echtpost_create_card_from_template` | **write** | Send a card from a template |
| `echtpost_create_card` | **write** | Send a custom card |
| `echtpost_cancel_card` | **write** | Cancel a card |
| `echtpost_usage_status` | meta | Usage status (free-tier meter) |
| `echtpost_request_feature` | meta | Request a missing feature |
| `echtpost_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `echtpost_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/echtpost/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `echtpost_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `echtpost_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `echtpost_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
