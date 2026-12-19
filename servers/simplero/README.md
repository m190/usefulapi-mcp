# Simplero MCP by usefulapi

Use your [Simplero](https://simplero.com) account from Claude, Cursor, or any MCP client. Read contacts, products, purchases, courses and automations, and add or remove a contact's tags. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://simplero.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://simplero.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http simplero https://simplero.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=simplero&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsimplero.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "simplero": {
      "url": "https://simplero.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Simplero credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/simplero/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Simplero API key** (Settings → Integrations → Create new API key). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `simplero_get_account` | read | Get account settings |
| `simplero_list_contacts` | read | List contacts |
| `simplero_get_contact` | read | Get a contact |
| `simplero_list_products` | read | List products |
| `simplero_list_purchases` | read | List purchases |
| `simplero_list_tags` | read | List tags |
| `simplero_list_lists` | read | List lists |
| `simplero_list_courses` | read | List courses |
| `simplero_list_broadcasts` | read | List broadcasts |
| `simplero_list_automations` | read | List automations |
| `simplero_add_tag_to_contact` | **write** | Add a tag to a contact |
| `simplero_remove_tag_from_contact` | **write** | Remove a tag from a contact |
| `simplero_usage_status` | meta | Usage status (free-tier meter) |
| `simplero_request_feature` | meta | Request a missing feature |
| `simplero_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `simplero_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/simplero/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `simplero_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `simplero_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `simplero_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
