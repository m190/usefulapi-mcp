# Trello MCP by usefulapi

Use your [Trello](https://trello.com) account from Claude, Cursor, or any MCP client. Read boards, lists, cards, members and notifications, and create and update cards and lists. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://trello.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://trello.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http trello https://trello.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=trello&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftrello.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "trello": {
      "url": "https://trello.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your Trello account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/trello/

<!-- connect:end (generated above, edit below) -->

On first connect you sign in to Trello and approve access. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `trello_get_member` | read | Get a member |
| `trello_list_boards` | read | List boards |
| `trello_list_organizations` | read | List workspaces |
| `trello_list_notifications` | read | List notifications |
| `trello_get_board` | read | Get a board |
| `trello_list_board_lists` | read | List lists on a board |
| `trello_list_board_cards` | read | List cards on a board |
| `trello_list_board_members` | read | List board members |
| `trello_list_board_labels` | read | List board labels |
| `trello_get_list` | read | Get a list |
| `trello_list_list_cards` | read | List cards in a list |
| `trello_get_card` | read | Get a card |
| `trello_list_card_checklists` | read | List card checklists |
| `trello_list_card_actions` | read | List card activity |
| `trello_search` | read | Search Trello |
| `trello_create_card` | **write** | Create a card |
| `trello_update_card` | **write** | Update a card |
| `trello_add_card_comment` | **write** | Comment on a card |
| `trello_create_list` | **write** | Create a list |
| `trello_update_list` | **write** | Update a list |
| `trello_create_checklist` | **write** | Create a checklist |
| `trello_add_checklist_item` | **write** | Add a checklist item |
| `trello_set_checklist_item_state` | **write** | Set a checklist item state |
| `trello_create_board` | **write** | Create a board |
| `trello_create_label` | **write** | Create a label |
| `trello_add_card_label` | **write** | Add a label to a card |
| `trello_list_board_custom_fields` | read | List board custom fields |
| `trello_get_card_custom_fields` | read | Get card custom field values |
| `trello_set_card_custom_field` | **write** | Set a card custom field |
| `trello_list_card_attachments` | read | List card attachments |
| `trello_add_card_url_attachment` | **write** | Attach a URL to a card |
| `trello_copy_card` | **write** | Copy a card |
| `trello_usage_status` | meta | Usage status (free-tier meter) |
| `trello_request_feature` | meta | Request a missing feature |
| `trello_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `trello_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/trello/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `trello_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `trello_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `trello_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
