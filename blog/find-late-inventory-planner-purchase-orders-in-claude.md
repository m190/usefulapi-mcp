---
title: Find late Inventory Planner purchase orders in Claude
description: Ask Claude, ChatGPT or Cursor which Inventory Planner purchase orders are past their expected date and which units have not arrived yet.
date: 2027-01-09
products: inventory-planner
---
You can ask Claude, ChatGPT or Cursor which Inventory Planner purchase orders are late. The AI reads your open orders, keeps the ones past their expected date, and compares the ordered and received quantities of each line. So you see which vendor to contact and which SKUs are still missing. Add `https://inventory-planner.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Which open Inventory Planner purchase orders are past their expected date? Show vendor, warehouse, reference, expected date, and units ordered and received. Oldest first.

You can also ask for one vendor or one warehouse, or for the orders that you expect in the next 14 days. If you are not sure which statuses count as open, ask the AI to show the statuses that it finds first.

## What does the AI do, step by step?

1. It lists the orders with `inventoryplanner_list_purchase_orders`. It can filter by status, vendor, warehouse and expected date in the same call. The status filter needs the value that Inventory Planner returns. So the AI first reads some orders without this filter and looks at the status of each one.
2. It checks the type of each order. The same list also holds transfers and assembly orders. For a vendor check, the AI keeps only the purchase orders.
3. It compares the total ordered quantity with the total received quantity. An order can be late and partly received. A search with a date filter can leave out an order that has no expected date. To find those orders, ask the AI for a separate search without the date filter.
4. For each late order, it reads the lines with `inventoryplanner_list_purchase_order_items`. Each line has the SKU, the title, the ordered quantity and the received quantity. If the ordered quantity is larger, the difference is what is still to come. If a line has no received quantity, the AI must say so.
5. It sorts the orders by expected date and shows the missing units for each one.

The order list has 10 orders per page by default, and the line list has 25 lines. The AI can ask for up to 1,000 per page. It must keep the same page size and follow the next page until no page is left. If the server says that it shortened a reply, the list can have a gap. Then the AI must start again at the first page with a smaller page size or fewer fields. Ask the AI to tell you if a list stays incomplete.

## Which late SKUs are the most urgent?

Ask this after the first list:

> For the SKUs that are still missing, show the forecasted days to sell out and the current recommended order quantity. Fewest days first.

Each order line has the variant id of its SKU. The AI uses this id to read the numbers of one variant with `inventoryplanner_get_variant`. For many SKUs, it can filter `inventoryplanner_list_variants` by SKU and read every page. Both numbers come from Inventory Planner; the AI does not make its own forecast. Put them next to the missing units to decide which vendor to contact first.

To look for another source, ask which vendors can supply a SKU. `inventoryplanner_list_variant_vendors` shows the vendors that are assigned to that variant in Inventory Planner, with the cost price, the vendor SKU and the minimum order quantity, if you filled them in.

## How many calls does this need?

Each Inventory Planner tool call that succeeds counts once toward your UsefulAPI plan. Each page of orders is one call. In the steps above, each late order needs at least one more call for its lines. The server tries to refund a failed call. If you have many late orders, ask for the order list first. Then ask for the lines of the 10 oldest orders only.

## Can it change or send a purchase order?

The prompts above only read data. Two other tools can write to Inventory Planner, and both work only with drafts. `inventoryplanner_create_draft_purchase_order` creates a new purchase order as a draft. `inventoryplanner_update_draft_purchase_order` changes the reference, the expected date or the notes of a draft. It reads the order first and refuses an order that is not a draft or that is read-only in Inventory Planner. So the AI cannot move the expected date of an order that is already placed. If the order can be edited, change the date in Inventory Planner.

Both tools save at once and show no preview first, so ask the AI to show you the vendor, the warehouse and the quantities before it creates a draft. No tool sends an order to a vendor, receives stock, or deletes an order.

When you connect, you choose **Full access** or **Read only** on the UsefulAPI page. For a check of late orders, **Read only** is enough. It hides the two write tools on that connection and refuses calls to them. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `inventoryplanner_usage_status` shows your usage and plan. `inventoryplanner_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `inventoryplanner_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `inventoryplanner_request_feature` sends us a feature request. These tools do not change Inventory Planner data.

## What do I need?

Your Inventory Planner account id and an API key. In Inventory Planner, open **Account → Settings → API** and click **Generate key**. The key works only for a user with full access to the account. You paste both on the UsefulAPI page when you connect.

See the [Inventory Planner setup steps](/inventory-planner/) for Claude, ChatGPT, Cursor and other MCP clients.
