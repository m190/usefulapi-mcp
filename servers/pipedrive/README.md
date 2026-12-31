# Pipedrive MCP by usefulapi

Use your [Pipedrive](https://www.pipedrive.com) account from Claude, Cursor, or any MCP client — read deals, persons, organizations, activities and pipelines, and create or update CRM records. Hosted,
no local install: connect with your own credentials.

**Live endpoint:** `https://pipedrive.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://pipedrive.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http pipedrive https://pipedrive.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=pipedrive&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpipedrive.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "pipedrive": {
      "url": "https://pipedrive.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Pipedrive credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/pipedrive/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **Pipedrive API token** (Personal preferences → API), optionally with your company domain. It is validated, stored per-user, and scoped to you — no
keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `pipedrive_list_deals` | read | List deals |
| `pipedrive_get_deal` | read | Get deal |
| `pipedrive_search_deals` | read | Search deals |
| `pipedrive_list_persons` | read | List persons |
| `pipedrive_get_person` | read | Get person |
| `pipedrive_search_persons` | read | Search persons |
| `pipedrive_list_organizations` | read | List organizations |
| `pipedrive_get_organization` | read | Get organization |
| `pipedrive_search_organizations` | read | Search organizations |
| `pipedrive_list_activities` | read | List activities |
| `pipedrive_list_pipelines` | read | List pipelines |
| `pipedrive_list_stages` | read | List stages |
| `pipedrive_search_items` | read | Search items |
| `pipedrive_get_current_user` | read | Get current user |
| `pipedrive_list_notes` | read | List notes |
| `pipedrive_create_deal` | **write** | Create deal |
| `pipedrive_create_person` | **write** | Create person |
| `pipedrive_create_activity` | **write** | Create activity |
| `pipedrive_add_note` | **write** | Add note |
| `pipedrive_update_deal` | **write** | Update deal |
| `pipedrive_update_person` | **write** | Update person |
| `pipedrive_update_organization` | **write** | Update organization |
| `pipedrive_update_activity` | **write** | Update activity |
| `pipedrive_update_deal_product` | **write** | Update deal product |
| `pipedrive_create_organization` | **write** | Create organization |
| `pipedrive_add_deal_product` | **write** | Add product to deal |
| `pipedrive_add_deal_follower` | **write** | Add deal follower |
| `pipedrive_create_lead` | **write** | Create lead |
| `pipedrive_list_leads` | read | List leads |
| `pipedrive_get_lead` | read | Get lead |
| `pipedrive_update_lead` | **write** | Update lead |
| `pipedrive_list_lead_labels` | read | List lead labels |
| `pipedrive_list_products` | read | List products |
| `pipedrive_list_deal_products` | read | List deal products |
| `pipedrive_list_projects` | read | List projects |
| `pipedrive_get_project` | read | Get project |
| `pipedrive_list_project_boards` | read | List project boards |
| `pipedrive_get_project_board` | read | Get project board |
| `pipedrive_list_project_phases` | read | List project phases |
| `pipedrive_get_project_phase` | read | Get project phase |
| `pipedrive_list_files` | read | List files |
| `pipedrive_list_activity_types` | read | List activity types |
| `pipedrive_list_fields` | read | List fields |
| `pipedrive_usage_status` | meta | Usage status (free-tier meter) |
| `pipedrive_request_feature` | meta | Request a missing feature |
| `pipedrive_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `pipedrive_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/pipedrive/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `pipedrive_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `pipedrive_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `pipedrive_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
