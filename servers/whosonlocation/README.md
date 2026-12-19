# WhosOnLocation MCP by usefulapi

Use your [WhosOnLocation](https://www.whosonlocation.com) account from Claude, Cursor, or any MCP client. Read who is on site, visitor and contractor sign-ins, zones, notifications and certifications, and pre-register or cancel an expected visit. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://whosonlocation.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://whosonlocation.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http whosonlocation https://whosonlocation.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=whosonlocation&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fwhosonlocation.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "whosonlocation": {
      "url": "https://whosonlocation.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your WhosOnLocation credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/whosonlocation/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **WhosOnLocation API key** (Tools → Account → API in OnLocation). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `whosonlocation_list_locations` | read | List locations |
| `whosonlocation_get_location` | read | Get location |
| `whosonlocation_list_departments` | read | List departments |
| `whosonlocation_list_zones` | read | List zones |
| `whosonlocation_list_employees` | read | List employees |
| `whosonlocation_get_employee` | read | Get employee |
| `whosonlocation_list_employee_role_types` | read | List employee role types |
| `whosonlocation_list_employee_movements` | read | List employee sign-ins and sign-outs |
| `whosonlocation_list_visitor_events` | read | List visitor sign-ins |
| `whosonlocation_get_visitor_event` | read | Get visitor event |
| `whosonlocation_list_preregistered_visitors` | read | List pre-registered visitors |
| `whosonlocation_get_preregistered_visitor` | read | Get pre-registration |
| `whosonlocation_list_saved_visitors` | read | List saved visitors |
| `whosonlocation_list_visitor_groups` | read | List visitor groups |
| `whosonlocation_list_contractors` | read | List contractors |
| `whosonlocation_get_contractor` | read | Get contractor |
| `whosonlocation_list_contractor_movements` | read | List contractor sign-ins and sign-outs |
| `whosonlocation_list_contractor_organizations` | read | List contractor organizations |
| `whosonlocation_list_notifications` | read | List notifications |
| `whosonlocation_list_certifications` | read | List certifications |
| `whosonlocation_create_preregistered_visitor` | **write** | Pre-register visitors |
| `whosonlocation_delete_preregistered_visitor` | **write** | Delete pre-registration |
| `whosonlocation_usage_status` | meta | Usage status (free-tier meter) |
| `whosonlocation_request_feature` | meta | Request a missing feature |
| `whosonlocation_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `whosonlocation_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/whosonlocation/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `whosonlocation_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `whosonlocation_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `whosonlocation_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
