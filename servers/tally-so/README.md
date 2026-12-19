# Tally MCP by usefulapi

Use your [Tally](https://tally.so) account from Claude, Cursor, or any MCP client. Read forms, responses, drop-off analytics and webhook deliveries, and create forms or publish a saved draft. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://tally-so.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://tally-so.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http tally-so https://tally-so.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=tally-so&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftally-so.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "tally-so": {
      "url": "https://tally-so.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Tally credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/tally-so/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Tally API key** (Settings → API keys in Tally; it starts with tly-). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `tally_get_me` | read | Get the current user |
| `tally_list_workspaces` | read | List workspaces |
| `tally_get_workspace` | read | Get a workspace |
| `tally_list_folders` | read | List workspace folders |
| `tally_list_forms` | read | List forms |
| `tally_get_form` | read | Get a form |
| `tally_list_form_questions` | read | List form questions |
| `tally_list_submissions` | read | List form submissions |
| `tally_get_submission` | read | Get a form submission |
| `tally_get_form_metrics` | read | Get form metrics |
| `tally_get_form_drop_off` | read | Get form drop-off |
| `tally_list_webhooks` | read | List webhooks |
| `tally_list_webhook_events` | read | List webhook deliveries |
| `tally_create_form` | **write** | Create a form |
| `tally_update_form` | **write** | Rename or publish a form |
| `tally_usage_status` | meta | Usage status (free-tier meter) |
| `tally_request_feature` | meta | Request a missing feature |
| `tally_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `tally_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/tally-so/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `tally_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `tally_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `tally_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
