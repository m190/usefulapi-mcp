# Ignition MCP by usefulapi

Use your [Ignition](https://ignitionapp.com) account from Claude, Cursor, or any MCP client. It reads clients, contacts, proposals, invoices, payments and services, and it creates and updates clients and contacts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://ignition.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://ignition.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http ignition https://ignition.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=ignition&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fignition.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "ignition": {
      "url": "https://ignition.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Ignition credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/ignition/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Ignition practice API key** (a practice Admin turns on the API under **Settings → Labs** and creates the key under **Settings → Developer hub**). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `ignition_get_practice` | read | Get the practice |
| `ignition_list_clients` | read | List clients |
| `ignition_get_client` | read | Get a client |
| `ignition_list_contacts` | read | List a client's contacts |
| `ignition_get_contact` | read | Get a contact |
| `ignition_list_services` | read | List services |
| `ignition_get_service` | read | Get a service |
| `ignition_list_proposal_templates` | read | List proposal templates |
| `ignition_get_proposal_template` | read | Get a proposal template |
| `ignition_list_proposals` | read | List proposals |
| `ignition_get_proposal` | read | Get a proposal |
| `ignition_list_invoices` | read | List invoices |
| `ignition_get_invoice` | read | Get an invoice |
| `ignition_list_payments` | read | List payments |
| `ignition_get_payment` | read | Get a payment |
| `ignition_list_billing_items` | read | List billing items |
| `ignition_get_billing_item` | read | Get a billing item |
| `ignition_list_agreed_services` | read | List agreed services |
| `ignition_get_agreed_service` | read | Get an agreed service |
| `ignition_list_tax_rates` | read | List tax rates |
| `ignition_get_tax_rate` | read | Get a tax rate |
| `ignition_create_client` | **write** | Create a client |
| `ignition_update_client` | **write** | Update a client |
| `ignition_create_contact` | **write** | Create a client contact |
| `ignition_update_contact` | **write** | Update a client contact |
| `ignition_usage_status` | meta | Usage status (free-tier meter) |
| `ignition_request_feature` | meta | Request a missing feature |
| `ignition_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `ignition_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/ignition/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `ignition_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `ignition_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `ignition_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
