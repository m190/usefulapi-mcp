# Fitbit MCP by usefulapi

Read Fitbit profile, activity, sleep, heart rate and device data. Hosted, no local install.

**Live endpoint:** `https://fitbit.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://fitbit.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http fitbit https://fitbit.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=fitbit&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffitbit.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "fitbit": {
      "url": "https://fitbit.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Fitbit credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/fitbit/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your **Fitbit credentials**. They are validated, stored
per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `fitbit_get_profile` | read | Get profile |
| `fitbit_get_devices` | read | Get devices |
| `fitbit_daily_activity_summary` | read | Daily activity summary |
| `fitbit_activity_time_series` | read | Activity time series |
| `fitbit_activity_goals` | read | Activity goals |
| `fitbit_lifetime_stats` | read | Lifetime stats |
| `fitbit_heart_rate` | read | Heart rate |
| `fitbit_sleep_log` | read | Sleep log |
| `fitbit_weight_log` | read | Weight log |
| `fitbit_body_fat_log` | read | Body fat log |
| `fitbit_food_log` | read | Food log |
| `fitbit_water_log` | read | Water log |
| `fitbit_spo2` | read | SpO2 |
| `fitbit_hrv` | read | HRV |
| `fitbit_breathing_rate` | read | Breathing rate |
| `fitbit_cardio_score` | read | Cardio score |
| `fitbit_skin_temperature` | read | Skin temperature |
| `fitbit_usage_status` | meta | Usage status (free-tier meter) |
| `fitbit_request_feature` | meta | Request a missing feature |
| `fitbit_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `fitbit_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/fitbit/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `fitbit_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `fitbit_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `fitbit_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT
