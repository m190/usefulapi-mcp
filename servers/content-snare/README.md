# Content Snare MCP by usefulapi

Use your [Content Snare](https://contentsnare.com) account from Claude, Cursor, or any MCP client. Read clients, requests, pages and templates, and create requests and clients or approve submitted fields. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://content-snare.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://content-snare.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http content-snare https://content-snare.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=content-snare&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcontent-snare.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "content-snare": {
      "url": "https://content-snare.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Content Snare credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/content-snare/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Content Snare personal access token** (it starts with `cs_pat_`), created under Settings → Security → Personal Access Tokens. API access must be on under Settings → Integrations → API. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `contentsnare_whoami` | read | Show the connected identity |
| `contentsnare_list_clients` | read | List clients |
| `contentsnare_get_client` | read | Get a client |
| `contentsnare_list_client_companies` | read | List client companies |
| `contentsnare_list_requests` | read | List requests |
| `contentsnare_get_request` | read | Get a request |
| `contentsnare_get_page` | read | Get a page |
| `contentsnare_list_folders` | read | List folders |
| `contentsnare_list_request_templates` | read | List request templates |
| `contentsnare_list_communication_templates` | read | List communication templates |
| `contentsnare_list_team_members` | read | List team members |
| `contentsnare_get_team_member` | read | Get a team member |
| `contentsnare_list_webhooks` | read | List webhooks |
| `contentsnare_get_webhook` | read | Get a webhook |
| `contentsnare_create_client` | **write** | Create a client |
| `contentsnare_update_client` | **write** | Update a client |
| `contentsnare_delete_client` | **write** | Delete a client |
| `contentsnare_create_request` | **write** | Create a request |
| `contentsnare_update_request` | **write** | Update a request |
| `contentsnare_delete_request` | **write** | Delete a request |
| `contentsnare_create_page` | **write** | Create a page |
| `contentsnare_submit_request_fields` | **write** | Submit all fields of a request |
| `contentsnare_approve_request_fields` | **write** | Approve all submitted fields of a request |
| `contentsnare_review_field` | **write** | Review a field |
| `contentsnare_run_integration_actions` | **write** | Run integration actions of a request |
| `contentsnare_usage_status` | meta | Usage status (free-tier meter) |
| `contentsnare_request_feature` | meta | Request a missing feature |
| `contentsnare_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `contentsnare_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/content-snare/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `contentsnare_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `contentsnare_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `contentsnare_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
