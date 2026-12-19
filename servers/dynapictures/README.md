# DynaPictures MCP by usefulapi

Use your [DynaPictures](https://dynapictures.com) account from Claude, Cursor, or any MCP client. List templates and media, generate images from templates, and build image links. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://dynapictures.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://dynapictures.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http dynapictures https://dynapictures.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=dynapictures&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdynapictures.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "dynapictures": {
      "url": "https://dynapictures.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your DynaPictures credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/dynapictures/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **DynaPictures API key** (dynapictures.com/app/account). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `dynapictures_list_workspaces` | read | List workspaces |
| `dynapictures_list_templates` | read | List templates |
| `dynapictures_get_template` | read | Get a template |
| `dynapictures_search_generated_images` | read | Search generated images |
| `dynapictures_list_media_assets` | read | List media assets |
| `dynapictures_get_media_asset` | read | Get a media asset |
| `dynapictures_build_image_link` | read | Build an image link |
| `dynapictures_generate_image` | **write** | Generate an image |
| `dynapictures_upload_media_from_url` | **write** | Upload media from a URL |
| `dynapictures_usage_status` | meta | Usage status (free-tier meter) |
| `dynapictures_request_feature` | meta | Request a missing feature |
| `dynapictures_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `dynapictures_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/dynapictures/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `dynapictures_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `dynapictures_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `dynapictures_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
