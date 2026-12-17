---
title: Check Hiboutik stock by barcode in ChatGPT
description: Give ChatGPT, Claude or Cursor a list of barcodes and get the matching Hiboutik product or variant and the stock that Hiboutik returns by warehouse.
date: 2027-01-07
products: hiboutik
---
You can paste a list of barcodes into ChatGPT, Claude or Cursor and ask what you have in stock in Hiboutik. The AI finds the product behind each barcode and reads the available stock that Hiboutik returns for it, by variant and warehouse. It can also put the quantities that a store sold this month next to the stock, so that you can decide what to reorder. Add `https://hiboutik.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Look up these Hiboutik barcodes: 3760001234567, 3760001234574. Show the product or variant and its stock by warehouse. Flag barcodes without a match.

Replace the numbers with your own barcodes. If you copy them from a spreadsheet, check that it did not remove a zero at the start or change a long number to a rounded one. You can also ask for "the quantity of each product sold this month in my Paris store", or give a product name if you have no barcode.

## What does the AI do, step by step?

1. It looks up each barcode with `hiboutik_find_product_by_barcode`. This takes one barcode per call. If a barcode has no match or more than one match, the AI can show that in the table, so that no barcode disappears.
2. It reads the stock of each product with `hiboutik_stock_by_product`. The rows show the available stock by variant and warehouse. If your barcode belongs to one variant, such as one size or colour, ask the AI to show only the rows of that variant. If a warehouse has no row, the AI must say that it got no number, and not write 0. If the server says that it shortened the reply, the stock check is incomplete.
3. It finds the names for the ids. `hiboutik_list_warehouses` gives the warehouse names. `hiboutik_get_product` gives the product name and its variant type, and `hiboutik_list_sizes` gives the names of the variants of that type.
4. If you ask for sales, it finds the store with `hiboutik_list_stores` and reads `hiboutik_report_products_sold`. This report gives quantities per product for one store and one calendar month. For the current month, the numbers are month to date. Do not read them as sales of one variant.

The sales report comes in parts, with 50 rows by default and up to 250 if the AI asks for more. The AI must follow the next page and the next offset until the report ends. If the server says that it shortened a reply, the AI must ask for the same part again with a smaller limit before it continues. If the reply is still cut at a limit of 1, the report stays incomplete. Until it has read the full report, a product that is missing from it can still have sales. Ask the AI to tell you if the report is incomplete.

## What if I have a long list of barcodes?

The AI makes one call for each barcode and one stock call for each product. Two barcodes of the same product can share the stock call. For a full category, brand or supplier, ask for the stock list instead. `hiboutik_stock_by_warehouse` reads one warehouse and `hiboutik_stock_all_warehouses` reads across warehouses. Both accept these filters, and one call can cover many products. If the list is long, the AI must keep the same filters and follow the next offset until no rows are left.

Each Hiboutik tool call that succeeds counts once toward your UsefulAPI plan, and each part of a long list is one call. The server tries to refund a failed call. Hiboutik also has its own monthly limit for API calls, and all apps on your account share it.

## Can it tell me which products are low?

Yes, if you say what "low" means. For example, ask for "fewer than 3 pieces". If you set stock alerts in Hiboutik, ask the AI to compare the stock with the alert level of each variant and warehouse. In Hiboutik, an alert of 0 or an empty alert field means that no alert is set. Ask the AI to list the products without an alert separately.

The numbers show the stock in Hiboutik at the time of the call. They do not replace a count on the shelf.

## Can it change my stock or my sales?

No tool of this server changes stock, prices or products. The prompt above only reads data. Three other tools can write to Hiboutik: `hiboutik_create_customer` adds a customer, `hiboutik_update_customer` overwrites one detail of a customer, and `hiboutik_set_sale_comment` replaces the comment of a sale. They save at once and show no preview first.

When you connect, you choose **Full access** or **Read only** on the UsefulAPI page. For stock checks, **Read only** is enough. It hides the three write tools on that connection and refuses calls to them. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `hiboutik_usage_status` shows your usage and plan. `hiboutik_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `hiboutik_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `hiboutik_request_feature` sends us a feature request. These tools do not change Hiboutik data.

## What do I need?

Your Hiboutik account name (the first part of your `hiboutik.com` address), the email of a Hiboutik user with API access, and the API key of that user. You find the key in Hiboutik under **Settings → API**. The AI can read only what that user has the right to see.

See the [Hiboutik setup steps](/hiboutik/) for ChatGPT, Claude, Cursor and other MCP clients.
