---
title: Find Linnworks open orders you cannot ship yet in ChatGPT
description: Ask ChatGPT, Claude or Cursor which open Linnworks orders are short of stock, with the SKUs that are short and the stock at each location.
date: 2026-12-07
products: linnworks
---
You can ask ChatGPT, Claude or Cursor which of your open Linnworks orders you cannot ship yet. The AI reads your open orders with the stock state that Linnworks gives each one, checks the stock of the SKUs on the short orders, and lists those orders with the SKUs that are short. Add `https://linnworks.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Which open Linnworks orders can I not ship yet because of stock? For each one, show the order number, the despatch-by date and the SKUs that are short.

You can also name one fulfilment location, a date range for when the orders were placed, a sales channel, or one customer.

## What does the AI do, step by step?

1. If you name a location, it finds its id with `linnworks_list_stock_locations`. Without one, Linnworks uses your default location, so the check covers that location only. For more locations, the AI does the check once for each location.
2. It reads your open orders with `linnworks_list_open_orders`. Each order comes in a short form: the order number, the references, the channel, the dates, the customer name, the totals and the item lines with SKU and quantity. When Linnworks gives them, the short form also has the order's fulfilment state, a scheduled delivery window, whether the order is parked or on hold, the quantity already shipped on a line, and the component SKUs of a kit. A page has 25 orders by default and at most 50. The AI must call again with the next page number, and the same page size, until it has read all pages. If a reply says that it was shortened, the AI should start again from page 1 with a smaller page size, so that it does not skip orders.
3. You can filter the orders by text (reference, customer, SKU and more) and by date. The date is when the order was placed on the sales channel. For whole days in your time zone, give both the start and the end time with that time zone. A sales channel is not a filter: the AI reads the orders and keeps the ones from that channel itself.
4. It sorts the orders by their fulfilment state from Linnworks. "Insufficient stock" means the order is short. "Insufficient to fulfil all" is a separate state; the AI lists these orders in their own group, because the state alone does not say if this one order can ship. "Unknown", or no state in the reply, means the AI cannot tell, and it lists the order as unknown.
5. To show which SKUs are short, it reads the stock of the items on those orders. When order lines have a stock item id, it reads the stock of up to 25 of those items in one call with `linnworks_get_stock_levels_batch`. Otherwise it searches the SKU with `linnworks_search_inventory`, set to search SKUs only, and uses only an item whose SKU is an exact match; it reads the next pages until it finds one. If a search reply says that it was shortened, it searches again with a smaller page size. Each product comes with its stock level, the quantity in open orders, the quantity due and the available quantity, per location. In Linnworks, the available quantity is the stock level minus the quantity in open orders. At the order's location, a SKU with less than zero available is short for the open orders there together; this does not show which single order gets the stock. For a kit, the AI checks the stock of its components. Service lines have no stock. If an order line has no stock item id and no item matches its SKU, the AI lists that SKU as unknown.
6. If you ask why a product is short, it reads the stock changes of that one product with `linnworks_get_stock_history`.
7. If you want all the details of a few orders, such as the addresses or the notes, it reads them with `linnworks_get_open_orders_details`.
8. It lists the short orders, and for each one the SKUs on it that are short at that location. A scheduled delivery window, when an order has one, comes before the despatch-by date. This order of the list is only for the report: Linnworks itself decides which orders get the stock.

Linnworks limits each API method to a number of calls per minute (150 to 250, by method). A check of many SKUs can reach this limit. The AI should then wait as the error says and ask again for the same SKU.

Linnworks data calls that succeed count toward your plan. The server tries to refund a failed call.

## Can it change my stock or orders?

It can, if you ask. `linnworks_set_stock_level` sets the stock of one SKU at one location to a new quantity. Depending on your channel settings, Linnworks can then update the listings of that item. `linnworks_add_order_note` adds a note to an order. No tool on this server processes, ships, cancels or deletes an order. The server tells the AI to ask you before it changes Linnworks data. Your AI client can also ask you to approve each tool call; this depends on the client and its settings. When you connect, you can choose **Read only**: the server then hides these two tools and refuses them.

The UsefulAPI account tools are separate, and they stay available with **Read only**. `linnworks_usage_status` shows your usage and plan. `linnworks_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `linnworks_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `linnworks_request_feature` sends us a feature request. These tools do not change Linnworks data.

## What do I need?

A Linnworks **System Integration** application that you make yourself, for free, in the Linnworks Developer Portal. You need its Application Id, its Application Secret and the installation token that Linnworks shows when you install the application in your Linnworks account. Give the application only the permissions you want the AI to have.

See the [Linnworks setup steps](/linnworks/) for ChatGPT, Claude, Cursor and other MCP clients.
