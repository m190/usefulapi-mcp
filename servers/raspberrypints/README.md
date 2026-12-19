# RaspberryPints MCP by usefulapi

Use your [RaspberryPints](https://www.raspberrypints.com) account from Claude, Cursor, or any MCP client. Read taps, beers and pours, and add beers or put them on tap. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://raspberrypints.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://raspberrypints.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http raspberrypints https://raspberrypints.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=raspberrypints&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fraspberrypints.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "raspberrypints": {
      "url": "https://raspberrypints.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your RaspberryPints credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/raspberrypints/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **brewery ID** (shown on the API Keys page) and a **Partner API key** (admin panel → API Keys, Owner access). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `raspberrypints_get_brewery` | read | Get the brewery |
| `raspberrypints_list_beers` | read | List beers |
| `raspberrypints_get_beer` | read | Get a beer |
| `raspberrypints_get_beer_by_external_id` | read | Get a beer by external id |
| `raspberrypints_list_taps` | read | List taps |
| `raspberrypints_get_tap` | read | Get a tap |
| `raspberrypints_get_tap_by_external_id` | read | Get a tap by external id |
| `raspberrypints_get_taplist` | read | Get the taplist |
| `raspberrypints_list_pours` | read | List pours |
| `raspberrypints_get_pour_by_external_id` | read | Get a pour by external id |
| `raspberrypints_create_beer` | **write** | Create a beer |
| `raspberrypints_update_beer` | **write** | Update a beer |
| `raspberrypints_create_tap` | **write** | Create a tap |
| `raspberrypints_tap_beer` | **write** | Tap a beer |
| `raspberrypints_untap_tap` | **write** | Untap a tap |
| `raspberrypints_usage_status` | meta | Usage status (free-tier meter) |
| `raspberrypints_request_feature` | meta | Request a missing feature |
| `raspberrypints_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `raspberrypints_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/raspberrypints/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `raspberrypints_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `raspberrypints_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `raspberrypints_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
