# AlterEstate MCP by usefulapi

Use your [AlterEstate](https://www.alterestate.com) account from Claude, Cursor, or any MCP client. Read contacts, deals, pipelines and listings, move deals, and send leads. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://alterestate.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://alterestate.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http alterestate https://alterestate.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=alterestate&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Falterestate.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "alterestate": {
      "url": "https://alterestate.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your AlterEstate credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/alterestate/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **AlterEstate account token** (the token that POST /api/v1/login/ returns in its token field) and, for listings, an optional **AlterEstate public API token** (Settings → Public API Token, administrators only). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `alterestate_list_contacts` | read | List contacts |
| `alterestate_get_contact` | read | Get a contact |
| `alterestate_create_contact` | **write** | Create a contact |
| `alterestate_update_contact` | **write** | Update a contact |
| `alterestate_list_deals` | read | List deals |
| `alterestate_get_deal` | read | Get a deal |
| `alterestate_list_pipelines` | read | List pipelines |
| `alterestate_list_stages` | read | List stages |
| `alterestate_update_deal` | **write** | Update a deal |
| `alterestate_list_round_robins` | read | List round robins |
| `alterestate_send_lead` | **write** | Send a lead |
| `alterestate_search_properties` | read | Search properties |
| `alterestate_get_property` | read | Get a property |
| `alterestate_list_agents` | read | List agents |
| `alterestate_update_property` | **write** | Update a property |
| `alterestate_list_amenities` | read | List amenities |
| `alterestate_list_custom_fields` | read | List custom fields |
| `alterestate_list_cities` | read | List cities |
| `alterestate_list_sectors` | read | List sectors |
| `alterestate_usage_status` | meta | Usage status (free-tier meter) |
| `alterestate_request_feature` | meta | Request a missing feature |
| `alterestate_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `alterestate_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/alterestate/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `alterestate_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `alterestate_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `alterestate_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
