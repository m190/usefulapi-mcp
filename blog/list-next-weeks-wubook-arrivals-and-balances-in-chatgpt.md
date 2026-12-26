---
title: List next week's WuBook arrivals and balances in ChatGPT
description: Ask ChatGPT, Claude or Cursor to list the arrivals in WuBook ZaK for the next days, with guest names, room types, totals and the amount still to pay.
date: 2027-01-16
products: wubook
---
You can ask ChatGPT, Claude or Cursor which guests arrive in the next days and which bookings still have a balance. The AI reads the reservations from WuBook ZaK, the property management system of WuBook, and compares the price with the recorded payment. Add `https://wubook.usefulapi.io/mcp` as a connector, then ask in plain words.

## Which prompt do I start with?

> List next week's arrivals in WuBook with guest name, room type, nights, total price and the amount still to pay.

You can also give exact dates, ask for departures, or ask for the bookings that were created yesterday.

## What does the AI do, step by step?

1. It reads the reservations with `wubook_list_reservations` and filters by arrival date. Give the first and the last date of the period. The tool can also filter by departure date or by creation date.
2. It reads all pages. One page has up to 32 reservations by default, and the AI can ask for 8, 16, 32 or 64. If the server shortens a long page, the AI must first read the rest of that page. Then it keeps the same dates and page size and asks for the next page, until the reply shows no next page. The order of the list is not guaranteed, so ask the AI to sort the result by arrival date.
3. It checks the status of each reservation, because the tool has no status filter. Ask the AI to show the status and to put bookings that are not confirmed in a separate list.
4. If a field is missing in the list, it opens the reservation with `wubook_get_reservation`. That reply has the total price, the recorded payment, and the dates, occupancy and guest ids of each room.
5. It counts the nights from the arrival and departure dates of each room. In a booking with more than one room, the dates can be different for each room.
6. It gets the names of the room types with `wubook_list_room_types`. If the reservation shows a physical room, `wubook_list_rooms` gives the name of that room. If it does not, you still have to assign a room.
7. It reads the names with `wubook_get_customer`, one call for each person. The person who made the booking and the guests in the room can be different people, so say which name you want. If you do not need names, say so, and the AI makes fewer calls.
8. It subtracts the recorded payment from the total price, once for each reservation. Ask it to show both amounts and the currency, not only the difference.

Each WuBook tool call that succeeds counts once toward your UsefulAPI plan. The server tries to refund a failed call.

## Is the balance always correct?

Not always. It is an estimate from the amounts in ZaK. If a guest paid through a booking site and nobody recorded the payment in ZaK, the balance is too high. The reply can also have taxes in a separate field, so ask the AI to show them separately. Check the reservation in ZaK before you ask a guest for money.

## Can I ask only about today?

Yes. `wubook_list_todays_reservations` reads the list of today's reservations from ZaK. It needs no dates. Ask the AI to group the list into arrivals, departures and guests who stay.

## Can the AI change my reservations or prices?

The steps above only read data. The server also has tools that change data in ZaK: `wubook_create_reservation`, `wubook_check_in`, `wubook_check_out`, `wubook_undo_check_in`, `wubook_undo_check_out` and `wubook_update_inventory`. These tools have no preview and no confirmation field: a valid call goes directly to ZaK. A change of prices or availability can also go to your connected booking sites.

If you only want lists and reports, choose **Read only** when you connect, because full access is the default. Read only hides the tools that change data in ZaK and refuses calls to them. With full access, your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `wubook_usage_status` shows your usage and plan. `wubook_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `wubook_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `wubook_request_feature` sends us a feature request. These tools do not change WuBook data.

## Which guest data does the AI see?

A guest record can have the name, address, contact details, birth data and billing details. The AI gets this data when it reads the record. By default, the server shows only how many identity documents are on file. The details of the documents need a separate option. If you do not want the AI to read guest records, tell it to use only the reservation codes. This is a request to the AI, not a block on the server, and the reservations still contain guest ids.

## What do I need?

A WuBook ZaK property with the Essentials Module, and a ZaK API key. If the API is not active for your account yet, first ask the WuBook staff to activate it. Then open **Settings → Configurations → ZaK API** in ZaK, generate the key, which starts with wb_, and turn on the API with the switch at the top right. Leave the list of allowed IP addresses empty, because it can block this server. When you connect, you paste the key on the UsefulAPI page. One key gives access to one property. The key for the older Wired interface of WuBook does not work here.

See the [WuBook setup steps](/wubook/) for ChatGPT, Claude, Cursor and other MCP clients.
