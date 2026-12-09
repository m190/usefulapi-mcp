---
title: Find open Atera tickets waiting for a technician reply in ChatGPT
description: Ask ChatGPT, Claude or Cursor which open Atera tickets have an end-user comment with no technician reply after it, grouped by customer and sorted by priority.
date: 2026-12-22
products: atera
---
You can ask ChatGPT, Claude or Cursor which open Atera tickets wait for your team. The AI reads your open tickets, finds the tickets where the end user has no reply yet, and groups them by customer. It can also find tickets with an overdue first response. Add `https://atera.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Which open Atera tickets wait for a technician reply? Group them by customer and put Critical and High first.

You can also ask for one customer only, or for the status Pending instead of Open. To find late first responses, add "also show tickets past their first-response due date". If you use custom ticket statuses, give the exact status name as Atera shows it.

## What does the AI do, step by step?

1. It lists the open tickets with `atera_list_tickets` and the status Open. Atera gives up to 50 tickets per page, and the tool asks for 10 if the AI gives no page size. The AI reads the next page until it has read all pages that the reply shows. A ticket row can have the title, the priority, the type, the customer, the end user and the assigned technician. It can also have the first comment, and the text and time of the last comment from each side. If the server shortens a reply, the AI starts again at page 1 with a smaller page size and keeps that size for all pages. A different page size moves the tickets to different pages.
2. It keeps the tickets that have an end-user comment. For each one, it compares the time of the last end-user comment with the time of the last technician comment. If the end-user comment is newer, or the ticket has no technician comment, the ticket waits for a reply. Atera does not say if the last technician comment includes internal notes. So if the technician comment is newer, the AI reads the thread with `atera_list_ticket_comments`. This list shows which comments are internal notes. If no technician reply that the end user sees comes after the last end-user comment, the ticket also waits for a reply.
3. If you ask for late first responses, it checks each open ticket. If the first-response due date of a ticket is in the past, the AI reads the thread with `atera_list_ticket_comments`. If the thread has no technician reply that the end user sees, the AI marks the ticket as late. Atera does not say if an internal note counts as the first technician comment, so the AI does not use that date alone.
4. It groups the tickets by customer name and sorts them by priority, from Critical to Low. For each ticket, it shows the ticket number, the title, the assigned technician, the time of the last end-user comment and a short form of that comment.
5. For one customer only, the AI finds the customer id with `atera_list_customers` and passes it as the customer filter.

Tell the AI your time zone if you want the times in local time. The comments of a thread come in pages of up to 50, so a long thread can need more than one call.

Atera allows 700 API requests per minute for each account. If Atera refuses a call with HTTP 429, wait for the time in the error message, or about one minute if it gives no time. Then ask the AI to continue with the same page.

Each Atera tool call that succeeds counts once toward your UsefulAPI plan. Each page of tickets or customers is one call. The server tries to refund a failed call.

## Can it change my Atera data?

The prompt above only reads your data. The server has five tools that change Atera data. `atera_create_ticket` opens a ticket, `atera_update_ticket` changes the title, status, type, priority, impact or technician of a ticket, `atera_add_ticket_comment` adds a comment to a ticket, `atera_create_contact` creates an end-user contact and `atera_resolve_alert` resolves a monitoring alert. A comment comes from a technician or from an end user, and the AI must give the id of one of them. A technician comment is an internal note unless the AI sets it as a reply that the end user sees. No tool deletes a record, and no tool changes contracts, rates or billing. A write tool acts when it is called. If you want to approve a reply first, ask the AI to write the draft in the chat. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `atera_usage_status` shows your usage and plan. `atera_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `atera_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `atera_request_feature` sends us a feature request. These tools do not change Atera data.

## What do I need?

A paid Atera plan and an Atera API token or a legacy API key. The Atera API is not available during an Atera trial. A token is the better choice, and an Atera admin creates it in **Admin → Data management → API**. Give the token permission for tickets and customers, and set its allowed IP addresses to **Allow all**, because the server has no fixed IP address. Atera shows a token only once and you cannot edit it later. Legacy API keys work until Atera retires them on 26 January 2027. When you connect, the server checks the credential with a read of your Atera account, so the token must also allow that read. When you connect, you choose **Full access** or **Read only**. For this review, **Read only** is enough. With **Read only**, the server hides the five write tools on that connection and refuses calls to them.

See the [Atera setup steps](/atera/) for ChatGPT, Claude, Cursor and other MCP clients.
