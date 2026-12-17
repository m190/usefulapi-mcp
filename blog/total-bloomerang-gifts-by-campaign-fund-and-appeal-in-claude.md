---
title: Total Bloomerang gifts by campaign, fund and appeal in Claude
description: Ask Claude or ChatGPT how much your nonprofit received in a period in Bloomerang, with totals by campaign, fund and appeal, and without counting pledges.
date: 2027-01-06
products: bloomerang
---
You can ask Claude or ChatGPT how much money your nonprofit received in a period, with totals for each Bloomerang campaign, fund and appeal. The AI reads the gifts of the period, and adds up the money received. It counts the payments on a pledge, not the pledge itself. Add `https://bloomerang.usefulapi.io/mcp` as a connector, then ask in plain words.

## Which prompt do I start with?

> How much did we receive in Bloomerang in December 2026? Show totals by campaign, fund and appeal, largest first.

You can also ask for a quarter or a year, for one campaign only, or for a comparison with the same month of last year. An older start date and more gifts need more calls.

## What does the AI do, step by step?

1. It reads the gifts with `bloomerang_list_transactions`, newest date first. It asks for the types donation, pledge payment and recurring donation payment. These are the types for gifts that came in. A pledge is a promise to give, and a recurring donation record is the schedule of the payments, so the AI leaves both out.
2. The tool has no filter for the gift date. So the AI reads page after page, skips the gifts after the period, and stops when it reaches a gift from before the first day. One page has 10 gifts, or up to 50 if the AI asks for more. If the server shortens a long reply, a note in the reply says so. Then the AI must ignore that reply and ask again from the same position with a smaller page size, so that it does not skip gifts or count them twice.
3. It reads the designations of each gift. One gift can be split over more than one designation, and each designation has its own amount, fund, campaign and appeal. The AI adds up the designations, not the total of the gift. It counts only the designations of the three types from step 1. If a designation has no campaign or no appeal, its amount goes in a row "none".
4. For the money received, it uses the Revenue value of each designation. Bloomerang sets this value to 0 if the gift was refunded. The gift keeps its original date. So a refund in January of a December gift lowers the total of December, not of January.
5. It makes one table for campaigns, one for funds and one for appeals. Each table shows the same money in a different way, so do not add the tables together.
6. To show campaigns, funds or appeals without gifts in the period, it reads the full lists with `bloomerang_list_campaigns`, `bloomerang_list_funds` and `bloomerang_list_appeals`. The campaign list also has the goal, the start date and the end date.

In-kind gifts are goods or services, not money. The gift types from step 1 can include them. They have the payment method InKind, so the AI must leave out the gifts with this method. Ask for a separate row if you want to see them.

Each Bloomerang tool call that succeeds counts once toward your UsefulAPI plan, and each page is one call. The server tries to refund a failed call. If the AI cannot finish the pages for the period, for example because you reached your plan limit, the totals are not complete. Ask it to tell you if that happens.

## Why is the total different from a Bloomerang report?

Bloomerang gives two values for a designation. Revenue is the money received. Raised is the amount that counts toward fundraising credit, and it can include pledges and change with soft credits. The total of a campaign in `bloomerang_list_campaigns` is a Raised total for the whole campaign, not for your period. So compare the result with a Bloomerang report of the money received, with the same dates and the same gift types.

## Can it change gifts or donor records?

No tool creates, changes, refunds or deletes a gift, and no tool deletes a donor. The steps above only read data.

Five tools write to Bloomerang. `bloomerang_create_constituent` and `bloomerang_update_constituent` add a donor or change a profile. `bloomerang_create_interaction`, `bloomerang_create_note` and `bloomerang_create_task` log an interaction (such as a call or an email), a note or a follow-up task. They save when they are called and show no preview first. When you connect, choose **Read only** on the UsefulAPI page to hide these tools and refuse calls to them. For this report, **Read only** is enough. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `bloomerang_usage_status` shows your usage and plan. `bloomerang_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `bloomerang_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `bloomerang_request_feature` sends us a feature request. These tools do not change Bloomerang data.

## What do I need?

A private API key from Bloomerang. Only an Administrator User can make one: click the **User icon**, then **Edit My User**, and generate the key. The key has the full rights of that user, so keep it like a password. When you connect, you paste it on the UsefulAPI page.

See the [Bloomerang setup steps](/bloomerang/) for Claude, ChatGPT, Cursor and other MCP clients.
