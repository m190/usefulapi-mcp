# Health Gorilla MCP by usefulapi

Query Health Gorilla FHIR patients, conditions, medications and lab results. Hosted, no local install.

**Live endpoint:** `https://health-gorilla.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://health-gorilla.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http health-gorilla https://health-gorilla.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=health-gorilla&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhealth-gorilla.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "health-gorilla": {
      "url": "https://health-gorilla.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Health Gorilla credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/health-gorilla/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your **Health Gorilla credentials**. They are validated, stored
per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `healthgorilla_find_patients` | read | Find patients |
| `healthgorilla_get_patient` | read | Get patient |
| `healthgorilla_get_patient_everything` | read | Get patient $everything |
| `healthgorilla_list_conditions` | read | List conditions |
| `healthgorilla_list_medications` | read | List medications |
| `healthgorilla_list_allergies` | read | List allergies |
| `healthgorilla_list_immunizations` | read | List immunizations |
| `healthgorilla_list_observations` | read | List observations |
| `healthgorilla_list_diagnostic_reports` | read | List diagnostic reports |
| `healthgorilla_list_documents` | read | List documents |
| `healthgorilla_get_coverage` | read | Get coverage |
| `healthgorilla_get_binary` | read | Get binary (document content) |
| `healthgorilla_poll_query_status` | read | Poll query status |
| `healthgorilla_fhir_search` | read | Generic FHIR search |
| `healthgorilla_create_patient` | **write** | Create patient |
| `healthgorilla_start_patient360_query` | **write** | Start Patient360 query |
| `health_gorilla_usage_status` | meta | Usage status (free-tier meter) |
| `health_gorilla_request_feature` | meta | Request a missing feature |
| `health_gorilla_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `health_gorilla_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/health-gorilla/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `health_gorilla_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `health_gorilla_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `health_gorilla_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT
