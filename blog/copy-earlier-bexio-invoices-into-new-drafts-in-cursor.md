---
title: Copy earlier bexio invoices into new drafts in Cursor
description: Ask Cursor to read a customer's last bexio invoice and create a new draft invoice from it, ready for you to check and issue in bexio.
date: 2026-12-31
products: bexio
---
You can ask Cursor to create a new bexio invoice from an earlier one. Cursor finds the customer's last invoice, reads its lines and creates a new draft invoice from them. Cursor copies the lines that the tool supports and tells you about the others. A draft is not issued, sent or booked. You check it in bexio and issue it there. Add `https://bexio.usefulapi.io/mcp` as an MCP server in Cursor to get started.

## Which prompt do I start with?

> Create a new bexio draft invoice for Muster AG with the same lines as their last invoice. Show me the lines and wait for my OK.

Use your own customer. You can also name the earlier invoice by its number, change quantities or prices, or ask for one draft for each customer in a list. Cursor must show you the lines and wait for your OK, because the draft is saved as soon as Cursor creates it.

## What does Cursor do, step by step?

1. Cursor finds the customer with `bexio_list_contacts`. The name filter searches the company name or a person's last name, and a person's first name has a filter of its own. The filters find names that contain your text, so Cursor must ask you if more than one contact matches.
2. It finds the earlier invoice with `bexio_list_invoices`, filtered by the customer. The list is sorted by id, oldest first, in pages of 25 by default. The id order is not always the invoice date order, so Cursor must read every page and compare the invoice dates to find the last one. The list also has drafts and canceled invoices, so Cursor must filter by status to leave them out. If two invoices have the same last date, Cursor must ask you which one to use. The number filter also finds numbers that contain your text, so Cursor must check that the number matches exactly.
3. It opens the invoice with `bexio_get_invoice` to read its lines, taxes, totals, currency and tax mode.
4. It reads the sales taxes with `bexio_list_taxes`, for the date of the new invoice. Every free line and item line needs a tax code, and bexio accepts only active sales taxes on a new invoice. A tax code on an old invoice can be inactive on the new date. In that case Cursor must ask you which active code to use.
5. If the earlier invoice has item lines, Cursor can check the items with `bexio_list_articles`.
6. It creates the draft with `bexio_create_draft_invoice`. The tool takes free lines with a text and a price, item lines and text-only lines. A free line or an item line can carry a discount in percent. For an item line, Cursor must send the text and the price of the earlier invoice: for each value that it does not send, bexio uses the current value of the item. Cursor must also send the currency of the earlier invoice: if it sends none, the draft gets the company's default currency. Other lines, such as subtotals, a separate discount line or a line with a negative quantity, cannot be copied. Cursor must tell you about them, so that you can add them in bexio. Cursor can set the tax mode to net, gross or exempt to match the earlier invoice; net is the default. If the earlier invoice uses another tax mode, Cursor must ask you before it creates the draft.
7. Cursor can open the new draft with `bexio_get_invoice` to compare the totals with the earlier invoice.

If you name no invoice date and no due date, the tool sends none and bexio sets them. With automatic numbering in bexio, bexio gives the number. If automatic numbering is off, Cursor must ask you for the new invoice number.

Each bexio data call that succeeds counts toward your plan. The server tries to refund a failed call.

## Can Cursor issue or send an invoice?

No. `bexio_create_draft_invoice` creates only drafts. The server has no tool that issues, sends, books, changes or deletes an invoice or another record.

The tool saves the draft when it is called. It shows no preview first, which is why the start prompt asks Cursor to show you the lines first. If the create call fails with a connection error, a server error or a reply that cannot be read, the draft can still exist. Check bexio before you ask again, or you can get a duplicate.

The server can make four changes when you ask: `bexio_create_contact`, `bexio_create_note`, `bexio_create_timesheet` and `bexio_create_draft_invoice`. If you choose **Read only** when you connect, the server hides these four tools and refuses calls to them. To create drafts, choose **Full access**. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `bexio_usage_status` shows your usage and plan. `bexio_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `bexio_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `bexio_request_feature` sends us a feature request. These tools do not change bexio data.

## What do I need?

A bexio login. You sign in with bexio and approve access. The server can do only what your bexio user is allowed to do, so your user needs access to contacts and invoices, and the right to create invoices. You can revoke the access later in bexio.

See the [bexio setup steps](/bexio/) for Grok Build (Cursor), Claude, ChatGPT and other MCP clients.
