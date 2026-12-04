---
title: Find HDPhotoHub clients with a balance due in Cursor
description: Ask Cursor, Claude or ChatGPT to read your HDPhotoHub clients and their orders and list each order with a balance due, grouped by client.
date: 2026-12-16
products: hdphotohub
---
You can ask Cursor, Claude or ChatGPT which of your HDPhotoHub clients have orders with a balance due. The AI reads your clients, reads the orders of each client, and lists the orders that still have a balance due, grouped by client. When HDPhotoHub has them, it adds the property address and the invoice link. Add `https://hdphotohub.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> List my HDPhotoHub orders with a balance due, grouped by client, with the address, the invoice link and the total due per client.

You can also name one client by email or name. You can name a group, such as a brokerage: the AI then finds the group with `hdphotohub_list_groups` and keeps the users that HDPhotoHub links to that group. You can ask for orders from a date range: the order tool has no date filter, so the AI reads the orders and filters them by their date itself.

## What does the AI do, step by step?

1. It reads your users with `hdphotohub_list_users`. One call gives one page of 25 users by default and at most 200. The reply gives the total, and a next offset when there are more users. The AI calls again until it has read every page. Users can have a type: client, team member, group admin or assistant. The AI keeps the clients, and it also keeps group admins if you ask. If a user has no type, it lists that user separately and does not drop the user. If you name a client, it searches by email or name and checks that the match is the right person.
2. For each client, it reads the orders with `hdphotohub_list_orders` and the client's user id. One call gives one page of 50 orders by default and at most 200, with a next offset when there are more. The AI reads every page for each client. HDPhotoHub has answered an order list without a site or a user filter with an error, so the AI asks for the orders of one client at a time. If HDPhotoHub answers with "not found" for a client, the AI checks the user id. If the id is correct, it says that it could not read the orders of that client, and it does not count the client as paid.
3. Each order can have a date, a site id, a subtotal, the tax, a total, a balance due, the payments and an invoice link. The AI keeps the orders with a balance due above zero. It uses the balance due of the order, not the total, because part of an order can already be paid. If an order has no balance due or no invoice link in the list, the AI opens it with `hdphotohub_get_order`. If the balance is still unknown, it lists the order separately and says that the totals are not complete. It adds up the balance due for each client. The orders have no currency field, so the AI does not add a currency.
4. To show the address of each order, it reads the client's sites with `hdphotohub_list_sites` and the user id, and matches each order to its site id. One call gives 10 sites by default and at most 200, with a next offset. If HDPhotoHub sends the list slowly, a page can come back early with an unknown total, and the AI uses the next offset to continue. A list with a user filter is much faster than a list of all sites, which can take more than a minute on a large account. If a site id does not match, the AI opens that site with `hdphotohub_get_site`. If there is still no address, it says so.
5. If you ask about one order, it opens it with `hdphotohub_get_order` to read the tasks, the taxes, the payments and the invoice link.

If a reply is too large for the result size limit, the server shortens it and adds a note. The AI should then read the same offset again with a smaller page size, so that it does not skip rows. With many clients, the AI makes at least one order call for each client. To check fewer clients, name them, or name a group. HDPhotoHub data calls that succeed count toward your plan. The server tries to refund a failed call.

## Can it change orders or payments in HDPhotoHub?

No. No tool changes an order or an invoice, takes a payment or gives a refund. `hdphotohub_list_user_transactions` only reads the transactions of a user. The balance check above uses read tools only.

The server has six tools that write HDPhotoHub data. `hdphotohub_create_site` adds a property site for a user, and `hdphotohub_update_site` changes the fields of a site. `hdphotohub_set_site_status` sets a site to active, inactive or archived. `hdphotohub_set_site_media_order` sets the order of the media on a site, and `hdphotohub_update_media` changes one media item. `hdphotohub_upsert_user` adds a user or changes one. These tools act when they are called; they do not enforce a separate preview step. If you choose **Read only** when you connect, the server hides these six tools on that connection and refuses calls to them. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `hdphotohub_usage_status` shows your usage and plan. `hdphotohub_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `hdphotohub_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `hdphotohub_request_feature` sends us a feature request. These tools do not change HDPhotoHub data.

## What do I need?

An HDPhotoHub business API key. You find it in HDPhotoHub under **Business**, **Webhooks & API**. When you connect, you paste the key and choose **Full access** or **Read only**.

See the [HDPhotoHub setup steps](/hdphotohub/) for Cursor, Claude, ChatGPT and other MCP clients.
