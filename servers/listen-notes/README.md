# Listen Notes MCP by usefulapi

Use your [Listen Notes](https://www.listennotes.com) account from Claude, Cursor, or any MCP client. Search podcasts and episodes, read shows and transcripts, and manage playlists. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://listen-notes.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://listen-notes.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http listen-notes https://listen-notes.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=listen-notes&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Flisten-notes.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "listen-notes": {
      "url": "https://listen-notes.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Listen Notes credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/listen-notes/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **Listen Notes API key** (Listen Notes API dashboard). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `listennotes_search` | read | Search podcasts and episodes |
| `listennotes_typeahead` | read | Typeahead suggestions |
| `listennotes_search_episode_titles` | read | Search episode titles |
| `listennotes_trending_searches` | read | Trending searches |
| `listennotes_related_searches` | read | Related searches |
| `listennotes_spellcheck` | read | Spell check a search |
| `listennotes_get_podcast` | read | Get a podcast |
| `listennotes_podcasts_by_domain` | read | Podcasts by publisher domain |
| `listennotes_get_podcast_audience` | read | Podcast audience |
| `listennotes_get_podcast_recommendations` | read | Similar podcasts |
| `listennotes_best_podcasts` | read | Best podcasts by genre |
| `listennotes_just_listen` | read | Random episode |
| `listennotes_get_episode` | read | Get an episode |
| `listennotes_get_episode_recommendations` | read | Similar episodes |
| `listennotes_list_curated_podcasts` | read | List curated podcast lists |
| `listennotes_get_curated_podcast` | read | Get a curated podcast list |
| `listennotes_get_genres` | read | List genres |
| `listennotes_get_regions` | read | List regions |
| `listennotes_get_languages` | read | List languages |
| `listennotes_estimate_transcript` | read | Estimate a transcript cost |
| `listennotes_get_transcript` | read | Get a transcript |
| `listennotes_list_transcripts` | read | List completed transcripts |
| `listennotes_list_playlists` | read | List playlists |
| `listennotes_get_playlist` | read | Get a playlist |
| `listennotes_create_playlist` | **write** | Create a playlist |
| `listennotes_add_playlist_item` | **write** | Add an item to a playlist |
| `listennotes_usage_status` | meta | Usage status (free-tier meter) |
| `listennotes_request_feature` | meta | Request a missing feature |
| `listennotes_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `listennotes_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/listen-notes/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `listennotes_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `listennotes_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `listennotes_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
