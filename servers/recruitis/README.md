# Recruitis MCP by usefulapi

Use your [Recruitis](https://recruitis.io) account from Claude, Cursor, or any MCP client. Read candidates, positions, checklists, hiring-manager NPS and hiring proposals. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://recruitis.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://recruitis.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http recruitis https://recruitis.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=recruitis&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Frecruitis.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "recruitis": {
      "url": "https://recruitis.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Recruitis credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/recruitis/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **company API token** (Recruitis → **API settings** → Integration). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `recruitis_get_account` | read | Get API account |
| `recruitis_list_candidates` | read | List candidates (BI) |
| `recruitis_get_candidate` | read | Get candidate (BI) |
| `recruitis_list_positions` | read | List positions (BI) |
| `recruitis_get_position` | read | Get position (BI) |
| `recruitis_list_checklists` | read | List checklist states (BI) |
| `recruitis_list_nps` | read | List hiring NPS answers (BI) |
| `recruitis_get_candidate_personal_data` | read | Get candidate personal data |
| `recruitis_get_answer_offer` | read | Get hiring proposal (offer) |
| `recruitis_usage_status` | meta | Usage status (free-tier meter) |
| `recruitis_request_feature` | meta | Request a missing feature |
| `recruitis_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `recruitis_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/recruitis/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `recruitis_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `recruitis_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `recruitis_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
