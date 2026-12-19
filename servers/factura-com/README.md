# Factura.com MCP by usefulapi

Use your [Factura.com](https://factura.com) account from Claude, Cursor, or any MCP client. Read CFDIs, clients, products, series and SAT status, and create or cancel CFDIs and e-mail them to clients. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://factura-com.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://factura-com.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http factura-com https://factura-com.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=factura-com&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffactura-com.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "factura-com": {
      "url": "https://factura-com.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Factura.com credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/factura-com/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Factura.com API key** and **secret key**, and an **environment** (Desarrolladores → API → Datos de acceso). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `facturacom_get_account` | read | Get account (issuer company) |
| `facturacom_list_clients` | read | List clients (receptores) |
| `facturacom_get_client` | read | Get client |
| `facturacom_create_client` | **write** | Create client |
| `facturacom_update_client` | **write** | Update client |
| `facturacom_list_products` | read | List products and services |
| `facturacom_get_product` | read | Get product |
| `facturacom_create_product` | **write** | Create product |
| `facturacom_list_series` | read | List series and folios |
| `facturacom_list_cfdis` | read | List CFDIs |
| `facturacom_get_cfdi` | read | Get CFDI |
| `facturacom_get_cancellation_status` | read | Get CFDI cancellation status |
| `facturacom_download_cfdi_xml` | read | Download CFDI XML |
| `facturacom_list_drafts` | read | List CFDI drafts |
| `facturacom_create_cfdi` | **write** | Create (stamp) a CFDI |
| `facturacom_send_cfdi_email` | **write** | E-mail a CFDI to the client |
| `facturacom_cancel_cfdi` | **write** | Cancel a CFDI |
| `facturacom_usage_status` | meta | Usage status (free-tier meter) |
| `facturacom_request_feature` | meta | Request a missing feature |
| `facturacom_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `facturacom_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/factura-com/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `facturacom_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `facturacom_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `facturacom_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
