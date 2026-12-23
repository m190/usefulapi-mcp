# Melhor Envio MCP by usefulapi

Use your [Melhor Envio](https://melhorenvio.com.br) account from Claude, Cursor, or any MCP client. It reads quotes, carriers, stores and labels, and it manages the cart and paid labels. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://melhor-envio.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://melhor-envio.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http melhor-envio https://melhor-envio.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=melhor-envio&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmelhor-envio.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "melhor-envio": {
      "url": "https://melhor-envio.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you enter your own Melhor Envio app's client ID and secret, then sign in with your Melhor Envio account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/melhor-envio/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Client ID** and a **Secret** from your own Melhor Envio app (Integrações > Área Dev. > Cadastrar aplicativo). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `melhorenvio_get_account` | read | Get the account |
| `melhorenvio_list_stores` | read | List stores |
| `melhorenvio_get_store` | read | Get a store |
| `melhorenvio_list_store_addresses` | read | List store addresses |
| `melhorenvio_calculate_shipping` | read | Calculate shipping |
| `melhorenvio_list_services` | read | List services |
| `melhorenvio_get_service` | read | Get a service |
| `melhorenvio_list_carriers` | read | List carriers |
| `melhorenvio_get_carrier` | read | Get a carrier |
| `melhorenvio_list_agencies` | read | List agencies |
| `melhorenvio_get_agency` | read | Get an agency |
| `melhorenvio_list_labels` | read | List labels |
| `melhorenvio_search_labels` | read | Search labels |
| `melhorenvio_get_label` | read | Get a label |
| `melhorenvio_check_label_cancellable` | read | Check if labels can be cancelled |
| `melhorenvio_track_labels` | read | Track labels |
| `melhorenvio_get_cart_item` | read | Get a cart item |
| `melhorenvio_add_to_cart` | **write** | Add a shipment to the cart |
| `melhorenvio_remove_from_cart` | **write** | Remove a cart item |
| `melhorenvio_checkout_label` | **write** | Pay for a label (spends wallet money) |
| `melhorenvio_generate_label` | **write** | Generate a paid label |
| `melhorenvio_cancel_label` | **write** | Cancel a label |
| `melhorenvio_usage_status` | meta | Usage status (free-tier meter) |
| `melhorenvio_request_feature` | meta | Request a missing feature |
| `melhorenvio_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `melhorenvio_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/melhor-envio/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `melhorenvio_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `melhorenvio_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `melhorenvio_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
