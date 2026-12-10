---
title: Rank Spreaker episodes by plays and downloads in Cursor
description: Ask Cursor, Claude or ChatGPT which episodes of your Spreaker show got the most plays and downloads in a date range, compared with the period before.
date: 2026-12-23
products: spreaker
---
You can ask Cursor, Claude or ChatGPT which episodes of your Spreaker show did best last month. The AI reads the plays and downloads of each episode between two dates, ranks the episodes and compares them with the period before. Add `https://spreaker.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Rank the episodes of my Spreaker show by plays and downloads for November 2026. Compare each episode with October 2026 and show the top 10.

You can also ask for a week, a quarter or a custom date range. If you have more than one show, give the show name. To see how one episode grew over time, add "and show the weekly plays of the top episode".

## What does the AI do, step by step?

1. It finds your shows with `spreaker_list_shows`. If the AI gives no user and no filter, the tool lists the shows that the signed-in account owns, drafts included. If you have more than one show, the AI picks the show that you named, or asks you.
2. It reads the totals of each episode with `spreaker_get_episode_totals` for the first period. It gives the show, a start date and an end date. Spreaker counts both dates in the period. Each row has the episode, its plays (live and on demand) and its downloads. Spreaker gives up to 100 rows per page, and 50 if the AI gives no page size. If a reply has a link to the next page, the AI calls the tool again with the offset from that link. It stops when a reply has no next page link.
3. It reads the second period in the same way, and matches the rows by episode id.
4. It ranks the episodes by plays and downloads in the first period, and shows the change from the second period. If an episode has no row in the second period, the AI marks the comparison as not available. If you want one number per episode, tell the AI if it must add plays and downloads, or rank by one of them.
5. If you ask for the weekly plays of one episode, the AI calls `spreaker_get_play_statistics` with the scope episode and the group week. Spreaker starts each week on a Sunday.

To get more detail, ask for `spreaker_get_audience_statistics`. It shows where the plays and downloads of a show or an episode came from, by source, device or operating system. Countries are available only for a whole show.

Spreaker follows the IAB podcast measurement guidelines. In general, its statistics count a listen only after one minute. For an episode shorter than one minute, a complete listen can count. So the numbers can be lower than the raw hits in other tools.

If Spreaker refuses a call with HTTP 429, Spreaker blocks calls for a short time and gives no wait time. Wait until the block ends, then ask the AI to continue with the same page.

Each Spreaker tool call that succeeds counts once toward your UsefulAPI plan. Each page of episode totals is one call, and each period needs its own pages. The server tries to refund a failed call.

## Can it change my Spreaker data?

The prompt above only reads your data. The server has one tool that changes Spreaker data. `spreaker_update_episode` changes the title, description, tags, visibility, explicit flag or download setting of an episode that you own. It changes only the fields that the AI sends. If the visibility becomes limited, Spreaker makes a sharing link for the episode. If the AI sets the visibility of a published episode to public, everyone can find and play it. The tool does not change the audio, and no tool deletes an episode or a show. A write tool acts when it is called. If you want to approve a new title or description first, ask the AI to write the draft in the chat. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `spreaker_usage_status` shows your usage and plan. `spreaker_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `spreaker_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `spreaker_request_feature` sends us a feature request. These tools do not change Spreaker data.

## What do I need?

Sign in with the Spreaker account that owns the show, so that the AI finds the show in the show list of that account. When you connect, you sign in with Spreaker and approve access on the Spreaker page. You do not copy an API key. On the UsefulAPI page, you also choose **Full access** or **Read only** for this connection. For this review, **Read only** is enough. With **Read only**, the server hides the write tool on that connection and refuses calls to it.

See the [Spreaker setup steps](/spreaker/) for Cursor, Claude, ChatGPT and other MCP clients.
