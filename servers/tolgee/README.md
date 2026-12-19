# Tolgee MCP by usefulapi

Use your [Tolgee](https://tolgee.io) account from Claude, Cursor, or any MCP client. Read projects, languages, keys, translations, tasks and members, and set translation texts or translation states. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://tolgee.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://tolgee.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http tolgee https://tolgee.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=tolgee&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftolgee.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "tolgee": {
      "url": "https://tolgee.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Tolgee credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/tolgee/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Tolgee personal access token** (it starts with tgpat_, created under your account settings in Tolgee). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `tolgee_get_current_user` | read | Get the current user |
| `tolgee_list_projects` | read | List projects |
| `tolgee_get_project` | read | Get a project |
| `tolgee_list_languages` | read | List project languages |
| `tolgee_list_namespaces` | read | List namespaces |
| `tolgee_list_branches` | read | List branches |
| `tolgee_list_members` | read | List project members |
| `tolgee_list_keys` | read | List keys |
| `tolgee_get_key` | read | Get a key |
| `tolgee_search_translations` | read | Search translations |
| `tolgee_list_tasks` | read | List tasks |
| `tolgee_get_task` | read | Get a task |
| `tolgee_set_translations` | **write** | Set translations |
| `tolgee_set_translation_state` | **write** | Set translation state |
| `tolgee_usage_status` | meta | Usage status (free-tier meter) |
| `tolgee_request_feature` | meta | Request a missing feature |
| `tolgee_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `tolgee_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/tolgee/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `tolgee_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `tolgee_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `tolgee_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
