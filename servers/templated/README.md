# Templated MCP by usefulapi

Use your [Templated](https://templated.io) account from Claude, Cursor, or any MCP client. It lists templates, layers and renders, and creates images, PDFs and videos from templates. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://templated.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://templated.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http templated https://templated.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=templated&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftemplated.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "templated": {
      "url": "https://templated.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Templated credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/templated/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Templated API key** (API Key in the Templated sidebar). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `templated_get_account` | read | Get account |
| `templated_list_templates` | read | List templates |
| `templated_get_template` | read | Get a template |
| `templated_list_template_layers` | read | List template layers |
| `templated_list_template_renders` | read | List renders of a template |
| `templated_get_render` | read | Get a render |
| `templated_list_folders` | read | List folders |
| `templated_create_render` | **write** | Create a render |
| `templated_delete_render` | **write** | Delete a render |
| `templated_clone_template` | **write** | Clone a template |
| `templated_delete_template` | **write** | Delete a template |
| `templated_usage_status` | meta | Usage status (free-tier meter) |
| `templated_request_feature` | meta | Request a missing feature |
| `templated_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `templated_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/templated/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `templated_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `templated_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `templated_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
