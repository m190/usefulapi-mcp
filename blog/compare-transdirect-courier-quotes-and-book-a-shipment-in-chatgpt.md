---
title: Compare Transdirect courier quotes and book a shipment in ChatGPT
description: Ask ChatGPT for Transdirect courier quotes for a parcel, book the courier you choose after you approve the price, then get the label link and track it.
date: 2026-12-28
products: transdirect
---
You can ask ChatGPT to compare Transdirect courier quotes for a parcel and book the one you choose. ChatGPT gets the quotes and shows the prices. Approve the courier, price and payment method before you ask ChatGPT to book, and the tier if the quote has tiers. Then it gets the label link and tracks the shipment. Add `https://transdirect.usefulapi.io/mcp` as a connector to get started.

## Which prompt do I start with?

> Quote a 4 kg carton, 40x30x20 cm, from my warehouse to 2000 Sydney, residential. Show the three cheapest couriers.

Give your own pickup address if ChatGPT does not know it. You can also ask for the fastest courier, for a pickup date, or for tailgate service.

## How does ChatGPT book the shipment?

1. If an Australian suburb or postcode is not clear, ChatGPT checks it with `transdirect_search_locations`.
2. It gets the quotes with `transdirect_get_quotes`. Transdirect saves each successful quote request as a draft booking. A draft is not paid and not sent to a courier. The reply shows a price for each quote, and tiers where the courier has them. ChatGPT shows you the cheapest options. Sender and receiver each need an address type: business or residential.
3. You choose a courier. ChatGPT reads your saved payment methods with `transdirect_list_payment_methods`. You can also pay from your Transdirect credit account.
4. ChatGPT books with `transdirect_confirm_booking`. Transdirect then charges the saved card or PayPal account, or bills your credit account. It sends the booking to the courier after any review that the booking needs. The tool requires `confirm: true`, which ChatGPT must set only after you approve. Read the courier, price, payment method and any tier before you approve.
5. ChatGPT checks the booking with `transdirect_get_booking` and gets the label link with `transdirect_get_label_url` when the label is ready. If the booking went to the courier but the label is not ready, ask again a few minutes later. If the booking is held for review, check its status first. If Transdirect reports incomplete collection-point details, complete them, then try again. Anyone with the link can open the label PDF until the link expires, so share it only with the people who pack the parcel.
6. Later, ask ChatGPT where the parcel is. It uses `transdirect_track_shipment` with the Transdirect booking id, the connote or the courier tracking reference.

To see the bookings of the last week, ask ChatGPT to list them with `transdirect_list_bookings`. The list also shows the drafts that the quote requests made.

Each Transdirect data call that succeeds counts toward your plan. The server tries to refund a failed call.

## Can ChatGPT pay for a booking without me?

`transdirect_confirm_booking` pays for a booking, so approve each booking yourself. The tool refuses a call without `confirm: true`, but the AI sets that value: the server cannot know if you approved. Your AI client can ask you to approve each tool call; this depends on the client and its settings. The tool refuses the demo courier, which is only for tests. A quote request creates a draft booking but does not charge you. `transdirect_cancel_booking` asks Transdirect to cancel a booking. It also needs `confirm: true` and a reason. Transdirect applies its own refund and courier cancellation rules, and it can send the request to its support team. Choose **Read only** on the UsefulAPI sign-in page to hide the tools that quote, book or cancel.

The UsefulAPI account tools are separate. `transdirect_usage_status` shows your usage and plan. `transdirect_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `transdirect_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `transdirect_request_feature` sends us a feature request. These tools do not change Transdirect data.

## What do I need?

You need a Transdirect member account and a Custom API key. Create the key in Transdirect under **Settings → Integrations → Custom API → Connect**. To book, the account needs a saved payment method or a credit account.

Paste the key on the sign-in page that opens when you add the connector. [Transdirect setup for ChatGPT](/transdirect/)
