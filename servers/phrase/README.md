# Phrase MCP by usefulapi

Use your [Phrase](https://phrase.com) account from Claude, Cursor, or any MCP client. It reads projects, locales, keys, translations and jobs, and it creates keys and updates translations. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://phrase.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://phrase.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http phrase https://phrase.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=phrase&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fphrase.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "phrase": {
      "url": "https://phrase.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Phrase credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/phrase/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Phrase access token** (create it in Phrase under **your profile → Access tokens**) and your **account region** (EU for app.phrase.com, US for us.app.phrase.com). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `phrase_list_projects` | read | List projects |
| `phrase_get_project` | read | Get project |
| `phrase_list_accounts` | read | List accounts |
| `phrase_list_locales` | read | List locales |
| `phrase_get_locale` | read | Get locale |
| `phrase_list_keys` | read | List keys |
| `phrase_get_key` | read | Get key |
| `phrase_list_translations` | read | List translations |
| `phrase_get_translation` | read | Get translation |
| `phrase_list_jobs` | read | List jobs |
| `phrase_get_job` | read | Get job |
| `phrase_list_branches` | read | List branches |
| `phrase_list_uploads` | read | List uploads |
| `phrase_get_upload` | read | Get upload |
| `phrase_list_tags` | read | List tags |
| `phrase_create_key` | **write** | Create key |
| `phrase_update_translation` | **write** | Update translation |
| `phrase_usage_status` | meta | Usage status (free-tier meter) |
| `phrase_request_feature` | meta | Request a missing feature |
| `phrase_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `phrase_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/phrase/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `phrase_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `phrase_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `phrase_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
