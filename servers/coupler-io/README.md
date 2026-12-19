# Coupler.io MCP by usefulapi

Use your [Coupler.io](https://www.coupler.io) account from Claude, Cursor, or any MCP client. It reads workspaces, data flows, datasets and snapshots, and runs read-only SQL on dataset rows. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://coupler-io.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://coupler-io.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http coupler-io https://coupler-io.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=coupler-io&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcoupler-io.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "coupler-io": {
      "url": "https://coupler-io.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Coupler.io credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/coupler-io/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Coupler.io personal API token** (Settings → API at app.coupler.io/app/api; your plan must include the public API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `coupler_list_workspaces` | read | List workspaces |
| `coupler_list_dataflows` | read | List data flows |
| `coupler_get_dataflow` | read | Get a data flow |
| `coupler_list_datasets` | read | List datasets |
| `coupler_get_dataset` | read | Get a dataset |
| `coupler_query_dataset` | read | Query a dataset |
| `coupler_list_dataset_snapshots` | read | List dataset snapshots |
| `coupler_get_dataset_snapshot` | read | Get a dataset snapshot |
| `coupler_usage_status` | meta | Usage status (free-tier meter) |
| `coupler_request_feature` | meta | Request a missing feature |
| `coupler_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `coupler_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/coupler-io/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `coupler_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `coupler_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `coupler_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
