# Icypeas MCP by usefulapi

Use your [Icypeas](https://www.icypeas.com) account from Claude,
Cursor, or any MCP client. Find and verify professional emails, scrape profiles and companies, and search the lead database. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://icypeas.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://icypeas.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http icypeas https://icypeas.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=icypeas&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ficypeas.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "icypeas": {
      "url": "https://icypeas.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Icypeas credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/icypeas/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Icypeas API key** (Icypeas app → API, with API access turned on). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `icypeas_get_subscription` | read | Get subscription and credits |
| `icypeas_get_search_result` | read | Get search result |
| `icypeas_list_bulk_files` | read | List bulk search files |
| `icypeas_count_people` | read | Count matching people |
| `icypeas_count_companies` | read | Count matching companies |
| `icypeas_find_email` | **write** | Find email (spends credits) |
| `icypeas_verify_email` | **write** | Verify email (spends credits) |
| `icypeas_find_domain_emails` | **write** | Find emails for a domain (spends credits) |
| `icypeas_find_profile_url` | **write** | Find a person's profile URL (spends credits) |
| `icypeas_find_company_url` | **write** | Find a company's page URL (spends credits) |
| `icypeas_scrape_profile` | **write** | Scrape a profile (spends credits) |
| `icypeas_scrape_company` | **write** | Scrape a company page (spends credits) |
| `icypeas_find_people` | **write** | Find people in the lead database (spends credits) |
| `icypeas_find_companies` | **write** | Find companies in the lead database (spends credits) |
| `icypeas_reverse_email_lookup` | **write** | Find a profile from an email (spends credits) |
| `icypeas_usage_status` | meta | Usage status (free-tier meter) |
| `icypeas_request_feature` | meta | Request a missing feature |
| `icypeas_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `icypeas_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/icypeas/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `icypeas_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `icypeas_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `icypeas_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
