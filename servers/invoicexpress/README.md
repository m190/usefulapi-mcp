# InvoiceXpress MCP by usefulapi

Use your [InvoiceXpress](https://invoicexpress.com) account from Claude, Cursor, or any MCP client. Look up clients, items, invoices and other documents, read client balances, and add a client or an item. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://invoicexpress.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://invoicexpress.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http invoicexpress https://invoicexpress.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=invoicexpress&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Finvoicexpress.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "invoicexpress": {
      "url": "https://invoicexpress.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your InvoiceXpress credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/invoicexpress/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **InvoiceXpress account name** (the `acme` in acme.app.invoicexpress.com) and an **API key** (app.invoicexpress.com → users/api). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `invoicexpress_check_connection` | read | Check InvoiceXpress connection |
| `invoicexpress_list_clients` | read | List clients |
| `invoicexpress_get_client` | read | Get a client |
| `invoicexpress_find_client_by_name` | read | Find a client by name |
| `invoicexpress_create_client` | **write** | Create a client |
| `invoicexpress_list_items` | read | List items |
| `invoicexpress_get_item` | read | Get an item |
| `invoicexpress_create_item` | **write** | Create an item |
| `invoicexpress_list_invoices` | read | List invoices |
| `invoicexpress_get_document` | read | Get a document |
| `invoicexpress_get_client_balance` | read | Get a client balance |
| `invoicexpress_usage_status` | meta | Usage status (free-tier meter) |
| `invoicexpress_request_feature` | meta | Request a missing feature |
| `invoicexpress_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `invoicexpress_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/invoicexpress/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `invoicexpress_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `invoicexpress_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `invoicexpress_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
