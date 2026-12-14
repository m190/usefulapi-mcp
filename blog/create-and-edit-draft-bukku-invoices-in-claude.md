---
title: Create and edit draft Bukku invoices in Claude
description: Ask Claude to create a draft sales invoice in Bukku from a short list of items, then change the draft before you finalize it in Bukku.
date: 2026-12-29
products: bukku
---
You can ask Claude to create a sales invoice in Bukku as a draft. Claude finds the customer, the income account and the tax code, and creates the invoice. A draft is not posted to the ledger. You can then ask Claude to change the draft, and finalize it in Bukku when it is correct. Add `https://bukku.usefulapi.io/mcp` as a connector to get started.

## Which prompt do I start with?

> Create a draft Bukku invoice for Acme Trading: 10 hours consulting at 150, 30-day terms.

Use your own customer, items and prices. You can also ask for a quote, a sales order or a delivery order in place of an invoice.

## How does Claude create the draft?

1. Claude finds the customer with `bukku_list_contacts`. If no contact matches, it can create one with `bukku_create_contact`.
2. It finds the income account with `bukku_list_accounts`, and products with `bukku_list_products` if your items are products.
3. It reads tax codes, payment terms and payment methods with `bukku_get_lookup_lists`.
4. It creates the invoice with `bukku_create_sales_invoice`. Bukku needs a payment mode on every invoice: credit with payment terms, or cash with the payment received. The tool creates a draft unless Claude sets the status to ready. A ready invoice is posted to the ledger. If MyInvois submission is switched on in Bukku, a ready invoice also needs a MyInvois choice. `VALIDATE` submits it at once and needs a classification code on every line.
5. To see the result, Claude opens the invoice with `bukku_get_sales_document`.

For a quote, a sales order or a delivery order, Claude uses `bukku_create_sales_document`. These documents are also drafts by default.

## Can Claude change a draft after it is created?

Yes. `bukku_update_sales_document` changes a draft quote, order, delivery order or invoice. Ask for example "Change line 2 to 12 hours" or "Remove line 2". Claude first reads the document. Without `confirm: true`, the tool only returns a preview. Claude must show you the preview and send the change with `confirm: true` only after you approve it. Lines that you do not mention stay as they are. A document must keep at least one line. The tool edits only drafts. It refuses cash invoices and documents with bundle or subtotal lines. Use Bukku for those documents and for finalized documents.

Each Bukku data call that succeeds counts toward your plan. The server tries to refund a failed call.

## Can Claude post or delete invoices without me?

`bukku_create_sales_invoice` saves when it is called, so ask Claude to show you the invoice lines before it creates one. Ask for a draft, and check that the status is draft before you approve the call. Sales credit notes, purchase payments and refunds, and bank money in and money out return a preview when `confirm: true` is not set. Purchase bills with a payment received or a MyInvois validation do the same. The AI sets that value: the server cannot know if you approved. No tool deletes an invoice or another document. Your AI client can ask you to approve each tool call; this depends on the client and its settings. Choose **Read only** on the UsefulAPI sign-in page to hide the write tools.

The UsefulAPI account tools are separate. `bukku_usage_status` shows your usage and plan. `bukku_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `bukku_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `bukku_request_feature` sends us a feature request. These tools do not change Bukku data.

## What do I need?

You need a Bukku access token and your company subdomain. In Bukku, go to **Control Panel → Integrations → API Access**, switch on API access and click **Save**. Copy the access token that Bukku shows after you save. Your company subdomain is the name before `.bukku.my` in your Bukku address.

Paste the token and the subdomain on the sign-in page that opens when you add the connector. [Bukku setup for Claude](/bukku/)
