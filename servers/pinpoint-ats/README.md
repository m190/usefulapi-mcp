# Pinpoint MCP by usefulapi

Use your [Pinpoint](https://www.pinpointhq.com) account from Claude, Cursor, or any MCP client. Read jobs, candidates, applications and interviews, and add comments to applications. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://pinpoint-ats.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://pinpoint-ats.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http pinpoint-ats https://pinpoint-ats.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=pinpoint-ats&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpinpoint-ats.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "pinpoint-ats": {
      "url": "https://pinpoint-ats.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Pinpoint credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/pinpoint-ats/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Pinpoint subdomain** (the `acme` part of `acme.pinpointhq.com`) and a **Pinpoint API key** (in Pinpoint, turn on the API toggle and create the key under Settings → API & Webhooks → API Keys). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `pinpoint_list_jobs` | read | List jobs |
| `pinpoint_get_job` | read | Get job |
| `pinpoint_list_candidates` | read | List candidates |
| `pinpoint_get_candidate` | read | Get candidate |
| `pinpoint_list_applications` | read | List applications |
| `pinpoint_get_application` | read | Get application |
| `pinpoint_list_interviews` | read | List interviews |
| `pinpoint_get_interview` | read | Get interview |
| `pinpoint_list_comments` | read | List comments |
| `pinpoint_create_comment` | **write** | Add comment to application |
| `pinpoint_usage_status` | meta | Usage status (free-tier meter) |
| `pinpoint_request_feature` | meta | Request a missing feature |
| `pinpoint_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `pinpoint_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/pinpoint-ats/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `pinpoint_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `pinpoint_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `pinpoint_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
