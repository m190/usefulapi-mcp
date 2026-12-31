# Feegow MCP by usefulapi

Connect your Feegow Clinic account.

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://feegow.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http feegow https://feegow.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=feegow&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffeegow.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "feegow": {
      "url": "https://feegow.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Feegow credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/feegow/

<!-- connect:end (generated above, edit below) -->

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `feegow_list_units` | read | List units (branches) |
| `feegow_list_locations` | read | List locations (rooms) |
| `feegow_list_specialties` | read | List specialties |
| `feegow_list_professionals` | read | List professionals |
| `feegow_get_professional` | read | Get professional |
| `feegow_list_professional_insurances` | read | List insurances a professional accepts |
| `feegow_list_insurances` | read | List insurances (convênios) |
| `feegow_list_procedure_types` | read | List procedure types |
| `feegow_list_procedures` | read | List procedures |
| `feegow_list_appointment_statuses` | read | List appointment statuses |
| `feegow_list_appointment_reasons` | read | List cancel/reschedule reasons |
| `feegow_list_booking_channels` | read | List booking channels |
| `feegow_list_patient_sources` | read | List patient sources |
| `feegow_list_appointments` | read | List appointments |
| `feegow_get_available_schedule` | read | Find open appointment slots |
| `feegow_list_patients` | read | List patients |
| `feegow_get_patient` | read | Get patient |
| `feegow_list_patient_dependents` | read | List patient dependents |
| `feegow_list_proposals` | read | List proposals (quotes) |
| `feegow_list_invoices` | read | List invoices (receivables and payables) |
| `feegow_list_suppliers` | read | List suppliers |
| `feegow_list_financial_categories` | read | List financial categories |
| `feegow_list_cost_centers` | read | List cost centers |
| `feegow_list_current_accounts` | read | List current accounts |
| `feegow_list_medical_transfers` | read | List medical transfers (repasses) |
| `feegow_list_sales` | read | List sales |
| `feegow_list_private_price_tables` | read | List private price tables |
| `feegow_list_procedure_groups` | read | List procedure groups |
| `feegow_list_procedure_bundles` | read | List procedure bundles |
| `feegow_list_proposals_by_date` | read | List proposals by date |
| `feegow_get_proposal_url` | read | Get proposal link |
| `feegow_list_report_types` | read | List report types |
| `feegow_generate_report` | read | Generate report |
| `feegow_create_appointment` | **write** | Create appointment |
| `feegow_reschedule_appointment` | **write** | Reschedule appointment |
| `feegow_cancel_appointment` | **write** | Cancel appointment |
| `feegow_update_appointment_status` | **write** | Update appointment status |
| `feegow_create_patient` | **write** | Create patient |
| `feegow_update_patient` | **write** | Update patient |
| `feegow_create_proposal` | **write** | Create proposal |
| `feegow_usage_status` | meta | Usage status (free-tier meter) |
| `feegow_request_feature` | meta | Request a missing feature |
| `feegow_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `feegow_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per Feegow clinic) | 10,000 tool calls / month |
| **Pro+** (per Feegow clinic) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/feegow/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `feegow_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `feegow_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `feegow_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT. Unofficial integration; no Feegow endorsement is claimed.

## Data and write effects

Do not use this server with protected health information (PHI); usefulapi does not sign HIPAA BAAs. Requested patient, appointment, contact and financial records pass to your chosen AI client and LLM provider. Use only data you are authorized to process with that service. Scope a dedicated token for this integration.

Six writes create, reschedule or cancel appointments, update appointment status and its agenda note, and create or update patient registration. Clinic automation may notify patients by SMS, email or WhatsApp. An existing CPF cannot be replaced. No clinical-record writes, prescriptions, payments or refunds are exposed.

Requests are never automatically retried. Inspect uncertain writes before repeating them. Revoke the dedicated token to stop access. Mock request-contract, security and Worker checks pass; authenticated clinic/patient reads, appointments, notifications and business writes have not been tested.
