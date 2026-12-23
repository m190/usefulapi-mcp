---
title: Review last week's Mindbody sales and no-shows in Claude
description: Ask Claude, ChatGPT or Cursor to total a week of Mindbody sales by location and count completed, cancelled and no-show appointments by staff member.
date: 2027-01-13
products: mindbody
---
You can ask Claude, ChatGPT or Cursor for a weekly review of your Mindbody business. The AI reads the sales and the appointments of the week. Then it totals the sales by location and counts the no-shows and cancellations of each staff member. Add `https://mindbody.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Review last week in Mindbody: total sales by location, then appointments by staff member with completed, cancelled and no-show counts.

You can also name one location, one staff member or other dates. For a comparison, ask for the same numbers for the week before.

## What does the AI do, step by step?

1. It reads the names of your locations with `mindbody_list_locations`. Sales and appointments can carry a location id, so the AI needs this list to show names. A record without a location goes in a separate group.
2. It reads the sales with `mindbody_list_sales`, for the first day through the last one. The start filter means "after this time", so the AI starts just before midnight and drops any sale from the day before. The end filter means "before this time", so the AI sets it to midnight after the last day. A sale can have the date, the client id, the location id, the purchased items and the payments.
3. It adds up the total amount of the purchased items for each location. This amount is after discounts and can include tax. A returned item can have a "returned" flag, and a product can have a negative quantity. Ask the AI to show returned items on a separate line and not to mix them into the total.
4. It reads the appointments of the same days with `mindbody_list_staff_appointments`. Without dates, this tool returns only the appointments of today, so the AI must send both dates.
5. It groups the appointments by staff member and status. Mindbody has separate statuses for completed, no-show, cancelled and late-cancelled appointments. If a past appointment still has the status booked or confirmed, ask the AI to list it: perhaps nobody updated it.
6. If an appointment has only a staff id, the AI finds the name with `mindbody_list_staff`.

The prompt counts appointments, not classes. For class attendance, the AI reads the classes with `mindbody_list_classes` and the visits of one class with `mindbody_get_class_visits`.

## How do I know that the totals are complete?

Mindbody returns 100 records on a page by default, and the AI can ask for up to 200. A reply can also give the total number of results. The AI must read page after page until it has all of them. Ask it to show how many sales and appointments it read, and the total from Mindbody if the reply has one.

A page with many details can be too long for one reply. Then the server shortens it, says so, and usually gives the exact start position for the next call. The AI must continue from that position, or it misses records. If the reply gives no position, the AI must ask again with a smaller page size. If one record is still too long, the AI must say that the total is incomplete. For a busy week, tell the AI to read one day at a time.

Compare the first result with a report in Mindbody. The AI adds up the sales itself, so its total can differ from a Mindbody report that treats tax, returns or account payments in another way.

## Which staff member made each sale?

Do not use this review for commissions. A sale can have the id of a sales representative, but it does not say who delivered the service. An appointment has the staff member, but not the price that the client paid. Use the payroll reports in Mindbody for pay.

## Can it change my bookings or clients?

The review above only reads data. Other tools on this server can write: they book a client into a class, book or update an appointment, and add or update a client. They save at once, unless the AI sets the test option. With this option, Mindbody checks the request and saves nothing. No tool charges a card or cancels an appointment.

When you connect, you choose **Full access** or **Read only** on the UsefulAPI page. For a weekly review, **Read only** is enough. It hides the write tools on that connection and refuses calls to them. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `mindbody_usage_status` shows your usage and plan. `mindbody_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `mindbody_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `mindbody_request_feature` sends us a feature request. These tools do not change Mindbody data.

## What do I need?

You need a Mindbody developer API key and the site ID of your business. The site must also activate the integration for your API key. The staff login is optional on the connection page. Add it for this review, because Mindbody can refuse business data without it. The staff user must have permission to see sales and appointments.

One connection reads one site. If your business has several Mindbody site IDs, connect each one separately. Each site has its own usage and its own UsefulAPI plan. The staff login is part of the account: if you connect the same site with another staff user, or without one, that connection has its own usage and plan. Several locations under one site ID need only one connection.

Each tool call that succeeds counts once toward your UsefulAPI plan, and each page is one call. The server tries to refund a failed call. Mindbody also meters the API calls of your developer account and can bill you for them.

See the [Mindbody setup steps](/mindbody/) for Claude, ChatGPT, Cursor and other MCP clients.
