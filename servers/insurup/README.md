# InsurUp MCP by usefulapi

Use your [InsurUp](https://www.insurup.com) account from Claude, Cursor, or any MCP client. Read customers, offers, policies and policy PDFs, run MERNIS and TRAMER lookups, and create customers, vehicles, offers and external policy records. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://insurup.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://insurup.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http insurup https://insurup.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=insurup&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Finsurup.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "insurup": {
      "url": "https://insurup.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your InsurUp credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/insurup/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Client ID** and **Client Secret** of an InsurUp service account, created in the InsurUp Agent Panel under Users → Create service account. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `insurup_whoami` | read | Show the connected service account |
| `insurup_get_customer` | read | Get a customer |
| `insurup_find_customer` | read | Find a customer by identity number |
| `insurup_list_customers` | read | List customers |
| `insurup_list_proposals` | read | List proposals |
| `insurup_get_proposal` | read | Get a proposal |
| `insurup_get_proposal_product_coverage` | read | Get the coverage of a proposal product |
| `insurup_get_proposal_product_premiums` | read | Get the premium of one installment |
| `insurup_list_policies` | read | List policies |
| `insurup_get_policy` | read | Get a policy |
| `insurup_get_policy_document` | read | Get the policy PDF |
| `insurup_mernis_lookup` | read | Look up a person or company (MERNIS) |
| `insurup_tramer_lookup` | read | Look up a vehicle by plate (TRAMER) |
| `insurup_create_customer` | **write** | Create a customer |
| `insurup_add_customer_vehicle` | **write** | Add a vehicle to a customer |
| `insurup_create_proposal` | **write** | Create a proposal (offer) |
| `insurup_record_external_policy` | **write** | Record an external policy |
| `insurup_upload_policy_document` | **write** | Upload the PDF of an external policy |
| `insurup_usage_status` | meta | Usage status (free-tier meter) |
| `insurup_request_feature` | meta | Request a missing feature |
| `insurup_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `insurup_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/insurup/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `insurup_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `insurup_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `insurup_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
