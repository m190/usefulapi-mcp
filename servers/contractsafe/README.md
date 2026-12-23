# ContractSafe MCP by usefulapi

Use your [ContractSafe](https://www.contractsafe.com) account from Claude, Cursor, or any MCP client. Search and read contracts, their files, custom fields and folders, and make single-record changes to contracts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://contractsafe.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://contractsafe.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http contractsafe https://contractsafe.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=contractsafe&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcontractsafe.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "contractsafe": {
      "url": "https://contractsafe.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your ContractSafe credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/contractsafe/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **ContractSafe API key** and **API secret**, from ContractSafe Settings (API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `contractsafe_list_custom_fields` | read | List custom fields |
| `contractsafe_list_contracts` | read | List contracts |
| `contractsafe_get_contract` | read | Get contract |
| `contractsafe_search_contracts` | read | Search contracts |
| `contractsafe_get_contract_file` | read | Get contract file |
| `contractsafe_list_attachments` | read | List attachments |
| `contractsafe_list_linked_documents` | read | List linked documents |
| `contractsafe_list_folders` | read | List folders |
| `contractsafe_update_contract` | **write** | Update contract |
| `contractsafe_create_contract` | **write** | Create contract |
| `contractsafe_upload_attachment` | **write** | Upload attachment |
| `contractsafe_link_documents` | **write** | Link documents |
| `contractsafe_delete_contract` | **write** | Delete contract |
| `contractsafe_delete_attachment` | **write** | Delete attachment |
| `contractsafe_usage_status` | meta | Usage status (free-tier meter) |
| `contractsafe_request_feature` | meta | Request a missing feature |
| `contractsafe_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `contractsafe_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/contractsafe/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `contractsafe_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `contractsafe_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `contractsafe_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
