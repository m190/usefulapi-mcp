# Lambda Labs MCP by usefulapi

Use your [Lambda Labs](https://lambdalabs.com) account from Claude, Cursor, or any MCP client — read GPU instances, instance types, images, filesystems and firewall rules, and launch or terminate instances. Hosted,
no local install: connect with your own credentials.

**Live endpoint:** `https://lambda-labs.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://lambda-labs.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http lambda-labs https://lambda-labs.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=lambda-labs&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Flambda-labs.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "lambda-labs": {
      "url": "https://lambda-labs.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Lambda Labs credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/lambda-labs/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **Lambda Cloud API key** (Lambda Cloud dashboard → API keys). It is validated, stored per-user, and scoped to you — no
keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `lambda_list_instances` | read | List instances |
| `lambda_get_instance` | read | Get instance |
| `lambda_list_instance_types` | read | List instance types |
| `lambda_list_images` | read | List images |
| `lambda_list_filesystems` | read | List filesystems |
| `lambda_list_firewall_rules` | read | List firewall rules |
| `lambda_list_firewall_rulesets` | read | List firewall rulesets |
| `lambda_get_firewall_ruleset` | read | Get firewall ruleset |
| `lambda_list_audit_events` | read | List audit events |
| `lambda_launch_instance` | **write** | Launch instance |
| `lambda_restart_instances` | **write** | Restart instances |
| `lambda_terminate_instances` | **write** | Terminate instances |
| `lambda_update_instance` | **write** | Update instance |
| `lambda_create_filesystem` | **write** | Create filesystem |
| `lambda_delete_filesystem` | **write** | Delete filesystem |
| `lambda_labs_usage_status` | meta | Usage status (free-tier meter) |
| `lambda_labs_request_feature` | meta | Request a missing feature |
| `lambda_labs_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `lambda_labs_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/lambda-labs/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `lambda_labs_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `lambda_labs_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `lambda_labs_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
