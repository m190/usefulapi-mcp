# Combo MCP by usefulapi

Use your [Combo](https://combohr.com) account from Claude, Cursor, or any MCP client. It reads shifts, contracts, absences and revenue, and it can set revenue and employee ID mappings. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://combo-rota.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://combo-rota.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http combo-rota https://combo-rota.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=combo-rota&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcombo-rota.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "combo-rota": {
      "url": "https://combo-rota.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Combo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/combo-rota/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Combo Partner API token** (Combo → Configuration → Intégration → Accès API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `combo_list_locations` | read | List locations |
| `combo_list_contracts` | read | List contracts |
| `combo_get_contract_history` | read | Get contract history |
| `combo_list_ended_contracts` | read | List ended contracts |
| `combo_list_plannings` | read | List shifts |
| `combo_get_shift` | read | Get shift |
| `combo_list_absences` | read | List absences |
| `combo_list_revenues` | read | List revenues |
| `combo_upsert_revenue` | **write** | Set revenue for a day |
| `combo_list_client_partners` | read | List client partners |
| `combo_list_employee_id_mappings` | read | List employee ID mappings |
| `combo_get_employee_id_mapping` | read | Get employee ID mapping |
| `combo_upsert_employee_id_mapping` | **write** | Set employee ID mapping |
| `combo_usage_status` | meta | Usage status (free-tier meter) |
| `combo_request_feature` | meta | Request a missing feature |
| `combo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `combo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/combo-rota/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `combo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `combo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `combo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
