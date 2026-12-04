---
title: List a customer's service locations in ServiceBridge from ChatGPT
description: Ask ChatGPT, Claude or Cursor to find a ServiceBridge customer and list each service location with its address, access information and contacts.
date: 2026-12-10
products: servicebridge
---
You can ask ChatGPT, Claude or Cursor for the service locations of one ServiceBridge customer. The AI finds the customer, then reads every location of that customer with the address, the access information and the contacts. Add `https://servicebridge.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Find the customer Smith in ServiceBridge and list all their service locations with addresses, access info and contacts.

You can also search for the customer by address, phone number or email instead of a name. You can ask for the phone numbers and emails of the contacts, or for the work orders at each location in a date range.

## What does the AI do, step by step?

1. It finds the customer with `servicebridge_list_customers`. The name search looks for your text in the display name and in the company name. To search by address, phone number or email, the AI uses the free-text search of the same tool. Inactive customers are left out unless you ask for them. If more than one customer matches, tell the AI which one you mean.
2. It reads the locations of that customer with `servicebridge_list_locations`. It filters by the customer id and turns on the option to include the contacts of each location. For an inactive customer, it must also turn on the option to include inactive customers in this call. ServiceBridge gives 50 locations per page by default, and the server accepts up to 100 per page. The reply gives the total count, so the AI asks for the next page number until it has all the locations. If the server says that it shortened a reply, ask the AI to start again at page 1 with a smaller page size, so that it does not skip locations.
3. For each location, it shows the location name, the address, the branch, the access information and the notes. It also shows which location is the billing location. For each contact, the location reply gives the name, the role at that location, and which contact is the primary one.
4. If you ask for phone numbers and emails, it reads the contacts of each location with `servicebridge_list_contacts`, filtered by the location id. These are not in the location reply. For an inactive customer, the AI turns on the same inactive-customers option.
5. If you ask for work orders, it reads them with `servicebridge_list_work_orders`, filtered by the location id and by the visit dates that you give. This tool gives only the work orders of active customers. To see the visits and lines of one work order, the AI opens it with `servicebridge_get_work_order`.

The location reply also holds the private notes of each location. If you share the list with a customer, ask the AI to leave the private notes out.

ServiceBridge data calls that succeed count toward your plan. The server tries to refund a failed call.

## Can it change customers or locations in ServiceBridge?

No tool on this server changes or deletes a location or a contact, and no tool deletes data. Five tools write to ServiceBridge. `servicebridge_create_customer` adds a customer; ServiceBridge also makes a primary location and a primary contact for a new customer. `servicebridge_create_lead` adds a lead. `servicebridge_update_customer` changes the name, company name, type or notes of a customer. `servicebridge_create_task` adds a task, and `servicebridge_add_activity_note` adds a note to a customer, job, invoice or location. The server tells the AI to ask you before it changes ServiceBridge data, but the server itself does not ask. Your AI client can also ask you to approve each tool call; this depends on the client and its settings. When you connect, you can choose **Read only** instead of the default full access: the server then hides the five write tools and refuses them.

The UsefulAPI account tools are separate, and they stay available with **Read only**. `servicebridge_usage_status` shows your usage and plan. `servicebridge_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `servicebridge_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `servicebridge_request_feature` sends us a feature request. These tools do not change ServiceBridge data.

## What do I need?

A ServiceBridge API user: its API User ID and password. Create it in ServiceBridge under **Settings**, **Public API Settings**, **API Users**. Public API access must be on. The API user sees the data that its Personnel role allows.

See the [ServiceBridge setup steps](/servicebridge/) for ChatGPT, Claude, Cursor and other MCP clients.
