---
title: Track a batch of parcels with 17TRACK in Claude
description: Paste tracking numbers into Claude, ChatGPT or Cursor. The AI registers them in 17TRACK and later shows which parcels have a problem.
date: 2026-12-11
products: 17track
---
You can paste a list of tracking numbers into Claude, ChatGPT or Cursor and track them with your 17TRACK account. The AI registers the numbers, reads the carrier events, and later shows which parcels are delivered, on the way, or have a problem. Add `https://17track.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Track these parcels in 17TRACK and tag each one with its order number. Show me the list and wait for my OK before you register them.

Paste the tracking numbers and their order numbers under the prompt. This prompt needs the default full access. A few days later, ask the follow-up question. It works with **Read only** too:

> Which of my 17TRACK parcels have a problem?

## What does the AI do, step by step?

1. It checks your 17TRACK quota with `track17_get_quota`. Each number that 17TRACK accepts uses 1 quota from your 17TRACK account. The reply also shows the daily registration limit, if your account has one.
2. It shows you the numbers and the tags, and waits for your OK, as the prompt asks. The register tool has no approval step of its own.
3. It registers the numbers with `track17_register_numbers`, up to 10 numbers per call. If the AI gives no carrier code, 17TRACK tries to detect the carrier. The tag is your own label, for example the order number. The reply lists the accepted and the rejected numbers. A rejected number uses no quota, and the AI tells you the reason that 17TRACK gives.
4. It reads the tracking details of the accepted numbers with `track17_get_tracking`, up to 10 numbers per call. The reply can have the status, the sub-status, the carrier events with time and location, and the estimated delivery. The data depends on what the carrier gives. If a reply is shortened, the AI asks again for fewer numbers. This call uses no quota. 17TRACK then checks registered numbers itself on a schedule. If a number has no events yet, ask again later.
5. For the follow-up question, it searches all numbers registered on your account with `track17_list_tracking_numbers`. This tool filters by one main status per call. So the AI searches each status that can show a problem: Exception, DeliveryFailure, NotFound (no tracking information yet) and Expired. Each reply has up to 40 numbers. The AI gives the next page number from the reply, with the same filters, until no next page is left. If a reply is shortened, the AI first narrows the search, for example by registration date, so that it does not skip numbers. This uses no quota.
6. It shows each parcel with its tracking number, carrier and status, and the tag and latest event when they are there. For more detail on one parcel, it reads the events with `track17_get_tracking`.

To check only one batch, paste its numbers again: the list tool can filter by up to 200 numbers. The main status does not show everything. For example, a parcel in transit can have a sub-status that needs your action, so ask the AI to read the details of parcels that worry you.

If 17TRACK picked the wrong carrier for a number, the AI can set the correct carrier with `track17_change_carrier`, if you ask. A number can change carrier at most 5 times, and 17TRACK can charge a successful change as one shipment.

17TRACK data calls that succeed count toward your plan. The server tries to refund a failed call.

## Does it use my 17TRACK quota or change my numbers?

`track17_register_numbers` uses 1 quota for each accepted number. `track17_realtime_lookup` uses 1 quota for each call: it checks one number at the carrier without registering it, with carrier data that can be up to 3 hours old. A carrier change can also be charged, as shown above. Reading tracking details and searching your numbers use no quota. The server does not turn on 17TRACK e-mail notifications.

The other write tools change your registered numbers when you ask. `track17_change_tag` replaces the tag of a number. `track17_stop_tracking` stops tracking and does not refund quota. `track17_retrack` restarts a stopped number, but only once in the life of each number. The server tells the AI to ask you before it changes 17TRACK data, but the server itself does not ask. Your AI client can also ask you to approve each tool call; this depends on the client and its settings. When you connect, you can choose **Read only** instead of the default full access: the server then hides and refuses the tools that register numbers, do a real-time lookup or change registered numbers. You can still search your registered numbers and read their tracking details.

The UsefulAPI account tools are separate, and they stay available with **Read only**. `track17_usage_status` shows your usage and plan. `track17_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `track17_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `track17_request_feature` sends us a feature request. These tools do not change 17TRACK data.

## What do I need?

A 17TRACK API account and its Security Key. In the 17TRACK API dashboard, open **Settings** and copy the **Security Key**. Do not turn on an IP whitelist for this key, because the hosted server has no fixed IP address. When you connect, paste the key in the **17TRACK Security Key** field.

See the [17TRACK setup steps](/17track/) for Claude, ChatGPT, Cursor and other MCP clients.
