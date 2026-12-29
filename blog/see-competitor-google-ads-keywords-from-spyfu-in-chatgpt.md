---
title: See a competitor's Google Ads keywords from SpyFu in ChatGPT
description: Ask ChatGPT, Claude or Cursor which paid keywords SpyFu shows for a competitor, with estimated click costs and recorded ads, in small searches.
date: 2027-01-21
products: spyfu
---
You can ask ChatGPT, Claude or Cursor which keywords SpyFu has seen a competitor advertise on, the estimated cost of a click and what the recorded ads said. The AI reads the data from SpyFu and can put it in one table. Add `https://spyfu.usefulapi.io/mcp` as a connector and sign in, then ask in plain words.

## Which prompt do I start with?

> Show the 10 most successful paid keywords of competitor.com in SpyFu for the US, with search volume and cost per click. Then show 5 recent ads.

Write the domain without https. The country is the US if you do not name one. You can also ask for the new paid keywords, or leave out the keywords that SpyFu also shows for your own domain.

## What does the AI do, step by step?

1. If you do not know your competitors yet, it finds them with `spyfu_get_top_competitors`. Ask for the paid channel. By default, the tool combines paid and organic search.
2. It reads the paid keywords with `spyfu_get_ppc_keywords`. SpyFu has two lists: the most successful keywords and the new keywords. SpyFu decides what is in each list. The tool can leave out the keywords of another domain, such as yours.
3. For your own list of up to 20 keywords, `spyfu_get_keyword_information` gives the search volume, the difficulty and the estimated cost per click.
4. It reads the ads of the competitor with `spyfu_get_domain_ad_history`. You can ask only for ads about one keyword. To see the ads that SpyFu recorded for one keyword, and who ran them, it uses `spyfu_get_term_ad_history`.
5. To compare up to 20 domains, it uses `spyfu_get_bulk_domain_stats`. By default you get the latest month for each domain, with paid clicks and ad budget.
6. If you ask for a table, it puts the results together. Ask it to show the country and the month of the data, if SpyFu gives them.

## Does each search cost money at SpyFu?

Yes, it can. SpyFu charges for its API by the number of rows that it returns, and the price of a row depends on the type of data. Check the price of ad history at SpyFu before you ask for a long list. This is separate from your UsefulAPI plan.

For this reason, most lists in this server return 5 rows if you do not ask for more, and 100 rows at most in one call. Say how many rows you want, start small, and tell the AI to ask you before it reads more. If a long reply is shortened, the AI must read the same page again to get the rest, and SpyFu can charge for these rows again. `spyfu_get_api_usage` shows the rows and the cost of a month, in total, by day or by method. `spyfu_get_domain_stats_history` asks SpyFu for all months that it has, so use it only if you need them.

## How exact are the numbers?

The clicks, the budgets and the costs are estimates from SpyFu. They are not data from the Google Ads account of the competitor. Use them to compare domains and to find ideas, and check a keyword in your own Google Ads account before you spend money on it.

## Can the AI change my campaigns?

No. The tools that read SpyFu cannot change anything there, and the server has no connection to your Google Ads account.

A SpyFu tool call that succeeds normally counts once toward your UsefulAPI plan. If a call fails, the server tries to give the call back to your plan, but SpyFu can still charge for rows that it already returned. The UsefulAPI account tools are separate. `spyfu_usage_status` shows your usage and plan at UsefulAPI, not at SpyFu. `spyfu_upgrade` gives plan options or a payment link, and it can undo a planned cancellation, so that the plan renews again. `spyfu_cancel_subscription` requires confirmation. It ends each of your paid UsefulAPI subscriptions for SpyFu at the end of its paid period. `spyfu_request_feature` sends us a feature request.

## What do I need?

A SpyFu plan with API access, which is Pro + AI or Team/Agency. In SpyFu, open **Account Settings → API Usage** and copy the API ID and the Secret Key. Paste both on the UsefulAPI sign-in page when you connect, not in the chat.

See the [SpyFu setup steps](/spyfu/) for ChatGPT, Claude, Cursor and other MCP clients.
