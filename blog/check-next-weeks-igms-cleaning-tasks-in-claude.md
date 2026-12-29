---
title: Check next week's iGMS cleaning tasks in Claude
description: Ask Claude, ChatGPT or Cursor which cleaning tasks in iGMS have no cleaner, and compare the tasks with the calendar of each vacation rental.
date: 2027-01-22
products: igms
---
You can ask Claude, ChatGPT or Cursor which cleaning tasks are planned in iGMS, who does them and which ones still have no cleaner. The AI can also read the calendar of each property next to the tasks. Add `https://igms.usefulapi.io/mcp` as an MCP server and sign in with iGMS, then ask in plain words.

## Which prompt do I start with?

> List next week's iGMS cleaning tasks by day, with property, start time and cleaner. Put the tasks without a cleaner first.

You can also name some properties, one cleaner or exact dates. To compare with the calendar, add: "Also show which nights are not available in each property."

## What does the AI do, step by step?

1. It reads the tasks with `igms_list_tasks` for the dates that you give. iGMS filters by the start of a task, so a task that started the day before is not in the list. Each task has a type, a status, a property, a team member if one is assigned, and a local start and end time. The list has only active tasks, so canceled tasks are not in it.
2. It gets the names. A task has only an id for the property and for the person. `igms_list_properties` gives the property names and `igms_list_team_members` gives the names of the team.
3. It reads these lists page after page. If the server shortens a long page, the AI must read the rest of that page before the next one. Ask the AI to tell you if a list is not complete.
4. It sorts the tasks by day and puts the tasks without a team member first.
5. If you want to compare with the calendar, it reads one property at a time with `igms_get_calendar`. The reply shows each day as available or not, the reason, the minimum stay and the nightly price before channel markups. A property that is on more than one channel has separate rows for each listing.
6. It can show days to check, for example a property that becomes free with no task on that day. This is only a hint: a night can also become free because a block ended. Check the bookings in iGMS before you call a cleaner.

If you have many properties, ask for one week or for one group of properties at a time. Each property needs at least one calendar call.

## Can the AI see my reservations and guests?

It cannot look up bookings, guest records, guest messages or reviews. If someone typed guest details into a task description or a calendar note, the AI can see that text. The calendar shows that a night is not available, but it does not show where one stay ends and the next one starts. If two bookings follow each other without a free night, the AI cannot see the change of guests from the calendar. Use the bookings in iGMS for the final check.

The team list can contain the email and the phone number of each team member. The AI receives them when it reads that list.

## Can the AI assign a cleaner or change a price?

Yes, if you ask for it and connect with full access, which is the default. `igms_create_task`, `igms_update_task` and `igms_cancel_task` create, change and cancel tasks, and iGMS may notify the cleaner. `igms_set_calendar` changes prices, availability and the minimum stay, also on your connected channels. `igms_set_listing_status` lists or unlists a property on Airbnb.

These five tools act when they are called and have no preview step. After a calendar change, ask the AI to read the calendar again. After a listing change, ask it to check the status with `igms_get_request_status`. Your AI client can ask you to approve each tool call; this depends on the client and its settings. If you only want lists, choose **Read only** when you connect. The server then hides the five tools on that connection and refuses calls to them. No tool of this server accepts, declines or cancels a reservation or sends a message to a guest.

An iGMS tool call that succeeds normally counts once toward your UsefulAPI plan. If a call fails, the server tries to give the call back to your plan. The UsefulAPI account tools are separate and stay available in Read only. `igms_usage_status` shows your usage and plan. `igms_upgrade` gives plan options or a payment link, and it can undo a planned cancellation, so that the plan renews again. `igms_cancel_subscription` requires confirmation. It ends each of your paid UsefulAPI subscriptions for iGMS at the end of its paid period. `igms_request_feature` sends us a feature request. These tools do not change your iGMS data.

## What do I need?

An iGMS account. You do not need an API key: you sign in to iGMS and approve the access there. UsefulAPI does not receive your iGMS password. You can remove the access later in iGMS.

See the [iGMS setup steps](/igms/) for Claude, ChatGPT, Cursor and other MCP clients.
