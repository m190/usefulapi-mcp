# MakeLeaps MCP by usefulapi

Use your [MakeLeaps](https://www.makeleaps.com) account from Claude, Cursor, or any MCP client. Read clients, contacts, documents, sending orders and line items, without changing anything. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://makeleaps.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://makeleaps.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http makeleaps https://makeleaps.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=makeleaps&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmakeleaps.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "makeleaps": {
      "url": "https://makeleaps.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your MakeLeaps credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/makeleaps/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **MakeLeaps API client ID** and **MakeLeaps API client secret** (MakeLeaps → Integrations → MakeLeaps API; the company owner creates the key). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `makeleaps_get_company` | read | Get company |
| `makeleaps_get_current_employee` | read | Get current employee |
| `makeleaps_list_employees` | read | List employees |
| `makeleaps_list_groups` | read | List groups |
| `makeleaps_list_clients` | read | List clients |
| `makeleaps_get_client` | read | Get a client |
| `makeleaps_list_client_contacts` | read | List a client's contacts |
| `makeleaps_list_contacts` | read | List contacts |
| `makeleaps_get_contact` | read | Get a contact |
| `makeleaps_list_documents` | read | List documents |
| `makeleaps_get_document` | read | Get a document |
| `makeleaps_list_sending_orders` | read | List sending orders |
| `makeleaps_get_sending_order` | read | Get a sending order |
| `makeleaps_list_line_item_catalog` | read | List line item catalog |
| `makeleaps_usage_status` | meta | Usage status (free-tier meter) |
| `makeleaps_request_feature` | meta | Request a missing feature |
| `makeleaps_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `makeleaps_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/makeleaps/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `makeleaps_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `makeleaps_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `makeleaps_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
