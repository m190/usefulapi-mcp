---
title: List ShippingEasy orders that still wait to ship in Claude
description: Ask Claude, ChatGPT or Cursor which ShippingEasy orders are ready for shipment, how old they are, and which store each order comes from.
date: 2027-01-17
products: shippingeasy
---
You can ask Claude, ChatGPT or Cursor which ShippingEasy orders still wait to ship. The AI searches all your stores for orders that were updated in the period you choose. It sorts them by age and shows the store, the items and the requested shipping method of each order. Add `https://shippingeasy.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> List all ShippingEasy orders that are ready for shipment and were updated in the last 30 days. Group them by store, oldest order first.

You can also ask for one store only, or for the orders that match an order number. For a daily check, ask which of the orders in this period were placed more than two days ago.

## What does the AI do, step by step?

1. It searches the orders of all stores with `shippingeasy_search_orders` and the status ready for shipment. The status is important: if a search names no status, ShippingEasy returns only shipped orders.
2. It sets the start of the period. ShippingEasy filters by the time of the last update, not by the order date. Without a start time, the search covers only the last week, so an older order that nobody touched is missing. The start time can be at most 3 months ago.
3. It reads all pages. A page has 50 orders by default and 200 at most. The reply gives the total number of orders and pages, so ask the AI to compare its list with that total. If the server shortens a long reply and gives a continuation, the AI must read the rest of that page before it goes to the next page.
4. It gets the store names with `shippingeasy_list_stores`. Each order carries the key of its store, and this list connects the key to a name. For one store only, it uses `shippingeasy_search_store_orders`.
5. It calculates the age from the order date and sorts the list. The search has no sort option.
6. It shows the items, the quantities and the requested shipping method. These are already in the search reply. To read one order again, it uses `shippingeasy_get_order` with the ShippingEasy order id. This id is not the order number of your store.

Each search tool of this server takes one status per call. The other values are pending shipment, shipped and cleared. If you also want the orders that are pending shipment, ask for them by name, and the AI makes a second search.

Orders can change while the AI reads the pages. If you print labels or update orders at the same time, ask again before you act on the list.

ShippingEasy permits 120 API calls per minute for each API key. If it refuses a call with HTTP 429, wait for the time that the error shows, or about one minute if it shows none. Then ask the AI to continue. A ShippingEasy tool call that succeeds normally counts once toward your UsefulAPI plan. The server tries to refund a failed call.

## Can the AI change or cancel my orders?

The steps above only read data. The server cannot buy a label or create a shipment. It has two tools that change an order: `shippingeasy_update_order_status` sets the store status of an order, and `shippingeasy_cancel_order` cancels an order in ShippingEasy. They act when they are called and have no preview step. Ask the AI to show you the order and the exact change first. If you choose **Read only** when you connect, the server hides these two tools on that connection and refuses calls to them. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The replies can contain personal data: names, addresses, phone numbers and email addresses of your customers. They also contain API keys of your stores. The AI client receives this data, even if you do not ask for it.

The UsefulAPI account tools are separate. `shippingeasy_usage_status` shows your usage and plan. `shippingeasy_upgrade` gives plan options or a payment link, and it can undo a planned cancellation; you confirm a change from Pro to Pro+ on a Stripe page. `shippingeasy_cancel_subscription` requires confirmation. It ends each of your paid UsefulAPI subscriptions for ShippingEasy at the end of its paid period. `shippingeasy_request_feature` sends us a feature request. These tools do not change your ShippingEasy orders.

## What do I need?

A ShippingEasy account, and its API key and API secret. Both are in ShippingEasy under **Settings → API Credentials**. For this check, **Read only** is enough when you connect.

See the [ShippingEasy setup steps](/shippingeasy/) for Claude, ChatGPT, Cursor and other MCP clients.
