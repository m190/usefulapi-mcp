---
title: Answer Shoprenter “where is my order?” questions in ChatGPT
description: Ask ChatGPT to find a Shoprenter order, name its status and read the tracking link from the order history, then draft a reply to the customer.
date: 2026-12-30
products: shoprenter
---
You can ask ChatGPT where a customer's Shoprenter order is. ChatGPT finds the order, gives the status name and reads the status changes of the order. If your shop wrote a parcel tracking link in a status change comment, ChatGPT can show that link. Then ask it for a draft reply that you send yourself. Add `https://shoprenter.usefulapi.io/mcp` as a connector to get started.

## Which prompt do I start with?

> A customer asks where order 10452 is. Find it in Shoprenter, give me the status and tracking link, and draft a reply. Do not send it.

You can also give the customer's email address instead of the order number, or ask ChatGPT to write the reply in Hungarian. If you give an email address, tell ChatGPT to ask you which order you mean when there are several.

## What does ChatGPT do, step by step?

1. ChatGPT finds the order with `shoprenter_list_orders`. It filters by the order number, or by the email address that the customer ordered with. The list comes in pages of 10 orders by default, so a customer with many orders can need more than one call.
2. An order carries only a link to its status, not the status name. ChatGPT reads the names with `shoprenter_list_order_status_descriptions` and matches the link. That list has one row for each status and shop language, so ChatGPT picks the row in your shop's language. An order without a status is not completed in Shoprenter.
3. ChatGPT reads the status changes with `shoprenter_list_order_histories`, filtered by the order. This filter needs the order's id from the list result, not the order number. Each change has a date, the new status and a comment. ChatGPT uses the dates to find the latest comment that holds a tracking link. If the history holds no link, ChatGPT can also read the order's own comment field with `shoprenter_get_order`. The connector cannot ask carrier systems for a tracking number.
4. If you need the shipping method or the delivery address, ChatGPT opens the order with `shoprenter_get_order`. For a pickup point, the shipping method name can also hold the address of the point.
5. ChatGPT drafts a short reply with the status, and with the link if it found one. Read it, then send it from your own mailbox or help desk. This connector has no tool that sends messages.

Each Shoprenter data call that succeeds counts toward your plan. The server tries to refund a failed call. Shoprenter allows 3 API requests per second for each API client and shop, so a long search can take some time.

## Can ChatGPT change the order or write to the customer?

Not with this connector. The tools in this workflow only read data. The server has no tool that changes an order, changes a status, adds a comment or sends a message to a customer. It can change a product's net price and product texts, but only with `shoprenter_update_product_price` and `shoprenter_update_product_description`, after a preview and with `confirm: true`. Choose **Read only** on the UsefulAPI sign-in page to hide those two tools. If ChatGPT has other connectors that can send mail, tell it to only draft the reply. The order data in the chat includes the customer's name, email address and delivery address, so share the chat only with people who handle orders. Give the API client only the read scopes it needs.

The UsefulAPI account tools are separate. `shoprenter_usage_status` shows your usage and plan. `shoprenter_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `shoprenter_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `shoprenter_request_feature` sends us a feature request. These tools do not change Shoprenter data.

## What do I need?

You need a Shoprenter shop and a shop API client. Create the client in your shop admin under **Settings → API Settings**. Give it the read scopes for products, orders and order statuses. The sign-in check reads one product, so it needs the product read scope. The order and history tools need the order read scope, and the status names need the order status read scope. The shop name is the part before .myshoprenter.hu in your shop address.

Enter the shop name, client ID and client secret on the sign-in page that opens when you add the connector. [Shoprenter setup for ChatGPT](/shoprenter/)
