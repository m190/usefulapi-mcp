---
title: Compare 30 days of Unleashed sales with stock on hand in Claude
description: Ask Claude, ChatGPT or Cursor which Unleashed products sold most in the last 30 days and how long their available stock lasts at that rate.
date: 2027-01-01
products: unleashed-software
---
You can ask Claude, ChatGPT or Cursor which Unleashed products sold most in the last 30 days and how much stock is left for them. The AI adds up the quantities on your completed sales invoices for each product. Then it reads the stock on hand of those products and divides the available quantity by the daily sales. So you see which products run out first at the current rate. Add `https://unleashed-software.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Which Unleashed products sold most in the last 30 days, and how many days of available stock do they have left?

You can also name another period or one product group. If you name one warehouse, the AI uses the stock of that warehouse, but the sales still come from all invoices, because invoices have no warehouse filter. You can ask the AI to show only the products below their minimum stock alert level.

## What does the AI do, step by step?

1. It lists the sales invoices with `unleashed_list_invoices`, with the status Completed and a start date 30 days ago. Unleashed applies the start date to the date the invoice was created, in UTC. Each invoice in the reply has its lines, with the product code, the description and the invoice quantity. The AI reads every page until it reaches the number of pages that the reply gives. If the server shortens a reply, it can name the next page and page size to call. Then the AI continues with these values. If the server gives no next call, a part of the lines can be missing. Then the AI starts again at page 1 with a smaller page size.
2. For each product code, it adds up the invoice quantities. It skips charge lines (for example freight), which Unleashed marks with the line type Charge. Parked invoices are not in the total, so ask for them if you want them too. Credit notes are not in this list, so returns are not subtracted.
3. It reads the stock of the top products with `unleashed_list_stock_on_hand`, filtered by their product ids, or one product at a time with `unleashed_get_product_stock`. For each product, it shows the quantity on hand, the allocated quantity, the available quantity, the quantity on purchase orders and, if Unleashed gives it, the days since the last sale. With the per-warehouse choice of `unleashed_get_product_stock`, it shows the available quantity in each warehouse. If the server shortens a stock list, it gives no next call, so the AI asks for fewer products in each call. For one warehouse, it first reads the warehouse codes with `unleashed_list_warehouses`.
4. It divides the available quantity by the average daily sales of the 30 days. It sorts the products by this number of days, with the lowest first, and shows the quantity on purchase orders next to it. A product that did not sell in the period is not in this list.
5. If you ask for alert levels, it opens each product with `unleashed_get_product`. The product shows its minimum and maximum stock alert levels, if you set them in Unleashed. The AI marks the products with available stock below the minimum. For one product group, it reads the group names with `unleashed_list_product_groups`.

Each Unleashed tool call that succeeds counts once toward your UsefulAPI plan. Each page of invoices is one call, and each product that the AI opens is one call. The server tries to refund a failed call.

## Can it change my Unleashed data?

This workflow only reads data. The connector can also create records in Unleashed: `unleashed_create_customer` creates a customer, `unleashed_create_product` creates a product, and `unleashed_create_sales_order` creates a sales order with the status Parked. A parked order is a draft; you place or complete it in Unleashed. These tools save when they are called, so ask Claude to show you the record first. No tool updates or deletes a record, completes an order or adjusts stock. Your AI client can ask you to approve each tool call; this depends on the client and its settings. Choose **Read only** on the UsefulAPI sign-in page to hide the write tools.

The UsefulAPI account tools are separate. `unleashed_usage_status` shows your usage and plan. `unleashed_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `unleashed_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `unleashed_request_feature` sends us a feature request. These tools do not change Unleashed data.

## What do I need?

An Unleashed account with API access. In Unleashed, go to **Integration → Unleashed API Access** and copy the **API ID** and the **API Key**. You paste both when you connect.

See the [Unleashed Software setup steps](/unleashed-software/) for Claude, ChatGPT, Cursor and other MCP clients.
