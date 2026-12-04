---
title: Find expired and expiring Arthur Online certificates in Cursor
description: Ask Cursor, Claude or ChatGPT to read the certificates in Arthur Online and list the ones that expired or expire soon, grouped by property.
date: 2026-12-15
products: arthur-online
---
You can ask Cursor, Claude or ChatGPT to check the certificates in Arthur Online, such as gas safety or boiler service records. The AI reads all pages of certificates, compares each expiry date with today, and lists the certificates that expired or expire soon, grouped by property. When you ask, it adds a maintenance task to a unit, for example to book a renewal. Add `https://arthur-online.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> List my Arthur certificates that expired or expire in the next 60 days, grouped by property.

You can also name one certificate type, one property or a different period. You can ask for the certificates that have no expiry date, or that Arthur marks as missing. When the list looks right, ask the AI to draft a renewal task for each unit and to wait for your approval. Then ask it to create the tasks you approve.

## What does the AI do, step by step?

1. It reads the certificates with `arthur_list_certificates`. The tool has no filter for date, type or property, so the AI must read every page. A page has 10 certificates by default and at most 50. One call reads one page. The reply gives the number of pages, and the AI calls again for each next page. It says that the list is complete only when it has read every page in full.
2. For each certificate, it reads the type, the expiry date, the status that Arthur shows, the missing flag, the notes, and the linked property, unit and tenancy with their addresses. A certificate for a whole property has a unit id of 0 and an empty unit address, and a certificate can have no linked tenancy: the AI treats these as no link. Some certificates have no expiry date: the AI lists them separately and does not guess a date. It also checks the missing flag separately from the date.
3. It compares each expiry date with today. It groups the results by property and, in each property, marks each certificate as expired or due within your period, with the unit if one is linked. It uses the date, not only the status text. To read one certificate again, it can open it with `arthur_get_certificate`.
4. If you ask about the tenants, it reads the linked tenancy with `arthur_get_tenancy`. The linked tenancy can be an old one, or there can be no link. So the AI can also list the tenants of the unit with `arthur_list_tenants`, which has a unit filter, and check the status and dates of their tenancies before it says who lives there now. If that is still not clear, it says so. To see if a unit is vacant, it reads the unit with `arthur_get_unit`.
5. Before it suggests a task, it can look for a renewal task that is already open with `arthur_list_tasks`, by keyword, status or due date. This tool has no filter for a unit or a certificate, so the AI compares the task descriptions and addresses itself. This reduces duplicate tasks, but a search can miss a task, and the create tool does not check for duplicates.
6. When you ask, it creates a maintenance task on a unit with `arthur_create_unit_task`. The task needs a unit and a description. A due date, a task type, tags and the managers to assign are optional. The tool links a task to a unit only. For a certificate of a whole property, the AI asks you which unit to use, or you create a property task in Arthur yourself. To add a note to a task that exists, it uses `arthur_add_task_note`.

If a reply is too large for the result size limit, the server shortens it and adds a note. If Arthur sends a reply that is too large, the tool returns an error. In both cases the AI should start again at page 1 with a smaller page size, and keep that page size for all pages, so that it does not skip certificates. If a page does not fit even with a very small page size, the AI should say that the list is not complete.

Arthur data calls that succeed count toward your plan. The server tries to refund a failed call.

## Can it change Arthur Online without my approval?

The certificate check above uses read tools only. The prompt asks for a list, not for new tasks.

The server has two tools that write Arthur data. `arthur_create_unit_task` adds a maintenance task to a unit, and `arthur_add_task_note` adds a note to a task. These tools act when they are called; they do not enforce a separate preview step. So ask the AI to show you the drafts first. The tools are not repeated automatically after an error, so if a write fails without a clear answer, check the task in Arthur before you ask again. No tool adds, changes or deletes a certificate, uploads a file, posts a payment or deletes a record. If you choose **Read only** when you connect, the server hides the two Arthur write tools and refuses calls to them. The UsefulAPI account tools stay available. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `arthur_usage_status` shows your usage and plan. `arthur_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `arthur_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `arthur_request_feature` sends us a feature request. These tools do not change Arthur data.

## What do I need?

An Arthur Online account and its Entity ID. You find the Entity ID in Arthur under Settings, Your Account, OAuth Applications. When you connect, you enter the Entity ID and choose **Full access** or **Read only**. Then you sign in to Arthur and approve access. The tools use your Arthur sign-in and Entity ID. Arthur's API decides which records the connection can read.

See the [Arthur Online setup steps](/arthur-online/) for Cursor, Claude, ChatGPT and other MCP clients.
