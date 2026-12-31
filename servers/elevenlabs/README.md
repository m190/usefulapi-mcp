# ElevenLabs MCP by usefulapi

Use your [ElevenLabs](https://elevenlabs.io) account from Claude, Cursor, or any MCP client. Read voices, models, plan usage and speech history, and delete a speech history item. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://elevenlabs.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://elevenlabs.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http elevenlabs https://elevenlabs.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=elevenlabs&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Felevenlabs.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "elevenlabs": {
      "url": "https://elevenlabs.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your ElevenLabs credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/elevenlabs/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **ElevenLabs API key** (xi-api-key, from Profile). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `elevenlabs_get_user_info` | read | Get account info |
| `elevenlabs_get_subscription` | read | Get subscription and usage |
| `elevenlabs_list_models` | read | List models |
| `elevenlabs_list_voices` | read | List voices |
| `elevenlabs_get_voice` | read | Get a voice |
| `elevenlabs_get_voice_settings` | read | Get voice settings |
| `elevenlabs_search_shared_voices` | read | Search the shared voice library |
| `elevenlabs_list_speech_history` | read | List speech history |
| `elevenlabs_get_speech_history_item` | read | Get a speech history item |
| `elevenlabs_text_to_speech` | **write** | Generate speech from text |
| `elevenlabs_get_speech_generation` | read | Get a speech generation |
| `elevenlabs_list_speech_generations` | read | List speech generations |
| `elevenlabs_delete_speech_history_item` | **write** | Delete a speech history item |
| `elevenlabs_list_agents` | read | List agents |
| `elevenlabs_get_agent` | read | Get an agent |
| `elevenlabs_update_agent` | **write** | Update an agent |
| `elevenlabs_list_agent_conversations` | read | List agent conversations |
| `elevenlabs_get_agent_conversation` | read | Get an agent conversation with transcript |
| `elevenlabs_list_knowledge_base_documents` | read | List knowledge base documents |
| `elevenlabs_add_knowledge_base_text` | **write** | Add a text knowledge base document |
| `elevenlabs_add_knowledge_base_url` | **write** | Add a web page knowledge base document |
| `elevenlabs_list_pronunciation_dictionaries` | read | List pronunciation dictionaries |
| `elevenlabs_get_pronunciation_dictionary` | read | Get a pronunciation dictionary |
| `elevenlabs_create_pronunciation_dictionary` | **write** | Create a pronunciation dictionary |
| `elevenlabs_list_phone_numbers` | read | List phone numbers |
| `elevenlabs_get_usage_over_time` | read | Get usage over time |
| `elevenlabs_list_studio_projects` | read | List Studio projects |
| `elevenlabs_get_studio_project` | read | Get a Studio project |
| `elevenlabs_start_outbound_call` | **write** | Start an outbound phone call |
| `elevenlabs_usage_status` | meta | Usage status (free-tier meter) |
| `elevenlabs_request_feature` | meta | Request a missing feature |
| `elevenlabs_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `elevenlabs_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/elevenlabs/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `elevenlabs_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `elevenlabs_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `elevenlabs_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
