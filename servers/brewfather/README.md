# Brewfather MCP by usefulapi

Use your [Brewfather](https://brewfather.app) account from Claude, Cursor, or any MCP client. Read your batches, readings, recipes and ingredient inventory. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://brewfather.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://brewfather.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http brewfather https://brewfather.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=brewfather&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbrewfather.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "brewfather": {
      "url": "https://brewfather.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Brewfather credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/brewfather/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Brewfather User ID** and an **API key** (Settings → API keys, with read scopes only). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `brewfather_list_batches` | read | List batches |
| `brewfather_get_batch` | read | Get a batch |
| `brewfather_get_batch_readings` | read | List batch readings |
| `brewfather_get_batch_last_reading` | read | Get the latest batch reading |
| `brewfather_get_batch_brew_tracker` | read | Get the brew tracker |
| `brewfather_list_recipes` | read | List recipes |
| `brewfather_get_recipe` | read | Get a recipe |
| `brewfather_list_fermentables` | read | List fermentables in inventory |
| `brewfather_get_fermentable` | read | Get a fermentable inventory item |
| `brewfather_list_hops` | read | List hops in inventory |
| `brewfather_get_hop` | read | Get a hop inventory item |
| `brewfather_list_miscs` | read | List miscellaneous ingredients in inventory |
| `brewfather_get_misc` | read | Get a misc inventory item |
| `brewfather_list_yeasts` | read | List yeasts in inventory |
| `brewfather_get_yeast` | read | Get a yeast inventory item |
| `brewfather_usage_status` | meta | Usage status (free-tier meter) |
| `brewfather_request_feature` | meta | Request a missing feature |
| `brewfather_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `brewfather_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/brewfather/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `brewfather_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `brewfather_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `brewfather_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
