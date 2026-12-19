# Sensibo MCP by usefulapi

Use your [Sensibo](https://sensibo.com) account from Claude, Cursor, or any MCP client. Read the temperature, humidity, AC state and history of your devices, and change AC power, mode, temperature or a timer. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://sensibo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sensibo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sensibo https://sensibo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sensibo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsensibo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sensibo": {
      "url": "https://sensibo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Sensibo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sensibo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Sensibo API key** (home.sensibo.com/me/api, then Add API key). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sensibo_list_devices` | read | List devices |
| `sensibo_get_device` | read | Get device |
| `sensibo_get_capabilities` | read | Get device capabilities |
| `sensibo_get_measurements` | read | Get current measurements |
| `sensibo_get_ac_states` | read | Get AC state history |
| `sensibo_get_historical_measurements` | read | Get historical measurements |
| `sensibo_get_device_events` | read | Get device events |
| `sensibo_get_timer` | read | Get timer |
| `sensibo_list_schedules` | read | List schedules |
| `sensibo_get_schedule` | read | Get schedule |
| `sensibo_get_climate_react` | read | Get Climate React settings |
| `sensibo_set_ac_state` | **write** | Set AC state |
| `sensibo_set_timer` | **write** | Set timer |
| `sensibo_clear_timer` | **write** | Clear timer |
| `sensibo_usage_status` | meta | Usage status (free-tier meter) |
| `sensibo_request_feature` | meta | Request a missing feature |
| `sensibo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sensibo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sensibo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sensibo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sensibo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sensibo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
