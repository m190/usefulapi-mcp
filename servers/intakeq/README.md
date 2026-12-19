# IntakeQ MCP by usefulapi

Use [IntakeQ](https://intakeq.com) from Claude, Cursor, or any MCP client — search clients, review intake forms and treatment notes, check invoices, and book or reschedule appointments.
Hosted, no local install: connect with your own IntakeQ credentials.

**Live endpoint:** `https://intakeq.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/intakeq

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://intakeq.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http intakeq https://intakeq.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=intakeq&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fintakeq.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "intakeq": {
      "url": "https://intakeq.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your IntakeQ credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/intakeq/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **IntakeQ API key** (More > Settings > Integrations > Developer API; main account owner only, paid plan), no other setup.
They're validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `intakeq_list_clients` | read | Search clients |
| `intakeq_get_client_diagnoses` | read | Get a client's diagnoses |
| `intakeq_list_appointments` | read | List appointments |
| `intakeq_get_appointment` | read | Get one appointment |
| `intakeq_get_booking_settings` | read | Get booking settings |
| `intakeq_list_intakes` | read | List intake forms |
| `intakeq_get_intake` | read | Get a full intake form |
| `intakeq_list_questionnaires` | read | List questionnaire templates |
| `intakeq_list_practitioners` | read | List practitioners |
| `intakeq_list_notes` | read | List treatment notes |
| `intakeq_get_note` | read | Get a full treatment note |
| `intakeq_list_invoices` | read | List invoices |
| `intakeq_get_invoice` | read | Get one invoice |
| `intakeq_save_client` | **write** | Create or update a client |
| `intakeq_add_client_tag` | **write** | Tag a client |
| `intakeq_create_appointment` | **write** | Create an appointment |
| `intakeq_update_appointment` | **write** | Update or reschedule an appointment |
| `intakeq_cancel_appointment` | **write** | Cancel an appointment |
| `intakeq_send_questionnaire` | **write** | Send an intake questionnaire |
| `intakeq_usage_status` | meta | Usage status (free-tier meter) |
| `intakeq_request_feature` | meta | Request a missing feature |
| `intakeq_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `intakeq_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/intakeq/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `intakeq_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `intakeq_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `intakeq_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by IntakeQ.
