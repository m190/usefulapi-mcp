# NEURONwriter MCP by usefulapi

Use your [NEURONwriter](https://neuronwriter.com) account from Claude, Cursor, or any MCP client. Read your NEURONwriter projects, content analyses, recommendations and saved drafts, score drafts, and create analyses or save drafts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://neuronwriter.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://neuronwriter.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http neuronwriter https://neuronwriter.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=neuronwriter&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fneuronwriter.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "neuronwriter": {
      "url": "https://neuronwriter.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your NEURONwriter credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/neuronwriter/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Neuron API key** (NEURONwriter → your profile → Neuron API access). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `neuronwriter_list_projects` | read | List projects |
| `neuronwriter_list_queries` | read | List queries |
| `neuronwriter_get_query` | read | Get query recommendations |
| `neuronwriter_get_content` | read | Get saved content |
| `neuronwriter_evaluate_content` | read | Score a draft |
| `neuronwriter_create_query` | **write** | Create a content analysis |
| `neuronwriter_import_content` | **write** | Save draft content |
| `neuronwriter_usage_status` | meta | Usage status (free-tier meter) |
| `neuronwriter_request_feature` | meta | Request a missing feature |
| `neuronwriter_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `neuronwriter_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/neuronwriter/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `neuronwriter_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `neuronwriter_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `neuronwriter_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
