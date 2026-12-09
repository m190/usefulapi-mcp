---
title: Find late Cin7 Core sales orders waiting to ship in Claude
description: Ask Claude, ChatGPT or Cursor which Cin7 Core sales orders are due to ship by today, where each one stops, and what stock its lines need.
date: 2026-12-21
products: cin7-core
---
You can ask Claude, ChatGPT or Cursor which Cin7 Core sales orders had to ship by today and still wait for their shipment. Cin7 Core finds them by the Ship By date and a shipment that is not authorised yet. The AI lists these orders with their Ship By dates and their pick, pack and shipping statuses. If you ask, it opens an order to show its lines, and it reads the stock of those lines with a separate tool. Add `https://cin7-core.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Which Cin7 Core sales orders had to ship by today and still wait to ship? Show where each one stops.

You can also name a later date, for example the end of this week, to include the orders that are due by then and still wait for their shipment. You can ask for one customer or one order location only.

## What does the AI do, step by step?

1. It lists the sales with `cin7core_list_sales` and gives the end of today (23:59:59 UTC) as the ship-by date, so the orders due today are in the list too. Cin7 Core then returns the sales with a Ship By date on or before that time and a shipment that is not authorised. A sale without a Ship By date is not in this list. The AI reads up to 100 sales per page and asks for the next page until the reply has no next page. If the server says that it left out sales from a reply, the AI does not use the next page of that reply. It starts again at page 1 with a smaller page size and keeps that size for the next pages.
2. It skips voided sales and sorts the other sales by the Ship By date. For each sale, it shows the order number, the customer, the customer reference, the Ship By date, the sale status (for example BACKORDERED), the order status and the sale type. So you also see a draft order in the list. A service sale has only services and no goods to ship, so the AI marks it. It also shows the pick, pack and shipping statuses, so you see if an order is not picked, picked but not packed, or packed but not shipped. A status can also be partial, for example PARTIALLY PICKED. The AI marks the sales with the shipping status PARTIALLY SHIPPED, because a part of these orders has shipped. If you need to know which packages are marked as shipped, it reads the fulfilments of the sale (step 3).
3. If you ask why an order waits, it opens the sale with `cin7core_get_sale` and leaves out the inventory movements, so that the reply is smaller. The sale shows the order lines with SKU and quantity, the default location to pick stock from, the fulfilments with their pick, pack and ship steps, and the customer contact. Each sale is one call. For a very large sale, the server can shorten the reply and say that it left out a part.
4. For the lines of an order that is not picked, it can read the stock with `cin7core_get_stock_availability`, by the exact SKU and the location name. It shows on hand, allocated, available, on order and the next delivery date. The allocated quantity does not say which orders hold that stock. So a low available number alone does not show that this order lacks stock.
5. For one customer, it looks up the customer with `cin7core_list_customers` (also deprecated customers if needed) and keeps only the sales with the same customer id. A text search of the sales also finds the name in order numbers and customer references, so the AI does not use the search alone. For one order location, it reads the location id with `cin7core_list_locations` and gives it to `cin7core_list_sales` as the order location.

Cin7 Core allows 60 API calls per minute for each API application. A long list of orders, with one call to open each order, can reach this limit. If Cin7 Core refuses a call with HTTP 429, wait as long as the server's rate-limit notice says, or about a minute if it gives no time. Then ask the AI to continue.

Each Cin7 Core tool call that succeeds counts once toward your UsefulAPI plan. Each page of sales is one call. The server tries to refund a failed call.

## Can it change my Cin7 Core data?

No. Every Cin7 Core tool of this server only reads data. No tool changes a sale, ships an order, changes stock or sends an email to a customer. If you want to tell a customer about a late order, the AI can write a draft from the sale's contact details. You send it yourself.

The UsefulAPI account tools are separate. `cin7core_usage_status` shows your usage and plan. `cin7core_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `cin7core_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `cin7core_request_feature` sends us a feature request. These tools do not change Cin7 Core data.

## What do I need?

A Cin7 Core account with an API application. In Cin7 Core, go to **Integrations → API**, add an API application if you have none, and copy the **Account ID** and the **Key**. You paste both when you connect.

See the [Cin7 Core setup steps](/cin7-core/) for Claude, ChatGPT, Cursor and other MCP clients.
