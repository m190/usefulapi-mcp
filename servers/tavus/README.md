# Tavus MCP by usefulapi

Use your [Tavus](https://www.tavus.io) account from Claude, Cursor, or any MCP client. Read replicas, voices, personas and videos, and generate videos, lipsyncs and conversations. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://tavus.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://tavus.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http tavus https://tavus.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=tavus&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftavus.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "tavus": {
      "url": "https://tavus.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Tavus credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/tavus/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Tavus API key** (PAL Maker → API Key → Create New Key). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `tavus_list_videos` | read | List videos |
| `tavus_get_video` | read | Get a video |
| `tavus_list_faces` | read | List faces (replicas) |
| `tavus_get_face` | read | Get a face (replica) |
| `tavus_list_voices` | read | List voices |
| `tavus_get_voice` | read | Get a voice |
| `tavus_list_personas` | read | List personas |
| `tavus_get_persona` | read | Get a persona |
| `tavus_list_conversations` | read | List conversations |
| `tavus_get_conversation` | read | Get a conversation |
| `tavus_list_lipsyncs` | read | List lipsync videos |
| `tavus_get_lipsync` | read | Get a lipsync video |
| `tavus_list_transcriptions` | read | List transcriptions |
| `tavus_get_transcription` | read | Get a transcription |
| `tavus_generate_video` | **write** | Generate a video |
| `tavus_rename_video` | **write** | Rename a video |
| `tavus_delete_video` | **write** | Delete a video |
| `tavus_create_conversation` | **write** | Create a conversation |
| `tavus_end_conversation` | **write** | End a conversation |
| `tavus_create_lipsync` | **write** | Create a lipsync video |
| `tavus_usage_status` | meta | Usage status (free-tier meter) |
| `tavus_request_feature` | meta | Request a missing feature |
| `tavus_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `tavus_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/tavus/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `tavus_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `tavus_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `tavus_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
