---
title: Find unpaid Bind ERP invoices by client in Claude
description: Ask Claude, ChatGPT or Cursor which Bind ERP invoices are past their expiration date, and get the estimated open balance by client and currency.
date: 2027-01-19
products: bind-erp
---
You can ask Claude, ChatGPT or Cursor which sales invoices in Bind ERP are still open and which clients owe the most. The AI reads the invoices, subtracts the recorded payments and credit notes, and groups the result by client. Add `https://bind-erp.usefulapi.io/mcp` as an MCP server and sign in, then ask in plain words.

## Which prompt do I start with?

> List the unpaid Bind ERP invoices from the last 90 days by client, with expiration date and open balance. Leave out canceled invoices. Put the overdue ones first.

The 90 days count from the invoice date. Older invoices can also be open, so ask without a date limit if you want everything that clients owe. You can also name one client, one branch or exact dates.

## What does the AI do, step by step?

1. It reads the invoices with `binderp_list_invoices`. It can filter by invoice date and look first for invoices whose total is higher than the payments.
2. It reads page after page. One page has 25 invoices by default and 100 at most. If the server shortens a long page, the reply says how to continue, and the AI must read the rest of that page before the next one. Ask the AI to tell you if the list is not complete.
3. It works out the open balance of each invoice: total minus payments minus credit notes. It keeps only the invoices with a balance above zero.
4. It checks the status. In the list, the status is a number, and the Bind ERP reference does not explain the numbers. `binderp_get_invoice` gives the status as text, one call for each invoice. The AI must leave out canceled invoices before it adds up the amounts.
5. It compares the expiration date with today. Tell the AI your time zone, and say if an invoice that expires today is overdue for you.
6. It groups the invoices by client and by currency. The list gives a currency id, and `binderp_list_catalog` gives the names of the currencies. Ask for one subtotal for each currency, not one sum of all of them.
7. To check a payment, it reads the recorded payments of one invoice with `binderp_list_invoice_payments`: the date, the amount and the status.

With an API key alone, Bind ERP permits 150 requests in 5 minutes and 5,000 in 24 hours. Each page and each opened invoice is at least one request. For a long list, ask the AI to check the status of the largest or oldest invoices first and to mark the others as not checked.

## Is the open balance always correct?

No, it is an estimate from the data in Bind ERP. If a client paid and nobody registered the payment, the balance is too high. Check the invoice in Bind ERP before you ask a client for money.

## Can the AI change my invoices?

This server has no tool that creates, edits, cancels or stamps an invoice, registers a payment or sends an email. It does have four tools that add records: `binderp_create_prospect`, `binderp_create_client`, `binderp_create_order` and `binderp_add_comment`. They act when they are called and have no preview step. A new order reserves stock, and a comment cannot be removed through this server.

If you only want lists and reports, choose **Read only** when you connect, because full access is the default. The server then hides these four tools on that connection and refuses calls to them. The API key itself keeps the permissions of its Bind ERP user.

A Bind ERP tool call that succeeds normally counts once toward your UsefulAPI plan. If a call fails, the server tries to give the call back to your plan. The UsefulAPI account tools are separate and stay available in Read only. `binderp_usage_status` shows your usage and plan. `binderp_upgrade` gives plan options or a payment link, and it can undo a planned cancellation. `binderp_cancel_subscription` requires confirmation. It ends each of your paid UsefulAPI subscriptions for Bind ERP at the end of its paid period. `binderp_request_feature` sends us a feature request. These tools do not change your Bind ERP data.

## What do I need?

A Bind ERP user and an API key. In Bind ERP, click your user name at the top right, open **Perfil → Integraciones**, enter your password and click **Generar API Key**. The key works with the permissions of that user, so keep it secret. Paste it on the UsefulAPI sign-in page when you connect, not in the chat.

See the [Bind ERP setup steps](/bind-erp/) for Claude, ChatGPT, Cursor and other MCP clients.
