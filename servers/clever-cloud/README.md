# Clever Cloud MCP by usefulapi

Use your [Clever Cloud](https://www.clever-cloud.com) account from Claude, Cursor, or any MCP client. It reads applications, deployments, instances, domains, add-ons, zones and instance types. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://clever-cloud.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://clever-cloud.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http clever-cloud https://clever-cloud.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=clever-cloud&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fclever-cloud.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "clever-cloud": {
      "url": "https://clever-cloud.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Clever Cloud credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/clever-cloud/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Clever Cloud personal API token** (Clever Cloud console → Users → API tokens). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `clevercloud_get_account` | read | Get the account |
| `clevercloud_list_organisations` | read | List organisations |
| `clevercloud_list_applications` | read | List applications |
| `clevercloud_get_application` | read | Get an application |
| `clevercloud_list_application_instances` | read | List application instances |
| `clevercloud_list_deployments` | read | List deployments |
| `clevercloud_get_deployment` | read | Get a deployment |
| `clevercloud_list_domains` | read | List application domains |
| `clevercloud_list_addons` | read | List add-ons |
| `clevercloud_get_addon` | read | Get an add-on |
| `clevercloud_list_addon_applications` | read | List applications linked to an add-on |
| `clevercloud_list_zones` | read | List zones |
| `clevercloud_list_instance_types` | read | List instance types |
| `clevercloud_usage_status` | meta | Usage status (free-tier meter) |
| `clevercloud_request_feature` | meta | Request a missing feature |
| `clevercloud_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `clevercloud_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/clever-cloud/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `clevercloud_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `clevercloud_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `clevercloud_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
