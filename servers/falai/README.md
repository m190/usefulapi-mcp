# fal.ai MCP by usefulapi

Run fal.ai models, poll the inference queue and read model schemas. Hosted, no local install.

**Live endpoint:** `https://falai.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://falai.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http falai https://falai.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=falai&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffalai.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "falai": {
      "url": "https://falai.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your fal.ai credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/falai/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your **fal.ai credentials**. They are validated, stored
per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `falai_list_models` | read | List models |
| `falai_get_model_schema` | read | Get model schema |
| `falai_get_request_status` | read | Get request status |
| `falai_get_request_result` | read | Get request result |
| `falai_submit_request` | **write** | Submit request |
| `falai_run_model` | **write** | Run model (subscribe) |
| `falai_cancel_request` | **write** | Cancel request |
| `falai_usage_status` | meta | Usage status (free-tier meter) |
| `falai_request_feature` | meta | Request a missing feature |
| `falai_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `falai_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/falai/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `falai_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `falai_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `falai_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT
