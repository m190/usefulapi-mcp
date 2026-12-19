# Cognito Forms MCP by usefulapi

Use your [Cognito Forms](https://www.cognitoforms.com) account from Claude, Cursor, or any MCP client. It lists forms and entries, reads uploaded files, and creates, updates or deletes entries. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://cognito-forms.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://cognito-forms.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http cognito-forms https://cognito-forms.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=cognito-forms&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcognito-forms.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "cognito-forms": {
      "url": "https://cognito-forms.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Cognito Forms credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/cognito-forms/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Cognito Forms API key** (Integrations → + New API Key in your organization, with Form and Entry scope). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `cognitoforms_list_forms` | read | List forms |
| `cognitoforms_get_form_schema` | read | Get a form schema |
| `cognitoforms_list_entries` | read | List entries in a view |
| `cognitoforms_get_entry` | read | Get an entry |
| `cognitoforms_get_entry_file` | read | Get an entry file |
| `cognitoforms_get_entry_document` | read | Get a generated document |
| `cognitoforms_create_entry` | **write** | Create an entry |
| `cognitoforms_update_entry` | **write** | Update an entry |
| `cognitoforms_delete_entry` | **write** | Delete an entry |
| `cognitoforms_set_public_link_availability` | **write** | Set public link availability |
| `cognitoforms_usage_status` | meta | Usage status (free-tier meter) |
| `cognitoforms_request_feature` | meta | Request a missing feature |
| `cognitoforms_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `cognitoforms_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/cognito-forms/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `cognitoforms_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `cognitoforms_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `cognitoforms_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
