# DeepInfra MCP by usefulapi

Run DeepInfra inference, list models and read account rate limits. Hosted, no local install.

**Live endpoint:** `https://deepinfra.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://deepinfra.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http deepinfra https://deepinfra.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=deepinfra&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdeepinfra.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "deepinfra": {
      "url": "https://deepinfra.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your DeepInfra credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/deepinfra/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your **DeepInfra credentials**. They are validated, stored
per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `deepinfra_get_account` | read | Get account |
| `deepinfra_get_rate_limit` | read | Get rate limit |
| `deepinfra_list_api_tokens` | read | List API tokens |
| `deepinfra_get_usage` | read | Get usage |
| `deepinfra_get_usage_tokens` | read | Get token usage |
| `deepinfra_get_usage_rent` | read | Get GPU rental usage |
| `deepinfra_list_invoices` | read | List invoices |
| `deepinfra_list_deployments` | read | List deployments |
| `deepinfra_get_deployment` | read | Get deployment |
| `deepinfra_get_deployment_stats` | read | Get deployment stats |
| `deepinfra_get_gpu_availability` | read | Get GPU availability |
| `deepinfra_list_models` | read | List models |
| `deepinfra_get_model` | read | Get model |
| `deepinfra_get_hardware` | read | Get hardware |
| `deepinfra_query_logs` | read | Query logs |
| `deepinfra_get_live_metrics` | read | Get live metrics |
| `deepinfra_start_deployment` | **write** | Start deployment |
| `deepinfra_stop_deployment` | **write** | Stop deployment |
| `deepinfra_usage_status` | meta | Usage status (free-tier meter) |
| `deepinfra_request_feature` | meta | Request a missing feature |
| `deepinfra_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `deepinfra_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/deepinfra/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `deepinfra_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `deepinfra_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `deepinfra_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT
