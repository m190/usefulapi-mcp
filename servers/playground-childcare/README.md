# Playground MCP by usefulapi

Use your [Playground](https://tryplayground.com) account from Claude, Cursor, or any MCP client. Read CRM leads and tasks, and summarize lead pipelines. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://playground-childcare.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://playground-childcare.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http playground-childcare https://playground-childcare.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=playground-childcare&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fplayground-childcare.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "playground-childcare": {
      "url": "https://playground-childcare.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Playground credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/playground-childcare/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Playground API key** (request it from your Playground account manager; the API is a paid add-on) and **CRM Config ID** (from the CRM dashboard URL). The server validates the credentials and stores them per user in the hosted OAuth connection grant. No keys go in config files. Lead records may contain children’s and guardians’ personal information; access only accounts and fields your organization authorizes.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `playgroundchildcare_list_leads` | read | List CRM leads |
| `playgroundchildcare_list_tasks` | read | List CRM tasks |
| `playgroundchildcare_lead_pipeline_report` | read | Summarize lead pipeline |
| `playgroundchildcare_usage_status` | meta | Usage status (free-tier meter) |
| `playgroundchildcare_request_feature` | meta | Request a missing feature |
| `playgroundchildcare_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `playgroundchildcare_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/playground-childcare/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `playgroundchildcare_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `playgroundchildcare_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `playgroundchildcare_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
