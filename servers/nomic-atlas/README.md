# Nomic Atlas MCP by usefulapi

Semantic nearest-neighbour search over your datasets, plus indices and projections. Hosted, no local install.

**Live endpoint:** `https://nomic-atlas.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://nomic-atlas.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http nomic-atlas https://nomic-atlas.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=nomic-atlas&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fnomic-atlas.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "nomic-atlas": {
      "url": "https://nomic-atlas.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Nomic Atlas credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/nomic-atlas/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your **Nomic Atlas credentials**. They are validated,
stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `nomic_get_user` | read | Get the current user |
| `nomic_get_organization` | read | Get an organisation |
| `nomic_get_dataset` | read | Get a dataset by id |
| `nomic_get_dataset_by_slug` | read | Get a dataset by name |
| `nomic_nearest_neighbors_by_id` | read | Find similar records |
| `nomic_get_index_job` | read | Get an index job |
| `nomic_get_projection_schema` | read | Get a projection's schema |
| `nomic_list_tags` | read | List a projection's tags |
| `nomic_get_tag_status` | read | Get a tag's status |
| `nomic_atlas_usage_status` | meta | Usage status (free-tier meter) |
| `nomic_atlas_request_feature` | meta | Request a missing feature |
| `nomic_atlas_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `nomic_atlas_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/nomic-atlas/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `nomic_atlas_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `nomic_atlas_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `nomic_atlas_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT
