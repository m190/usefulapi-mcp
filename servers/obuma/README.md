# OBUMA MCP by usefulapi

Use your [OBUMA](https://www.obuma.cl) account from Claude, Cursor, or any MCP client. Read customers, stock, sales, purchases and the journal, and create customers. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://obuma.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://obuma.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http obuma https://obuma.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=obuma&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fobuma.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "obuma": {
      "url": "https://obuma.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your OBUMA credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/obuma/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **OBUMA APIKEY** (OBUMA → Licencias → API - Webhooks → APIKEY). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `obuma_list_clientes` | read | List customers |
| `obuma_get_cliente_by_id` | read | Get a customer by id |
| `obuma_get_cliente_by_rut` | read | Get a customer by RUT |
| `obuma_create_cliente` | **write** | Create a customer |
| `obuma_list_proveedores` | read | List suppliers |
| `obuma_get_proveedor_by_rut` | read | Get a supplier by RUT |
| `obuma_list_productos` | read | List products |
| `obuma_list_stock` | read | List stock |
| `obuma_get_stock_by_sku` | read | Get stock by SKU |
| `obuma_list_precios` | read | List product prices |
| `obuma_list_categorias` | read | List product categories |
| `obuma_list_ventas` | read | List sales documents |
| `obuma_get_venta` | read | Get a sales document |
| `obuma_list_ventas_by_cliente_rut` | read | List sales by customer RUT |
| `obuma_check_boleta` | read | Check an electronic receipt |
| `obuma_list_cobros` | read | List payments received |
| `obuma_list_cotizaciones` | read | List quotations |
| `obuma_list_compras_dte` | read | List received e-invoices |
| `obuma_list_compras_oc` | read | List purchase orders |
| `obuma_list_empleados_activos` | read | List active employees |
| `obuma_list_diario` | read | List the general journal |
| `obuma_list_monedas` | read | List currencies |
| `obuma_usage_status` | meta | Usage status (free-tier meter) |
| `obuma_request_feature` | meta | Request a missing feature |
| `obuma_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `obuma_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/obuma/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `obuma_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `obuma_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `obuma_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
