---
title: Find paid Bumpa orders that are not shipped yet in Claude
description: Ask Claude, ChatGPT or Cursor for the Bumpa orders that are paid but still marked as unfulfilled, oldest first, and see the sales of the same dates.
date: 2027-01-20
products: bumpa
---
You can ask Claude, ChatGPT or Cursor which orders in your Bumpa store are paid but still marked as unfulfilled. The AI reads the orders and lists them, oldest first, so you can check them before you pack. Add `https://bumpa.usefulapi.io/mcp` as an MCP server and sign in, then ask in plain words.

## Which prompt do I start with?

> List my paid Bumpa orders from the last 14 days that are not shipped yet. Show the oldest first, with the customer and the total.

This list leaves out orders that are older than 14 days. Ask without a date limit to find those too. You can also give exact dates, or search for one order number or one customer.

## What does the AI do, step by step?

1. It reads the orders with `bumpa_list_orders`. It filters by payment status, by shipping status and by the first and the last date. The shipping status to look for is UNFULFILLED. Orders with the status PARTIALLY_SHIPPED need a second search, so ask for them if you send orders in parts.
2. It reads page after page. One page has 100 orders at most. If the server shortens a long page, the reply says how to continue, and the AI must read the rest of that page before the next one. If orders change during the search, an order can appear twice or be missing. Ask the AI to tell you if the list is not complete.
3. It sorts the orders by date and shows the fields that you asked for. If Bumpa does not give a field, the AI must say so and not guess.
4. If you also want the sales of the same dates, it calls `bumpa_get_analytics` with the type sales. For Bumpa's product report of the same dates, it uses the type products. These reports have no filter for payment or shipping status, so their numbers cover more than the orders in your list. Without dates, Bumpa uses the current week from Sunday to Saturday.
5. For orders that Bumpa counts as abandoned, `bumpa_get_analytics_summary` gives summary numbers. It gives no list of these orders and has no date filter.

## What if my store has more than one location?

Bumpa uses the default location of the store when a call names no location. Give the AI the id of each location and ask for a separate result for each one. This server has no tool that lists the locations.

## Can the AI mark an order as shipped?

Yes, if you connect with full access, which is the default. `bumpa_update_order_shipping_status` replaces the shipping status of one order in Bumpa. It does not book a delivery. `bumpa_retry_shipping_booking` asks Bumpa to try the automated booking again. It works only for a paid order with automated shipping and no booking yet, and the booking can have a delivery cost. `bumpa_export_orders` asks Bumpa to make a CSV file, which Bumpa sends by email to the store owner. The file does not appear in the chat.

These three tools act when they are called and have no preview step. Your AI client can ask you to approve each tool call; this depends on the client and its settings. If you only want lists and reports, choose **Read only** when you connect. The server then hides the three tools on that connection and refuses calls to them. The API key itself keeps its permissions. No tool of this server creates an order, takes a payment or changes a product.

A Bumpa tool call that succeeds normally counts once toward your UsefulAPI plan. If a call fails, the server tries to give the call back to your plan. The UsefulAPI account tools are separate and stay available in Read only. `bumpa_usage_status` shows your usage and plan. `bumpa_upgrade` gives plan options or a payment link, and it can undo a planned cancellation. `bumpa_cancel_subscription` requires confirmation. It ends each of your paid UsefulAPI subscriptions for Bumpa at the end of its paid period. `bumpa_request_feature` sends us a feature request. These tools do not change your Bumpa store.

## Can the AI also check the stock?

Yes, with a second key. `bumpa_list_products` shows the published products with the price and the quantity in stock. Ask for the variants if you need the stock by size or color. Bumpa gives the catalog only to the public key of the store. Paste that key in the optional field on the sign-in page. If you connected without it, connect again and add it. Orders and analytics work without it.

## What do I need?

A Bumpa store and its secret API key, which starts with sk_live. To read products too, also copy the public key of the same store, which starts with pk_live. Paste the keys on the UsefulAPI sign-in page when you connect, not in the chat.

See the [Bumpa setup steps](/bumpa/) for Claude, ChatGPT, Cursor and other MCP clients.
