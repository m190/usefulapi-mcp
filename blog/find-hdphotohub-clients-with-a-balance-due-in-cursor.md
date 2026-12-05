---
title: Find HDPhotoHub clients with a balance due in Cursor
description: Ask Cursor, Claude or ChatGPT to read your HDPhotoHub orders and list each order with a balance due, grouped by client, with the property address.
date: 2026-12-16
products: hdphotohub
---
You can ask Cursor, Claude or ChatGPT which of your HDPhotoHub clients have orders with a balance due. The AI searches your orders, keeps the orders that are not paid in full, and lists them grouped by client, with the property address and the amount due. Add `https://hdphotohub.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> List my HDPhotoHub orders with a balance due, grouped by client, with the address and the total due per client.

You can also name one client, a date range (for example, orders created last month) or a group, such as a brokerage. The AI finds a group with `hdphotohub_list_groups` and passes its id to the order search.

## What does the AI do, step by step?

1. It searches the orders with `hdphotohub_list_orders` and its unpaid-only filter. Each row has the order id, the client name and id, the site id, the property address, the tasks and `unpaid`, the amount still due. One call gives one page of 25 orders by default and at most 100, and a next offset when there are more. The AI calls again with the next offset until no next offset comes back. The order search has no total count.
2. With that filter, the server filters the rows after HDPhotoHub sends a page. So a page can hold fewer rows than the page size, or none, while a next offset still comes back. The AI follows the next offset to the end and does not stop at a short page.
3. It adds up `unpaid` for each client. The orders have no currency field, so the AI does not add a currency. For a date range, it passes the first and the last creation date. For one client, it passes the client's id: the server then searches by the client's name and keeps the rows of that client.
4. To check the total per client, it can read your clients with `hdphotohub_list_users`. Each client row has the client's balance due and account funds. A client's balance can differ from the sum of the open orders when the client has account funds or manual transactions. `hdphotohub_list_user_transactions` shows the client's ledger with running balances.
5. If you ask about one order, it opens it with `hdphotohub_get_order` to read the tasks, the taxes, the payments, the totals and `unpaid`. The HDPhotoHub API gives no invoice link.

The order search needs an API token that acts as the business owner, or as a user with the Order Management key. With another token, HDPhotoHub refuses the order search, and the AI tells you so. If a reply is too large for the result size limit, the server shortens it and adds a note. The AI should then read the same offset again with a smaller page size, so that it does not skip rows. HDPhotoHub data calls that succeed count toward your plan. The server tries to refund a failed call.

## Can it change orders or payments in HDPhotoHub?

No. No tool changes an order or an invoice, takes a payment or gives a refund. The balance check above uses read tools only.

The server has four tools that write HDPhotoHub data. `hdphotohub_update_site` changes the fields of a site, such as the list price or the banner. `hdphotohub_set_site_status` sets the status of a site. `hdphotohub_update_media` changes one media item, for example to hide it or to mark it as highlighted. `hdphotohub_upsert_user` adds a client or changes one. These tools act when they are called; they do not enforce a separate preview step. If you choose **Read only** when you connect, the server hides these four tools on that connection and refuses calls to them. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `hdphotohub_usage_status` shows your usage and plan. `hdphotohub_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `hdphotohub_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `hdphotohub_request_feature` sends us a feature request. These tools do not change HDPhotoHub data.

## What do I need?

An HDPhotoHub API token. You make one in HDPhotoHub under **Business Tools**, **API & Webhooks**, **API Tokens**, **Create Token**. A token acts as one user: pick the owner to see every order. When you connect, you paste the token and choose **Full access** or **Read only**.

Did you connect before December 2026 with an HDPhotoHub business API key? HDPhotoHub is retiring that older API. Make an API token, connect again, and paste the old key in the optional second field. Your plan and usage then move to the new connection.

See the [HDPhotoHub setup steps](/hdphotohub/) for Cursor, Claude, ChatGPT and other MCP clients.
