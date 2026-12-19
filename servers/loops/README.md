# Loops MCP by usefulapi

Manage Loops contacts, mailing lists, and transactional & event emails from Claude, Cursor, or any MCP client. Hosted, no local install — connect with your Loops API key.

**Live endpoint:** `https://loops.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/loops

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://loops.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http loops https://loops.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=loops&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Floops.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "loops": {
      "url": "https://loops.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Loops credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/loops/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your Loops API key. It's validated, stored per-user, and scoped to you.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `loops_test_api_key` | read | Test API key |
| `loops_find_contact` | read | Find a contact |
| `loops_list_contact_properties` | read | List contact properties |
| `loops_list_mailing_lists` | read | List mailing lists |
| `loops_create_contact` | **write** | Create a contact |
| `loops_update_contact` | **write** | Update a contact |
| `loops_delete_contact` | **write** | Delete a contact |
| `loops_create_contact_property` | **write** | Create a contact property |
| `loops_send_event` | **write** | Send an event |
| `loops_send_transactional` | **write** | Send a transactional email |
| `loops_usage_status` | meta | Usage status (free-tier meter) |
| `loops_request_feature` | meta | Request a missing feature |
| `loops_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `loops_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/loops/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `loops_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `loops_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `loops_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
