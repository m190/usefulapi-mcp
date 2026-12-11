---
title: Review Propstack deals and upcoming viewings in Claude
description: Use Claude to check which Propstack deals in your sales pipeline have a viewing in the next seven days and flag the ones to follow up on.
date: 2026-12-24
products: propstack
---
Before your weekly sales meeting, ask Claude to show which Propstack deals in your viewing stage have a viewing on the calendar. You can get one row per deal with the contact, the property and the next matched viewing. Add `https://propstack.usefulapi.io/mcp` as a connector to get started.

## Which prompt do I start with?

> Show Propstack deals in our viewing stage. For each, list the contact, property and next viewing in the next seven days. Flag deals without a match.

Use the stage name your team has set up in Propstack. If you have separate sales and lettings pipelines, name the pipeline too. You can ask Claude to show a particular broker’s deals or to use your office’s time zone.

## What does Claude check in Propstack?

1. Claude reads your pipeline and stage names with `propstack_list_deal_pipelines`. It uses the matching IDs to find deals in the stage you named.
2. With `propstack_list_deals`, Claude can request the linked contact and property in each row. It follows the next page when Propstack returns one.
3. Claude uses `propstack_list_events` to read calendar appointments in the next seven days. The calendar also contains other kinds of appointments, so Claude looks for viewings it can identify from the event title and matches them to deals by contact and property IDs. It leaves out cancelled events.
4. Claude shows the earliest matching viewing for each deal, with its start time. It can flag deals with no match in the chosen window and mark appointments with missing links or unclear titles for you to check in Propstack.

## Can I keep the connection read-only?

Choose **Read only** on the UsefulAPI sign-in page to use this workflow with writes disabled. The connector also supports creating and updating Propstack contacts, tasks and deals with full access. For this review, Claude only needs the three read tools above.

## What do I need to connect?

Ask your Propstack admin for a V1 API key with permission to read deal pipelines, deals and calendar appointments. Your admin can manage API keys and their permissions under **Verwaltung → API-Schlüssel**. [Propstack API documentation](https://docs.propstack.de/)

Paste the key on the sign-in page that opens when you add the connector. [Propstack setup for Claude](/propstack/)
