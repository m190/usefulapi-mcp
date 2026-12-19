# ScrapingBee MCP by usefulapi

Use your [ScrapingBee](https://www.scrapingbee.com) account from Claude, Cursor, or any MCP client. Fetch and extract web pages, run Google and Amazon searches, and read Walmart and YouTube data. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://scrapingbee.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://scrapingbee.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http scrapingbee https://scrapingbee.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=scrapingbee&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fscrapingbee.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "scrapingbee": {
      "url": "https://scrapingbee.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your ScrapingBee credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/scrapingbee/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **ScrapingBee API key** (ScrapingBee dashboard, under API key). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `scrapingbee_fetch_page` | read | Fetch a web page |
| `scrapingbee_extract_page_data` | read | Extract fields from a web page |
| `scrapingbee_fast_search` | read | Fast web search |
| `scrapingbee_google_search` | read | Google search results |
| `scrapingbee_amazon_search` | read | Search Amazon |
| `scrapingbee_amazon_product` | read | Amazon product details |
| `scrapingbee_amazon_pricing` | read | Amazon price and sellers |
| `scrapingbee_walmart_search` | read | Search Walmart |
| `scrapingbee_walmart_product` | read | Walmart product details |
| `scrapingbee_youtube_search` | read | Search YouTube |
| `scrapingbee_youtube_video_metadata` | read | YouTube video details |
| `scrapingbee_youtube_video_subtitles` | read | YouTube video subtitles |
| `scrapingbee_vendor_credits` | read | ScrapingBee credits and concurrency |
| `scrapingbee_usage_status` | meta | Usage status (free-tier meter) |
| `scrapingbee_request_feature` | meta | Request a missing feature |
| `scrapingbee_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `scrapingbee_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/scrapingbee/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `scrapingbee_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `scrapingbee_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `scrapingbee_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
