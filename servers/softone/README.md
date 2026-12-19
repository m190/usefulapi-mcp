# SoftOne MCP by usefulapi

Use your [SoftOne](https://www.soft1.eu) account from Claude, Cursor, or any MCP client. Read business objects, tables and records from the SoftOne Web Services API. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://softone.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://softone.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http softone https://softone.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=softone&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsoftone.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "softone": {
      "url": "https://softone.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your SoftOne credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/softone/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **installation host label** (the name before .oncloud.gr), the **Web Service AppID**, the **Web Account username** and **password**, and, if the password has leading or trailing spaces, their **space counts**. If the account has several company or branch selections, you pick one on the login page. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `softone_list_objects` | read | List SoftOne business objects |
| `softone_get_object_tables` | read | List object tables |
| `softone_get_table_fields` | read | List table fields |
| `softone_list_records` | read | Search SoftOne records |
| `softone_get_record` | read | Get a SoftOne record |
| `softone_usage_status` | meta | Usage status (free-tier meter) |
| `softone_request_feature` | meta | Request a missing feature |
| `softone_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `softone_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/softone/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `softone_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `softone_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `softone_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
