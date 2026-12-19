# Resemble AI MCP by usefulapi

Use your [Resemble AI](https://www.resemble.ai) account from Claude, Cursor, or any MCP client. Read voices, projects, clips, transcripts and deepfake checks, create projects, and generate speech with your voices. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://resemble-ai.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://resemble-ai.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http resemble-ai https://resemble-ai.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=resemble-ai&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fresemble-ai.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "resemble-ai": {
      "url": "https://resemble-ai.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Resemble AI credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/resemble-ai/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Resemble AI API token** (Resemble AI → Account → API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `resemble_get_account` | read | Get account |
| `resemble_get_billing_usage` | read | Get billing usage |
| `resemble_list_voices` | read | List voices |
| `resemble_get_voice` | read | Get voice |
| `resemble_list_recordings` | read | List voice recordings |
| `resemble_list_voice_settings_presets` | read | List voice settings presets |
| `resemble_list_pronunciations` | read | List custom pronunciations |
| `resemble_list_term_substitutions` | read | List term substitutions |
| `resemble_list_projects` | read | List projects |
| `resemble_get_project` | read | Get project |
| `resemble_create_project` | **write** | Create project |
| `resemble_list_clips` | read | List clips |
| `resemble_get_clip` | read | Get clip |
| `resemble_create_speech` | **write** | Create speech |
| `resemble_list_transcripts` | read | List transcripts |
| `resemble_get_transcript` | read | Get transcript |
| `resemble_list_detections` | read | List deepfake detections |
| `resemble_get_detection` | read | Get deepfake detection |
| `resemble_usage_status` | meta | Usage status (free-tier meter) |
| `resemble_request_feature` | meta | Request a missing feature |
| `resemble_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `resemble_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/resemble-ai/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `resemble_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `resemble_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `resemble_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
