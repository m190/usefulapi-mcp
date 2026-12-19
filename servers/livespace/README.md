# Livespace MCP by usefulapi

Use your [Livespace](https://livespace.io) account from Claude, Cursor, or any MCP client. Search and read contacts, companies, deals, tasks and wall items, and add people, notes, deals and tasks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://livespace.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://livespace.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http livespace https://livespace.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=livespace&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Flivespace.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "livespace": {
      "url": "https://livespace.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Livespace credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/livespace/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Livespace address** (`<name>.livespace.io`), and the **API key** and **API secret** of the user the assistant acts as (turn the API on under Account settings → API → Settings, then copy the key and secret under Account settings → API → Users; the API needs the Automation package). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `livespace_get_current_user` | read | Get current user |
| `livespace_list_users` | read | List users |
| `livespace_list_custom_fields` | read | List custom fields |
| `livespace_list_sources` | read | List sources |
| `livespace_list_contact_groups` | read | List contact groups |
| `livespace_get_person` | read | Get person |
| `livespace_list_persons` | read | List persons |
| `livespace_get_company` | read | Get company |
| `livespace_list_companies` | read | List companies |
| `livespace_get_contact_wall` | read | Get contact wall |
| `livespace_get_deal` | read | Get deal |
| `livespace_list_deals` | read | List deals |
| `livespace_list_deal_processes` | read | List deal processes |
| `livespace_get_space` | read | Get space |
| `livespace_list_spaces` | read | List spaces |
| `livespace_get_task` | read | Get task |
| `livespace_list_tasks` | read | List tasks |
| `livespace_list_task_types` | read | List task types |
| `livespace_list_task_statuses` | read | List task statuses |
| `livespace_search` | read | Search Livespace |
| `livespace_list_wall_items` | read | List wall items |
| `livespace_add_person` | **write** | Add person |
| `livespace_add_person_note` | **write** | Add note to person |
| `livespace_add_company_note` | **write** | Add note to company |
| `livespace_add_deal` | **write** | Add deal |
| `livespace_add_deal_note` | **write** | Add note to deal |
| `livespace_add_task` | **write** | Add task |
| `livespace_usage_status` | meta | Usage status (free-tier meter) |
| `livespace_request_feature` | meta | Request a missing feature |
| `livespace_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `livespace_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/livespace/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `livespace_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `livespace_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `livespace_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
