# CINC MCP by usefulapi

Use your [CINC](https://www.cincpro.com/) account from Claude, Cursor, or any MCP client. Read leads, agents, notes, text messages and deals, and create or change leads, add notes and manage labels. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://cinc.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://cinc.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http cinc https://cinc.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=cinc&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcinc.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "cinc": {
      "url": "https://cinc.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your CINC account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/cinc/

<!-- connect:end (generated above, edit below) -->

On first connect you sign in to CINC as a broker or site owner and approve access. The server stores the connection per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `cinc_get_me` | read | Get the signed-in user |
| `cinc_list_agents` | read | List agents |
| `cinc_get_agent` | read | Get an agent |
| `cinc_search_leads` | read | Search leads |
| `cinc_get_lead` | read | Get a lead |
| `cinc_list_lead_notes` | read | List a lead's notes |
| `cinc_get_note` | read | Get a note |
| `cinc_list_lead_texts` | read | List a lead's text messages |
| `cinc_list_deals` | read | List deals |
| `cinc_get_deal` | read | Get a deal |
| `cinc_list_lead_deals` | read | List a lead's deals |
| `cinc_list_labels` | read | List lead labels |
| `cinc_lead_report` | read | Lead report |
| `cinc_create_lead` | **write** | Create a lead |
| `cinc_update_lead` | **write** | Update a lead |
| `cinc_add_note` | **write** | Add a note to a lead |
| `cinc_create_label` | **write** | Create a lead label |
| `cinc_apply_labels` | **write** | Add labels to a lead |
| `cinc_remove_labels` | **write** | Remove labels from a lead |
| `cinc_usage_status` | meta | Usage status (free-tier meter) |
| `cinc_request_feature` | meta | Request a missing feature |
| `cinc_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `cinc_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/cinc/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `cinc_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `cinc_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `cinc_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
