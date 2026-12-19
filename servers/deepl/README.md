# DeepL MCP by usefulapi

Use your [DeepL](https://www.deepl.com) account from Claude, Cursor, or any MCP client. It translates, rephrases and corrects text, checks usage and limits, and creates, reads or deletes glossaries. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://deepl.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://deepl.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http deepl https://deepl.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=deepl&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdeepl.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "deepl": {
      "url": "https://deepl.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your DeepL credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/deepl/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **DeepL API key** and your **DeepL plan** (Pro or API, or Free). You find the key in your DeepL account under API keys. A Free key must not process personal data. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `deepl_translate_text` | **write** | Translate text |
| `deepl_rephrase_text` | **write** | Improve text |
| `deepl_correct_text` | **write** | Correct text |
| `deepl_get_usage` | read | Get usage and limits |
| `deepl_list_languages` | read | List languages |
| `deepl_list_glossaries` | read | List glossaries |
| `deepl_get_glossary` | read | Get a glossary |
| `deepl_get_glossary_entries` | read | Get glossary entries |
| `deepl_create_glossary` | **write** | Create a glossary |
| `deepl_delete_glossary` | **write** | Delete a glossary |
| `deepl_usage_status` | meta | Usage status (free-tier meter) |
| `deepl_request_feature` | meta | Request a missing feature |
| `deepl_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `deepl_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/deepl/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `deepl_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `deepl_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `deepl_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
