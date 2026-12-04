---
title: Find sevdesk customers without an email address in ChatGPT
description: Ask ChatGPT or Claude which sevdesk customers have no email address, then add the missing addresses that you give it to the right contacts.
date: 2026-12-13
products: sevdesk
---
You can ask ChatGPT or Claude to find the customers in your sevdesk account that have no email address. The AI compares your customer contacts with the email addresses stored in sevdesk and lists the customers with none. When you give it the missing addresses, it matches them to the customers. Ask it to show you the pairs first, then tell it which ones to save. Add `https://sevdesk.usefulapi.io/mcp` as a connector, then ask in plain words.

## Which prompt do I start with?

> Which of my sevdesk customers have no email address? List them, and I will give you the missing addresses.

You can also ask for suppliers or prospects instead of customers, or for customers with no phone number. You can paste the missing addresses as a list of names and emails, for example from a spreadsheet.

## What does the AI do, step by step?

1. It lists your customers with `sevdesk_list_contacts`, filtered by the category Customer. By default sevdesk returns only organisations, so the AI asks sevdesk to include persons too. One reply gives at most 50 contacts, so the AI calls again with the next offset until the list is empty.
2. It lists the email addresses with `sevdesk_list_communication_ways`, filtered by the type EMAIL. sevdesk stores each email address, phone number and website as a separate entry, and each entry has the id of its contact. One reply gives at most 100 entries, so the AI also reads this list page by page.
3. If the server says that it shortened a reply, the AI uses the next offset that the note gives. If the note gives no offset, the AI asks again at the same offset with a smaller limit, so that it does not skip contacts.
4. It compares the contact ids of the two lists and shows the customers that have no email entry, with the name and the customer number when sevdesk has them. A contact person in sevdesk is a separate contact. So an organisation can be on the list even when one of its contact persons has an email address. To check one customer, the AI can call `sevdesk_list_communication_ways` for that contact only.
5. When you give it the missing addresses, it matches each one to a customer by name or customer number. In sevdesk, an organisation and its contact person can have the same customer number. If a name or a number matches more than one contact, the AI asks you which one you mean. It shows you the pairs, and you tell it which ones to save.
6. For each pair that you approve, it adds the address to that contact id with `sevdesk_add_communication_way`, with the type EMAIL. The tool has no preview step: it saves the address when the AI calls it. The default label is Arbeit (work). The AI can show the other labels with `sevdesk_list_communication_way_keys`, and it can make the new address the main email of the contact if you ask. Each call that succeeds adds a new entry, and the tool does not check for duplicates. If the AI is not sure that an address was saved, ask it to list the emails of that contact before it tries again.

sevdesk data calls that succeed count toward your plan. Each page of a list is a separate call. The server tries to refund a failed call.

## Can it change my sevdesk data without my approval?

The list of customers without an email uses only read tools. No tool deletes a contact, an invoice, a voucher or a transaction, and no tool books a payment.

Nine tools write to sevdesk. `sevdesk_create_contact` and `sevdesk_update_contact` create and change contacts. `sevdesk_add_communication_way` adds a new email address, phone number or website to a contact; no tool changes or deletes an existing one. `sevdesk_create_draft_invoice`, `sevdesk_update_draft_invoice` and `sevdesk_create_draft_order` create and edit drafts. `sevdesk_set_draft_voucher_supplier` sets the supplier on a draft voucher. `sevdesk_send_invoice_email` and `sevdesk_mark_invoice_sent` need the confirmation code from a preview: without it, they return only the preview and change nothing. The other write tools act when the AI calls them. Your AI client can also ask you to approve each tool call; this depends on the client and its settings. When you connect, you can choose **Read only** instead of the default full access: the server then hides these nine tools and refuses them. `sevdesk_render_invoice` stays available: it can ask sevdesk to make the PDF of an invoice.

The UsefulAPI account tools are separate. `sevdesk_usage_status` shows your usage and plan. `sevdesk_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `sevdesk_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `sevdesk_request_feature` sends us a feature request. These tools do not change sevdesk data.

## What do I need?

A sevdesk API token. In sevdesk, open **Erweiterungen**, then **Integrationen**, and click **Einblenden** in the API token section. sevdesk asks for your password and then shows the token. In Germany, sevdesk includes the API from the Buchhaltung Pro plan.

See the [sevdesk setup steps](/sevdesk/) for ChatGPT, Claude, Cursor and other MCP clients.
