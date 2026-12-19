# Bitrise MCP by usefulapi

Use your [Bitrise](https://www.bitrise.io) account from Claude, Cursor, or any MCP client. It reads apps, builds, build logs, test results and artifact lists, and can trigger or abort builds. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://bitrise.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://bitrise.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http bitrise https://bitrise.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=bitrise&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbitrise.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "bitrise": {
      "url": "https://bitrise.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Bitrise credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/bitrise/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Bitrise personal access token** (in your Bitrise account under Personal access tokens). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `bitrise_get_profile` | read | Get my profile |
| `bitrise_list_organizations` | read | List organizations |
| `bitrise_get_organization` | read | Get an organization |
| `bitrise_list_available_stacks` | read | List available stacks |
| `bitrise_search_steps` | read | Search Bitrise steps |
| `bitrise_list_apps` | read | List apps |
| `bitrise_get_app` | read | Get an app |
| `bitrise_list_build_workflows` | read | List app workflows |
| `bitrise_get_bitrise_yml` | read | Get the bitrise.yml of an app |
| `bitrise_list_builds` | read | List builds of an app |
| `bitrise_list_all_builds` | read | List builds across apps |
| `bitrise_get_build` | read | Get a build |
| `bitrise_get_build_log_summary` | read | Get build step summary |
| `bitrise_get_build_log` | read | Get a build log |
| `bitrise_get_build_test_results` | read | Get build test results |
| `bitrise_list_build_artifacts` | read | List build artifacts |
| `bitrise_list_pipelines` | read | List pipelines of an app |
| `bitrise_trigger_build` | **write** | Trigger a build |
| `bitrise_abort_build` | **write** | Abort a build |
| `bitrise_usage_status` | meta | Usage status (free-tier meter) |
| `bitrise_request_feature` | meta | Request a missing feature |
| `bitrise_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `bitrise_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/bitrise/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `bitrise_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `bitrise_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `bitrise_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
