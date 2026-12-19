# Trainual MCP by usefulapi

Use your [Trainual](https://trainual.com) account from Claude, Cursor, or any MCP client. Read users, training subjects, completions, content and groups, and change users and responsibilities. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://trainual.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://trainual.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http trainual https://trainual.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=trainual&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftrainual.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "trainual": {
      "url": "https://trainual.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Trainual credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/trainual/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Trainual API token** (My settings → Integrations & AI; an Admin or higher creates it). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `trainual_list_users` | read | List users |
| `trainual_get_user` | read | Get a user |
| `trainual_list_user_activities` | read | List a user's activities |
| `trainual_list_activities` | read | List account activities |
| `trainual_list_subjects` | read | List subjects |
| `trainual_get_subject` | read | Get a subject |
| `trainual_list_completions` | read | List completions |
| `trainual_list_subject_completions` | read | List completions for a subject |
| `trainual_list_assignments` | read | List assignments |
| `trainual_list_content` | read | List content |
| `trainual_search_content` | read | Search content |
| `trainual_get_page` | read | Get a page |
| `trainual_get_document` | read | Get a document |
| `trainual_list_groups` | read | List groups |
| `trainual_get_group` | read | Get a group |
| `trainual_list_responsibilities` | read | List responsibilities |
| `trainual_list_user_responsibilities` | read | List a user's responsibilities |
| `trainual_create_user` | **write** | Create a user |
| `trainual_update_user` | **write** | Update a user |
| `trainual_assign_responsibility` | **write** | Assign a responsibility to a user |
| `trainual_unassign_responsibility` | **write** | Remove a responsibility from a user |
| `trainual_usage_status` | meta | Usage status (free-tier meter) |
| `trainual_request_feature` | meta | Request a missing feature |
| `trainual_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `trainual_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/trainual/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `trainual_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `trainual_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `trainual_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
