# ACS Courier MCP by usefulapi

Use your [ACS Courier](https://www.acscourier.net) account from Claude, Cursor, or any MCP client. Track shipments, find service areas and stations, calculate domestic Greece shipping prices, create shipment vouchers, and delete vouchers before they are added to a pickup list. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://acs-courier.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://acs-courier.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http acs-courier https://acs-courier.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=acs-courier&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Facs-courier.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "acs-courier": {
      "url": "https://acs-courier.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your ACS Courier credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/acs-courier/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **ACS API key**, **Company ID**, **Company password**, **User ID**, and **User password** issued by ACS through your serving ACS store or account representative. Provide the **ACS billing code** from ACS for price quotes and voucher creation. The server validates the API key; ACS checks company and user credentials on each operation. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `acscourier_get_tracking_summary` | read | Get shipment tracking summary |
| `acscourier_get_tracking_details` | read | Get shipment tracking history |
| `acscourier_get_voucher_by_reference` | read | Find ACS voucher by reference |
| `acscourier_find_area_by_zipcode` | read | Find ACS service area by postal code |
| `acscourier_find_station_by_zipcode` | read | Find serving ACS station by postal code |
| `acscourier_list_stations` | read | List ACS stations and pickup points |
| `acscourier_get_content_types` | read | List ACS Cyprus shipment content types |
| `acscourier_calculate_shipping_price` | read | Calculate ACS shipping price |
| `acscourier_get_cod_beneficiary_info` | read | Get ACS cash-on-delivery settlement details |
| `acscourier_create_voucher` | **write** | Create one ACS shipment voucher |
| `acscourier_delete_voucher` | **write** | Delete an ACS shipment voucher |
| `acscourier_usage_status` | meta | Usage status (free-tier meter) |
| `acscourier_request_feature` | meta | Request a missing feature |
| `acscourier_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `acscourier_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/acs-courier/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `acscourier_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `acscourier_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `acscourier_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
