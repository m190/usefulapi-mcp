---
title: Track daily ticket sales of a Universe event in Claude
description: Ask Claude, ChatGPT or Cursor how an upcoming Universe event sells: tickets sold against capacity, sales per day and ticket types close to selling out.
date: 2027-01-11
products: universe
---
You can ask Claude, ChatGPT or Cursor how the ticket sales go for an upcoming Universe event. The AI finds the event, reads the tickets sold and the capacity, shows the sales figures per day of the last weeks, and shows the ticket types that are close to their limits. Add `https://universe.usefulapi.io/mcp` as a connector, then ask in plain words.

## Which prompt do I start with?

> How are ticket sales going for my next Universe event? Show daily sales for the last 14 days and the ticket types close to selling out.

You can name the event or another number of days. You can also ask for all your events that are posted now in one table, with the tickets sold and the capacity of each.

## What does the AI do, step by step?

1. It lists your events with `universe_list_events` and the state POSTED. Without a host id, the tool lists the events of your own Universe user. If your events belong to a team, the AI first calls `universe_get_viewer` to find the host accounts that you can manage, and then lists the events of that host. A page has 25 events, or up to 100 if the AI asks for more. The reply has the total count, so the AI knows if it must read the next page. If you name an event of your own user, the tool filters each page by title after it reads the page. So a page can have no match while a later page has one. The AI reads all pages and moves forward by the full page size, not by the number of matches.
2. It finds the next event. The first date in the list is the first date of the event, and it can be in the past for an event with more than one date. For such an event, the AI reads the time slots with `universe_list_time_slots`, page by page, and finds the next slot by its start time in the time zone of the event. A slot later today can be the next one. Each time slot has its own capacity and tickets sold, and one day can have more than one slot.
3. It opens the event with `universe_get_event`. The reply has the tickets sold, the capacity, the sales amount, the time zone, and whether the event is sold out or its sales have ended. These values are for the whole event, all dates together. For one date, the AI adds up the capacity and tickets sold of the time slots of that date from step 2. If the capacity is empty, the AI shows it as unknown. The sales amount is in the smallest unit of the currency, for example cents. The reply gives the number of decimal places, and the AI uses it to show the amount.
4. It reads the sales per day with `universe_event_sales_by_day`, with a first day and a last day (YYYY-MM-DD). The reply has a figure for each day that Universe returns. If a day is not in the reply, the AI shows it as empty, not as 0. The Universe API reference calls this figure "Sales". It does not say if the figure is money or a number of tickets, or which time zone sets the day. So the AI shows the figure as Universe gives it.
5. It lists the ticket types with `universe_list_ticket_types` and reads all pages. Each type has a name, a price, a capacity, a sold count, a state and a sales window. If a type has a capacity and a sold count, the AI shows how close the type is to its limit. Both values are optional, and the sold count is for the whole event. A type can also have a maximum number of tickets for each time slot. These tools do not give the number of tickets of one type that are left for one date.
6. To see the buyers of the orders that were created on one day, the AI can list the orders with the state PAID with `universe_list_orders`. It reads the creation time of each order and compares it in the time zone of the event. The state filter uses the state that an order has now, so an order that was paid and then changed is not in the list. The creation time is not always the time of the payment. The tool has no filter for the creation date, and its time filter is for the last change of an order. So the AI reads all pages, with up to 50 orders on each page. The orders contain the names and emails of the buyers.

Each Universe tool call that succeeds counts once toward your UsefulAPI plan, and each page is one call. The server tries to refund a failed call.

## Can it change my events or orders?

No. Every Universe tool on this server only reads data. No tool creates or changes an event, a ticket type, an order or an attendee, and no tool refunds an order. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `universe_usage_status` shows your usage and plan. `universe_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `universe_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `universe_request_feature` sends us a feature request. These tools do not change Universe data.

## What do I need?

A Universe account that hosts events, or that can manage the events of a host team. When you connect, you sign in with Universe and approve access.

See the [Universe setup steps](/universe/) for Claude, ChatGPT, Cursor and other MCP clients.
