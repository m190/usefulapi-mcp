# Atendize MCP by usefulapi

Use your [Atendize](https://atendize.com) account from Claude, Cursor, or any MCP client. Read WhatsApp conversations, contacts, appointments and deals; create or update contacts and deals; and add tags. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://atendize.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://atendize.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http atendize https://atendize.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=atendize&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fatendize.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "atendize": {
      "url": "https://atendize.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Atendize credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/atendize/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Atendize panel address** (the https address where you open your panel) and an **Atendize API key** (in the panel, open **Integrações** and generate a key; it is shown only once). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `atendize_list_contacts` | read | List contacts |
| `atendize_get_contact` | read | Get a contact |
| `atendize_list_conversations` | read | List conversations |
| `atendize_get_conversation` | read | Get a conversation |
| `atendize_list_appointments` | read | List appointments |
| `atendize_list_sent_messages` | read | List sent messages |
| `atendize_list_users` | read | List team members |
| `atendize_list_lines` | read | List WhatsApp lines |
| `atendize_list_templates` | read | List message templates |
| `atendize_list_tags` | read | List tags |
| `atendize_list_funnels` | read | List funnels and stages |
| `atendize_list_deals` | read | List deals |
| `atendize_get_deal` | read | Get a deal |
| `atendize_create_contact` | **write** | Create or update a contact |
| `atendize_update_contact` | **write** | Update a contact |
| `atendize_add_contact_tag` | **write** | Add a tag to a contact |
| `atendize_add_conversation_tag` | **write** | Add a tag to a conversation |
| `atendize_assign_conversation` | **write** | Assign a conversation |
| `atendize_create_appointment` | **write** | Create an appointment |
| `atendize_create_deal` | **write** | Create a deal |
| `atendize_update_deal` | **write** | Move or update a deal |
| `atendize_usage_status` | meta | Usage status (free-tier meter) |
| `atendize_request_feature` | meta | Request a missing feature |
| `atendize_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `atendize_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/atendize/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `atendize_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `atendize_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `atendize_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
