---
title: Summarize keyCRM orders by sales channel in Claude
description: Ask Claude, ChatGPT or Cursor to count last week's keyCRM orders by sales channel and status, and to list unpaid and partly paid orders with buyer and manager.
date: 2026-12-19
products: keycrm
---
You can ask Claude, ChatGPT or Cursor for a weekly summary of your keyCRM orders. The AI reads the orders that were created in keyCRM during the week, counts them by sales channel and by status, and lists the orders that are not paid or only partly paid, with the buyer and the manager where available. Add `https://keycrm.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Summarize my keyCRM orders from last week by sales channel and status. List unpaid and partly paid orders with buyer and manager.

Tell the AI your time zone if the week should start and end at your local midnight. You can also name another period, one sales channel or one status, or ask for the orders without a tracking code. After you approve a list, you can ask the AI to add one of your existing order tags to those orders.

## What does the AI do, step by step?

1. It reads the names and ids of your sales channels with `keycrm_list_order_sources` and of your order statuses with `keycrm_list_order_statuses`, page by page. The status list has the active statuses only. If an order has a status id that is not in that list, the AI shows the id.
2. It lists the orders with `keycrm_list_orders` and a range of creation dates. The creation date is the date when the order was created in keyCRM. An order that came from a sales channel later than it was placed there falls in the week of its import. keyCRM keeps dates in UTC, so the AI converts the start and the end of your week to UTC. It asks keyCRM to include the status, the buyer and the manager of each order in the same reply, and it reads up to 50 orders per page.
3. It goes to the next page until the reply shows that there is no next page. If the server shortens a page, the AI starts again at page 1 with a smaller page size and counts again from that new pass, because the page numbers change with the page size.
4. It counts the orders by sales channel and by status. Orders can have different currencies, so if you also ask for amounts, the AI gives a separate total for each currency.
5. From the same orders, it lists the ones with the payment status not_paid or part_paid: the order id, the status, and the buyer and the manager when the order has them. In keyCRM an order can have no manager, and the AI marks such an order as unassigned. To show a manager's full details, it can use `keycrm_list_users`. To see the products and payments of one order, it uses `keycrm_get_order` and asks keyCRM to include them.

keyCRM limits the number of API requests per minute for each API key. A week with many orders needs many pages, so the AI can reach this limit. If keyCRM refuses a call with HTTP 429, the tool reply says how long to wait. Wait that long, then ask the AI to continue with the same page.

Each keyCRM tool call that succeeds counts once toward your UsefulAPI plan. Each page of orders is one call. The server tries to refund a failed call.

## Can it change my keyCRM orders?

The prompt above only reads your orders. The server has two tools that change keyCRM data: `keycrm_add_order_tag` adds an existing tag to an order, and `keycrm_remove_order_tag` removes a tag from an order. The tag itself stays in keyCRM. The AI finds the tag ids with `keycrm_list_order_tags`. No tool creates a tag, changes an order status, or deletes an order. A write tool acts when it is called, so ask the AI to show you the list of orders before it adds a tag. If you choose **Read only** when you connect, the server hides the two tag tools on that connection and refuses calls to them. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `keycrm_usage_status` shows your usage and plan. `keycrm_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `keycrm_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `keycrm_request_feature` sends us a feature request. These tools do not change keyCRM data.

## What do I need?

A keyCRM account and its API key. In keyCRM, go to **Settings → General**. In the **API key** line, copy the key, or click **Generate API key** if there is no key yet. When you connect, you paste the key and choose **Full access** or **Read only**. For the summary, **Read only** is enough.

See the [keyCRM setup steps](/keycrm/) for Claude, ChatGPT, Cursor and other MCP clients.
