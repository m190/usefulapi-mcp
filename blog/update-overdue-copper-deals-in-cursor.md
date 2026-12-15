---
title: Update overdue Copper deals in Cursor
description: Ask Cursor, Claude or ChatGPT which open Copper opportunities are past their close date, then set a new stage, close date or status after your approval.
date: 2027-01-02
products: copper
---
You can ask Cursor, Claude or ChatGPT which of your open Copper opportunities are past their expected close date. The AI lists them with their pipeline stage and close date, and with the value and company if the deal has them. Then you say what changed for each deal, and the AI sets the new stage, close date or status in Copper. It can also add a note to the deal. Add `https://copper.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Which of my open Copper deals are past their close date? List them, then wait for my updates.

After the list, tell the AI what to change, for example "move the first deal to Negotiation, close date end of January". You can also ask for one pipeline or for the deals of another user.

## What does the AI do, step by step?

1. It reads the Copper users with `copper_list_users` and finds your user id by your email. If the AI does not know your email, it asks you for it.
2. It lists your open opportunities with `copper_search_opportunities`, with the status Open and your user id as the owner. It reads up to 200 opportunities per page and asks for the next page until a full reply has fewer opportunities than the page size. If the server says that it shortened a reply, the AI starts again at page 1 with a smaller page size and keeps that size for the next pages. This tool has no filter for the close date. So the AI compares the close date of each opportunity with today and keeps the opportunities with a date in the past. An opportunity without a close date is not in the list.
3. It reads your pipelines and their stages with `copper_list_pipelines`. An opportunity gives only the ids of its pipeline and stage, so the AI uses this list to show the stage names.
4. It shows each overdue deal with its name, stage and close date, and with its company and value if the deal has them. Then it waits for your updates.
5. For each deal that you update, it calls `copper_update_opportunity` with the deal id and only the fields that you ask to change, for example the stage, the close date, the value, the owner or the status (Open, Won, Lost or Abandoned). Copper changes only the fields in the request and records the time of the change.
6. If you ask for a note, it reads the activity types with `copper_list_activity_types` and adds the note to the deal with `copper_log_activity`.

Copper allows 180 API calls per minute. A long list of updates can reach this limit. If Copper refuses a call with HTTP 429, wait about a minute and ask the AI to continue.

Each Copper tool call that succeeds counts once toward your UsefulAPI plan. Each page of opportunities is one call, and each update is one call. The server tries to refund a failed call.

## Does it change a deal without my approval?

The list in steps 1 to 4 only reads data. `copper_update_opportunity` and `copper_log_activity` save when they are called. They do not show a preview first. So the prompt asks the AI to wait for your updates, and you can ask it to show each change before it calls the tool. Your AI client can ask you to approve each tool call; this depends on the client and its settings. The connector can also create people, companies, opportunities, leads, tasks and projects, update people and projects, and link projects to people, companies, opportunities or tasks. No tool deletes a record. Choose **Read only** on the UsefulAPI sign-in page to hide the write tools.

The UsefulAPI account tools are separate. `copper_usage_status` shows your usage and plan. `copper_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `copper_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `copper_request_feature` sends us a feature request. These tools do not change Copper data.

## What do I need?

A Copper account and an API key. In Copper, go to **Settings → Integrations → API Keys** and create a key. When you connect, you paste the key and the email of the Copper user who owns it.

See the [Copper setup steps](/copper/) for Cursor, Claude, ChatGPT and other MCP clients.
