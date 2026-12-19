# Focus NFe MCP by usefulapi

Use your [Focus NFe](https://focusnfe.com.br) account from Claude, Cursor, or any MCP client. Read the status of NFe, NFC-e and NFS-e documents, received NFe and CNPJ registrations. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://focus-nfe.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://focus-nfe.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http focus-nfe https://focus-nfe.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=focus-nfe&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffocus-nfe.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "focus-nfe": {
      "url": "https://focus-nfe.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Focus NFe credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/focus-nfe/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Focus NFe company token** (from the Focus NFe panel) and the **Environment** (Production or Homologation). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `focusnfe_get_nfe` | read | Get an NFe status |
| `focusnfe_get_nfce` | read | Get an NFC-e status |
| `focusnfe_get_nfse` | read | Get a municipal NFS-e status |
| `focusnfe_get_nfse_nacional` | read | Get a national NFS-e status |
| `focusnfe_list_received_nfe` | read | List NFe received by a company |
| `focusnfe_get_received_nfe` | read | Get a received NFe by access key |
| `focusnfe_get_cnpj` | read | Look up a CNPJ |
| `focusnfe_usage_status` | meta | Usage status (free-tier meter) |
| `focusnfe_request_feature` | meta | Request a missing feature |
| `focusnfe_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `focusnfe_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/focus-nfe/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `focusnfe_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `focusnfe_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `focusnfe_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
