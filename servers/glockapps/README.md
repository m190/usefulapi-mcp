# GlockApps MCP by usefulapi

Use your [GlockApps](https://www.glockapps.com) account from Claude, Cursor, or any MCP client. It reads inbox placement test reports and seed addresses, and it creates manual tests. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://glockapps.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://glockapps.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http glockapps https://glockapps.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=glockapps&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fglockapps.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "glockapps": {
      "url": "https://glockapps.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your GlockApps credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/glockapps/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **GlockApps API key** (account settings → API in GlockApps). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `glockapps_list_projects` | read | List projects |
| `glockapps_get_project` | read | Get a project |
| `glockapps_list_sending_accounts` | read | List connected mailboxes |
| `glockapps_list_folders` | read | List folders |
| `glockapps_list_providers` | read | List mailbox providers |
| `glockapps_list_project_providers` | read | List project mailbox providers |
| `glockapps_list_blocklist_servers` | read | List blocklist servers |
| `glockapps_list_tests` | read | List test results |
| `glockapps_get_test` | read | Get a test report |
| `glockapps_get_test_seed_accounts` | read | Get test seed addresses |
| `glockapps_get_test_email_info` | read | Get test email details |
| `glockapps_check_test_html` | read | Check test HTML |
| `glockapps_create_manual_test` | **write** | Create a manual inbox placement test |
| `glockapps_usage_status` | meta | Usage status (free-tier meter) |
| `glockapps_request_feature` | meta | Request a missing feature |
| `glockapps_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `glockapps_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/glockapps/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `glockapps_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `glockapps_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `glockapps_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
