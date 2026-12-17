---
title: Find ServiceMonster orders with a balance due in ChatGPT
description: Ask ChatGPT, Claude or Cursor which ServiceMonster orders still have a balance due, with the customer, the amount and the job dates.
date: 2027-01-08
products: servicemonster
---
You can ask ChatGPT, Claude or Cursor which ServiceMonster orders still have a balance due. The AI reads the orders with an open balance, finds the customer and the jobs of each order, and makes one list for you. So you see who owes you money, how much, and for which job. Add `https://servicemonster.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Which ServiceMonster invoices have a balance due? Show customer, order number, balance, and the status and dates of each job. Largest balance first.

You can also set a minimum, such as "only balances over 100 dollars", or ask about one customer. To include work orders that are not invoices yet, say so in the prompt.

## What does the AI do, step by step?

1. It reads the orders with `servicemonster_list_orders` and filters on a balance due greater than 0. The tool accepts one filter per call. So the AI checks the order type itself. An order in ServiceMonster can be a work order, an invoice, an estimate or voided, and the prompt above keeps only the invoices. If the list does not show the type or the number of an order, the AI can open the order with `servicemonster_get_order`.
2. It reads page after page with the same filter until no orders are left. One page has 25 orders by default, or up to 100 if the AI asks for more.
3. It finds the customer of each invoice with `servicemonster_get_account`.
4. It reads the jobs of each invoice with `servicemonster_list_order_jobs`. This list has pages too, so the AI reads more pages if an order has many jobs. One order can have more than one job, and a cancelled job can also have a date. So the list must show the status next to each date, and say if a date is planned or actual. If an invoice has no job, the AI must say so.
5. It sorts the invoices from the largest to the smallest balance. If you want the total, ask for it too.

If the server says that it shortened a long reply, the list can have a gap. Then the AI must ask again for only the fields that it needs, or start again at the first page with a smaller page size. If a reply is still cut, the list stays incomplete. Ask the AI to tell you if that happens.

## How many calls does this need?

Each ServiceMonster tool call that succeeds counts once toward your UsefulAPI plan. Each page of orders is one call. For each invoice, the jobs need at least one more call, and the customer needs one. Invoices of the same customer can share the customer call. The server tries to refund a failed call.

If you have many open invoices, ask for the list with balances first. Then ask for the customers and job dates of the 10 largest balances only.

## Can I check one customer before I call them?

Yes. Give the name of the customer. The AI searches for the account with `servicemonster_list_accounts`. If more than one account matches, tell it which one to use. Then it reads `servicemonster_get_account_profile`. The profile shows the balance due, the number of invoices, the average invoice, and the date and amount of the last invoice. `servicemonster_list_account_orders` shows the orders of that customer, and `servicemonster_list_account_notes` shows the notes, for example about an earlier call.

The tools do not list individual payments. If a balance looks wrong, open the order in ServiceMonster to see what was paid.

## Can it change orders or contact my customers?

No. No tool of this server changes an order, a job or a schedule, records a payment, or sends a message to a customer. The prompt above only reads data.

One tool writes to ServiceMonster: `servicemonster_create_note` adds a note to a customer, an order or a site. It works only if the role of your API User can create notes. It saves at once and shows no preview first. When you connect, choose **Read only** on the UsefulAPI page to hide this tool and refuse calls to it. For a list of open balances, **Read only** is enough. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `servicemonster_usage_status` shows your usage and plan. `servicemonster_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `servicemonster_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `servicemonster_request_feature` sends us a feature request. These tools do not change ServiceMonster data.

## What do I need?

A ServiceMonster plan with API access (Grow or Premier) and an API User. An administrator makes one in ServiceMonster under **Settings → API Users → +API User**. The role **Read Only** is enough for this list. Save the password at once, because ServiceMonster does not show it again. When you connect, you enter the username and password of the API User on the UsefulAPI page, not your own ServiceMonster login.

See the [ServiceMonster setup steps](/servicemonster/) for ChatGPT, Claude, Cursor and other MCP clients.
