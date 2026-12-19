# Helicone MCP by usefulapi

Use your [Helicone](https://www.helicone.ai) account from Claude, Cursor, or any MCP client. It queries logged LLM requests, sessions, user metrics and prompts, and it can add feedback or a custom property to one request. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://helicone.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://helicone.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http helicone https://helicone.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=helicone&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhelicone.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "helicone": {
      "url": "https://helicone.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Helicone credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/helicone/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Helicone API key** (Helicone → Settings → API Keys) and your **region** (US or EU, where the API key was created). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `helicone_query_requests` | read | Query requests |
| `helicone_get_request` | read | Get request |
| `helicone_query_sessions` | read | Query sessions |
| `helicone_get_session_metrics` | read | Get session metrics |
| `helicone_query_user_metrics` | read | Query user metrics |
| `helicone_query_prompts` | read | Query prompts |
| `helicone_get_prompt` | read | Get prompt |
| `helicone_submit_feedback` | **write** | Submit request feedback |
| `helicone_set_request_property` | **write** | Set request property |
| `helicone_usage_status` | meta | Usage status (free-tier meter) |
| `helicone_request_feature` | meta | Request a missing feature |
| `helicone_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `helicone_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/helicone/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `helicone_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `helicone_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `helicone_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
