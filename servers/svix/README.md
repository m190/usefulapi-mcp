# Svix MCP by usefulapi

Send and debug webhooks — applications, endpoints, messages, delivery attempts and replays. Hosted, no local install.

**Live endpoint:** `https://svix.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://svix.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http svix https://svix.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=svix&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsvix.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "svix": {
      "url": "https://svix.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Svix credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/svix/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your **Svix credentials**. They are validated,
stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `svix_list_applications` | read | List applications |
| `svix_get_application` | read | Get one application |
| `svix_list_endpoints` | read | List endpoints |
| `svix_get_endpoint` | read | Get one endpoint |
| `svix_get_endpoint_stats` | read | Get endpoint delivery stats |
| `svix_list_messages` | read | List messages |
| `svix_get_message` | read | Get one message |
| `svix_list_attempts_by_message` | read | List delivery attempts for a message |
| `svix_list_attempts_by_endpoint` | read | List delivery attempts for an endpoint |
| `svix_list_endpoint_messages` | read | List messages for an endpoint |
| `svix_list_event_types` | read | List event types |
| `svix_get_event_type` | read | Get one event type |
| `svix_list_background_tasks` | read | List background tasks |
| `svix_health` | read | Check API health |
| `svix_create_application` | **write** | Create an application |
| `svix_create_endpoint` | **write** | Create an endpoint |
| `svix_send_message` | **write** | Send a message |
| `svix_resend_message` | **write** | Resend a message to one endpoint |
| `svix_recover_endpoint` | **write** | Recover an endpoint's failed messages |
| `svix_usage_status` | meta | Usage status (free-tier meter) |
| `svix_request_feature` | meta | Request a missing feature |
| `svix_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `svix_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/svix/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `svix_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `svix_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `svix_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT
