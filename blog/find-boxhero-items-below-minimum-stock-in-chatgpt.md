---
title: Find BoxHero items below minimum stock in ChatGPT
description: Ask ChatGPT to read your BoxHero items with stock per location and list the items whose quantity is below their Minimum Stock value.
date: 2026-12-27
products: boxhero
---
Before you reorder, ask ChatGPT which BoxHero items are below their minimum stock. ChatGPT reads every item with its stock at each location and compares the total with the item's minimum stock value. Add `https://boxhero.usefulapi.io/mcp` as a connector to get started.

## Which prompt do I start with?

> Which BoxHero items are below their Minimum Stock? Show stock per location and how many units each item is short.

Use the name of your own minimum-stock attribute if it is different. You can also ask for one location only, or for the items that are out of stock everywhere.

## How does ChatGPT find the low items?

1. ChatGPT reads your locations with `boxhero_list_locations` to turn location ids into names.
2. It reads your custom item attributes with `boxhero_list_item_attributes` and finds the number attribute for minimum stock. BoxHero has no fixed minimum-stock field in its API. The check works only when your team keeps this value in a custom number attribute.
3. It reads all items with `boxhero_list_items`. Ask for pages of 100: the tool returns 25 items per page if the AI does not set a size. ChatGPT passes the next cursor from each reply until no next page is left. If the server says it shortened a reply, ask ChatGPT to read that page again with the same cursor and a smaller page size. The next cursor of a shortened reply can skip items. If an item shows no minimum stock value after a shortened reply, ask ChatGPT to open it with `boxhero_get_item`.
4. For each item, it compares the total quantity with the minimum stock value and lists the items below it, with the shortfall. The per-location breakdown shows only locations where the item has stock, so a missing active location means zero there. Items with no minimum stock value cannot be checked, and ChatGPT lists them separately.

For a check of one location, ChatGPT can still read all items and look at that location's quantity. Do not let it filter the list by location: BoxHero then leaves out items with no stock at that location, which are the items you most need to see.

BoxHero limits API requests per team, and all of the team's tokens share the limit. If BoxHero refuses a request because of the rate limit, wait for the time in the error message, or about a minute if it gives none. Then ask ChatGPT to continue.

Each BoxHero data call that succeeds counts toward your plan. The server tries to refund a failed call.

## Can ChatGPT change my stock?

This workflow only reads data. The connector can also write to BoxHero. `boxhero_record_stock_transaction` records a stock in, stock out, move or adjustment. It saves when it is called, and each call records a new movement, so ask ChatGPT to show you the movement first. An adjustment adds or removes the quantity you give; it does not set a new stock level. `boxhero_update_stock_transaction` corrects an existing movement; it saves only with `confirm: true`, and the AI can show you a preview without it. New item lines replace all lines of the movement. `boxhero_create_item` can also set the starting stock of a new item. If it reports an error, check whether the item exists before you try again. `boxhero_update_item` can change or remove custom attribute values, including your minimum stock value. Other tools create or update locations, suppliers and customers. No tool deletes an item, a location, a supplier, a customer or a movement. Your AI client can ask you to approve each tool call; this depends on the client and its settings. Choose **Read only** on the UsefulAPI sign-in page to hide the write tools.

The UsefulAPI account tools are separate. `boxhero_usage_status` shows your usage and plan. `boxhero_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `boxhero_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `boxhero_request_feature` sends us a feature request. These tools do not change BoxHero data.

## What do I need?

You need a BoxHero API token from an admin. Create it in BoxHero under **Settings → Integrations**. A token is tied to one team and gives access to all of that team's data. The item, location and stock tools work only for teams in Location mode.

Paste the token on the sign-in page that opens when you add the connector. [BoxHero setup for ChatGPT](/boxhero/)
