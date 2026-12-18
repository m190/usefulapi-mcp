---
title: Find SalesDrive orders stuck in progress in Claude
description: Ask Claude, ChatGPT or Cursor to list SalesDrive orders that are still in progress and have had no change for days, by status and manager.
date: 2027-01-10
products: salesdrive
---
You can ask Claude, ChatGPT or Cursor to find the SalesDrive orders that wait too long. The AI reads your order statuses, lists the orders that are still in a status of the type "in progress" and that have had no change for a number of days, and groups them by status and by manager. Then you open the orders that need attention. Add `https://salesdrive.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Which SalesDrive orders are still in progress with no change in the last 3 days? Group them by status and manager.

You can name another number of days, or only some of your statuses. You can also ask only for the orders that were placed in a given period. After you see the list, you can ask the AI to add a note to an order or to move it to another status. For these changes, you need a **Full access** connection and an API key with the right to edit orders.

## What does the AI do, step by step?

1. It reads your order statuses with `salesdrive_list_statuses`. Each status has an id, a name and a type: 1 is in progress, 2 is a sale, 3 is unsuccessful and 4 is deleted. The AI keeps the statuses of type 1, or the statuses that you name.
2. It calculates the time limit: now minus the number of days that you gave. SalesDrive takes dates in the form YYYY-MM-DD HH:mm:ss without a time zone, and its API reference does not say which time zone it uses. The AI compares the limit with the change dates in the reply. If an order is near the limit, check its change date in SalesDrive.
3. It lists the orders with `salesdrive_list_orders`, with the ids of those statuses and with that time as the latest change date. The change date is the date that SalesDrive keeps for the last change of the order. The tool takes up to 20 status ids in one call, so the AI splits a longer list into more calls. If no status matches, the AI stops: a call without status ids returns the orders of all statuses that are not deleted. The AI asks for up to 100 orders on each page.
4. The reply has the current page and the number of pages. The AI goes to the next page until it has read the last page. If the server shortens a reply, the AI starts again at page 1 with a smaller page size, because the page numbers change with the page size.
5. It groups the orders by status name and by the manager id of each order, and it shows the order number, the order date and the last change date. An order can have no manager. The AI marks such an order as unassigned.
6. To see the products, the contact and the delivery of one order, it uses `salesdrive_get_order` with the order number. To find the client and the manager for a phone number, it uses `salesdrive_find_contact_by_phone`.

For the order list, SalesDrive gives a limit of 10 requests per minute, 100 per hour and 1,000 per day. The status filter and the date filter keep the number of pages low. If SalesDrive refuses a call with HTTP 429, the tool reply says how long to wait. After the hourly or daily limit, the wait can be long. Wait, then ask the AI to continue with the same page.

Each SalesDrive tool call that succeeds counts once toward your UsefulAPI plan. Each page of orders is one call. The server tries to refund a failed call.

## Can it change my SalesDrive orders?

The prompt above only reads your orders. The server has two tools that change SalesDrive data. `salesdrive_update_order` sets the fields that you give on one order, for example the status, the responsible manager or the comment. It cannot change the city, the branch or the address of a Nova Poshta or Ukrposhta delivery. `salesdrive_add_order_note` adds a note to the client communications block of an order, and each call adds a new note. No tool creates an order, and no tool is made to delete an order. But a status of the type "deleted" is also a status, so `salesdrive_update_order` can move an order to it. A write tool acts when it is called, so ask the AI to show you the order and the change before it calls the tool. If you choose **Read only** when you connect, the server hides the two write tools on that connection and refuses calls to them. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `salesdrive_usage_status` shows your usage and plan. `salesdrive_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `salesdrive_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `salesdrive_request_feature` sends us a feature request. These tools do not change SalesDrive data.

## What do I need?

A SalesDrive account, its subdomain (the part before .salesdrive.me) and an API key. Create the key in SalesDrive under **Установки → Загальні налаштування і інтеграції → Інші сервіси → API → API-ключі → Створити API-ключ на рівні бази заявок**, and tick **Заявки - читання** to read orders. For the list of waiting orders, **Read only** is enough when you connect.

See the [SalesDrive setup steps](/salesdrive/) for Claude, ChatGPT, Cursor and other MCP clients.
