# Rule MCP by usefulapi

Use your [Rule](https://www.rule.io) account from Claude, Cursor, or any MCP client. It reads subscribers, tags, segments, templates and suppressions, and can create or update subscribers and change their tags. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://rule-io.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://rule-io.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http rule-io https://rule-io.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=rule-io&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Frule-io.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "rule-io": {
      "url": "https://rule-io.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Rule credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/rule-io/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Rule API key** (create it on the account settings page in Rule). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `rule_list_subscribers` | read | List subscribers |
| `rule_get_subscriber` | read | Get subscriber |
| `rule_list_subscriber_tags` | read | List subscriber tags |
| `rule_get_subscriber_preferences` | read | Get subscriber preferences |
| `rule_list_tags` | read | List tags |
| `rule_get_tag` | read | Get tag |
| `rule_list_segments` | read | List segments |
| `rule_list_templates` | read | List templates |
| `rule_get_template` | read | Get template |
| `rule_list_field_groups` | read | List subscriber field groups |
| `rule_get_field_group` | read | Get subscriber field group |
| `rule_list_suppressions` | read | List suppressions |
| `rule_list_preference_groups` | read | List preference groups |
| `rule_list_journeys` | read | List journeys |
| `rule_create_subscriber` | **write** | Create subscriber |
| `rule_update_subscriber` | **write** | Update subscriber |
| `rule_add_subscriber_tags` | **write** | Add tags to subscriber |
| `rule_remove_subscriber_tag` | **write** | Remove tag from subscriber |
| `rule_usage_status` | meta | Usage status (free-tier meter) |
| `rule_request_feature` | meta | Request a missing feature |
| `rule_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `rule_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/rule-io/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `rule_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `rule_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `rule_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
