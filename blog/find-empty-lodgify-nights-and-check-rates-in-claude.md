---
title: Find empty Lodgify nights and check their rates in Claude
description: Ask Claude, ChatGPT or Cursor which nights are still free in Lodgify, and see the nightly rates and the minimum stay for each open gap.
date: 2027-01-24
products: lodgify
---
You can ask Claude, ChatGPT or Cursor which nights are still free in your Lodgify rentals, and which rate and minimum stay you set for them. The AI reads the availability calendar and the rate calendar, and puts them in one table. It cannot change anything in Lodgify. Add `https://lodgify.usefulapi.io/mcp` as a connector, sign in and turn the connector on in your chat. Then ask in plain words.

## Which prompt do I start with?

> Which nights are free at Beach House from February 1 to 28? Show each gap with the nightly rates and the minimum stay.

Use the name of your property and exact dates. You can also name more than one property, or ask only for weekends.

## What does the AI do, step by step?

1. It finds the property with `lodgify_list_properties`. The list has up to 50 properties on a page. If your property is missing, the AI must first read the rest of a shortened page and then the next page.
2. It finds the room types with `lodgify_list_rooms`. Lodgify says that most rentals have only one room type. The reply also shows how many units of each room type you have.
3. It reads the calendar with `lodgify_get_room_availability`, one call for each room type. Lodgify returns periods with a start date, an end date and the number of available units. A period can also have the ids of bookings, of a closed period and of channel calendars. Ask for the booking status if you want to see it.
4. It reads the rates of the same dates with `lodgify_get_nightly_rates`, also one call for each room type. For each date that Lodgify returns, the reply has a list of prices, each with its minimum and maximum stay. It also has the settings of the property, such as the currency, the fees and the days that you keep free between bookings.
5. It puts the two calendars together: each gap, its number of nights, and the prices and minimum stay of each night.

For many properties, ask for one month or one group of properties at a time. If a calendar reply is shortened, ask the AI to read the rest of it, or to use a shorter date range.

## Which gaps do I look at first?

- **A gap that is shorter than the minimum stay.** For example, three free nights with a minimum stay of five. Ask: "Which gaps are shorter than the minimum stay?" You can then decide if you want to change the minimum stay in Lodgify.
- **Closed periods next to a gap.** Nights can be blocked by a closed period and not by a booking. Ask the AI to list closed periods separately from bookings and channel calendars.
- **A date with more than one price.** The prices can have different minimum and maximum stays. Ask the AI to show all prices of that date, not only the first one.
- **A date with the default rate.** Lodgify marks the dates that use the default rate. Ask for a list of them if you want to review these rates.

## What does a guest pay for a gap?

The nightly rate is not always the total. Fees, taxes and promotions can change it. Give the AI the property, the dates and the number of adults, and it asks Lodgify for a price with `lodgify_get_quote`, for one room type at a time. The reply shows the totals with and without VAT and the price items. A quote does not create a booking.

The tool accepts adults, pets and a promotion code. It has no field for children or for optional extras, so check these stays in Lodgify.

## What do I check before I change a price?

- **The last night:** the AI can count one night too many or too few at the start or the end of a gap. Compare one gap with your Lodgify calendar first.
- **More than one unit:** if a room type has several units, a free night means that at least one unit is free. It does not prove that the same unit is free for the full gap. Check longer stays in Lodgify.
- **Booking sites:** the rates come from Lodgify. Look at the booking site itself to see the price that a guest sees there.

## Can the AI change my prices or bookings?

No. All tools that use your Lodgify data are read-only. You change rates, the minimum stay and bookings in Lodgify.

The Lodgify API key itself has read and write rights, so keep it private. Paste it only on the UsefulAPI sign-in page, not in the chat.

If you ask about bookings, the AI can use `lodgify_list_bookings` or `lodgify_get_booking`. These replies can contain the name, the email and the phone number of a guest. The steps above do not need them.

A Lodgify tool call that succeeds normally counts once toward your UsefulAPI plan. If a call fails, the server tries to give the call back to your plan.

The UsefulAPI account tools are separate. `lodgify_usage_status` shows your usage and plan. `lodgify_upgrade` gives plan options or a payment link, and it can undo a planned cancellation. `lodgify_cancel_subscription` needs a confirmation value from the AI. It ends each of your paid UsefulAPI subscriptions for Lodgify at the end of its paid period. `lodgify_request_feature` sends us a feature request. These tools do not change your Lodgify data.

## What do I need?

A Lodgify account and its public API key. You find the key in Lodgify under **Settings → Public API**.

See the [Lodgify setup steps](/lodgify/) for Claude, ChatGPT, Cursor and other MCP clients.
