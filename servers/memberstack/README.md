# Memberstack MCP by usefulapi

Use your [Memberstack](https://www.memberstack.com) account from Claude, Cursor, or any MCP client. Read and manage members and data table records, and verify member tokens. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://memberstack.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://memberstack.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http memberstack https://memberstack.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=memberstack&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmemberstack.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "memberstack": {
      "url": "https://memberstack.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Memberstack credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/memberstack/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Memberstack secret key** (Developer → Keys & IDs; it starts with sk_sb_ in test mode or sk_ in live mode). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `memberstack_list_members` | read | List members |
| `memberstack_get_member` | read | Get a member |
| `memberstack_verify_token` | read | Verify a member token |
| `memberstack_create_member` | **write** | Create a member |
| `memberstack_update_member` | **write** | Update a member |
| `memberstack_add_free_plan` | **write** | Add a free plan to a member |
| `memberstack_remove_free_plan` | **write** | Remove a free plan from a member |
| `memberstack_list_data_tables` | read | List data tables |
| `memberstack_get_data_table` | read | Get a data table |
| `memberstack_query_records` | read | Query data table records |
| `memberstack_create_record` | **write** | Create a data table record |
| `memberstack_update_record` | **write** | Update a data table record |
| `memberstack_usage_status` | meta | Usage status (free-tier meter) |
| `memberstack_request_feature` | meta | Request a missing feature |
| `memberstack_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `memberstack_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/memberstack/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `memberstack_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `memberstack_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `memberstack_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
