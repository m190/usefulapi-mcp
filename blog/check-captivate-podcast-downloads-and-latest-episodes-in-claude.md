---
title: Check Captivate podcast downloads and new episodes in Claude
description: Ask Claude, ChatGPT or Cursor for the downloads of your Captivate podcast in the last 30 days, the top episodes, and how the newest episodes do.
date: 2026-12-08
products: captivate
---
You can ask Claude, ChatGPT or Cursor how your Captivate podcast did in the last 30 days. The AI reads the download analytics of the show for that date range, the top episodes that Captivate gives, and the downloads of your newest episodes. Add `https://captivate.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> How many downloads did my Captivate podcast get in the last 30 days? Show the top episodes and how my latest three episodes are doing.

You can also name one show, a different date range, or a number of episodes. You can ask for the month-by-month downloads too, to see the trend over the past year.

## What does the AI do, step by step?

1. It finds your shows with `captivate_list_user_shows`. This tool needs your Captivate user ID, the ID that Captivate shows next to your API key. If the AI does not have it yet, it asks you for it. If you have more than one show, the AI asks which show you mean, or reads each one.
2. It reads the download analytics of the show for your date range with `captivate_get_overview_analytics`, and turns on the option to include the top episodes. For a range such as "the last 30 days", the AI calculates the start and end dates and gives them to the tool as yyyy-mm-dd.
3. It reads the episodes of the show with `captivate_list_episodes`. Captivate sends the full episode list on each call, and the server gives 10 episodes per reply by default (you can ask for up to 100). The AI calls again with the next offset that the reply gives, until no next offset is left. If a reply is shortened, the AI asks for the same offset again with a smaller page size, so that it does not skip episodes. Scheduled episodes are in `captivate_list_scheduled_episodes`.
4. The AI does not assume an order. It keeps the episodes with the status Published, sorts them by publish date from newest to oldest, and takes the first three.
5. For each of these episodes, it reads the downloads from the publish date to today with `captivate_get_episode_overview_analytics`. Captivate's documentation shows downloads and unique listeners in this reply. If you want the all-time total of one episode, the AI uses `captivate_get_episode_total_analytics`.
6. If you ask for the trend, it reads the monthly downloads with `captivate_get_monthly_analytics`. The last month in the list can be the current month, which is not complete yet. To compare your 30 days with a usual period, the AI asks `captivate_get_average_analytics` for the average over 30-day intervals.
7. It shows the downloads of the show and the top episodes for the 30 days, as Captivate gives them. For up to three of the newest published episodes, it shows the title, the publish date and the downloads since that date. If a value is missing from a reply, the AI tells you.

The AI reports the numbers that Captivate gives. It does not explain why a number goes up or down.

Captivate data calls that succeed count toward your plan. The server tries to refund a failed call.

## Can it change my episodes in Captivate?

It can, if you ask. `captivate_update_episode` changes the text of an existing episode: the title, the shownotes, the Apple Podcasts summary and the subtitle. It sends only the fields that the AI gives, and the new text replaces the old text of each of these fields. It does not publish, delete or change the audio. No tool on this server creates or deletes an episode. The server tells the AI to ask you before it changes Captivate data, but the server itself does not ask. Your AI client can also ask you to approve each tool call; this depends on the client and its settings. When you connect, you can choose **Read only** instead of the default full access: the server then hides `captivate_update_episode` and refuses it.

The UsefulAPI account tools are separate, and they stay available with **Read only**. `captivate_usage_status` shows your usage and plan. `captivate_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `captivate_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `captivate_request_feature` sends us a feature request. These tools do not change Captivate data.

## What do I need?

Your Captivate user ID and API key. In the Captivate dashboard, click your name, open **My Account**, and then **API key**. When you connect, paste your user ID in the **Captivate user ID** field and your API key in the **Captivate API token** field.

See the [Captivate setup steps](/captivate/) for Claude, ChatGPT, Cursor and other MCP clients.
