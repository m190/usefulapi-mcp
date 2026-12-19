# NCBI PubMed MCP by usefulapi

Use your [NCBI PubMed](https://pubmed.ncbi.nlm.nih.gov) account from Claude, Cursor, or any MCP client. Search PubMed, read article summaries and abstracts, find similar articles, and read the database's search fields, all read-only. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://pubmed-ncbi-e-utilities.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://pubmed-ncbi-e-utilities.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http pubmed-ncbi-e-utilities https://pubmed-ncbi-e-utilities.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=pubmed-ncbi-e-utilities&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpubmed-ncbi-e-utilities.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "pubmed-ncbi-e-utilities": {
      "url": "https://pubmed-ncbi-e-utilities.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your NCBI PubMed credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/pubmed-ncbi-e-utilities/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **NCBI API key**, created in your NCBI account under **Settings → API Key Management**. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `pubmed_search` | read | Search PubMed |
| `pubmed_summary` | read | Get article summaries |
| `pubmed_fetch_abstracts` | read | Get abstracts |
| `pubmed_fetch_fulltext` | read | Get full text |
| `pubmed_related` | read | Find related articles |
| `pubmed_database_info` | read | PubMed database info |
| `pubmed_usage_status` | meta | Usage status (free-tier meter) |
| `pubmed_request_feature` | meta | Request a missing feature |
| `pubmed_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `pubmed_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/pubmed-ncbi-e-utilities/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `pubmed_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `pubmed_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `pubmed_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
