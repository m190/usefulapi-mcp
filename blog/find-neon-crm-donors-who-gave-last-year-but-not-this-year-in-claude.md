---
title: Find Neon CRM donors who gave last year but not this year in Claude
description: Ask Claude or ChatGPT which Neon CRM donors gave last year but not yet this year, with last year's total, and plan follow-up tasks for them.
date: 2026-12-14
products: neon-crm
---
You can ask Claude or ChatGPT to find the donors in your Neon CRM account who gave last year but have not given yet this year. The AI searches the donations of both years, compares the donor accounts and lists the donors who are missing this year, with what they gave last year. If you ask, it also drafts a follow-up task for each donor and logs the tasks that you tell it to save. Add `https://neon-crm.usefulapi.io/mcp` as a connector, then ask in plain words.

## Which prompt do I start with?

> Which Neon CRM donors gave last year but not this year? Show each donor's total for last year, largest first.

You can also name one campaign or one fund, or set a minimum total. At the end of the year, this list helps you plan year-end calls and letters.

## What does the AI do, step by step?

1. It reads the fields for donations with `neon_list_search_fields`: one call for the search fields (the filters and their operators) and one call for the output fields (the columns). Standard fields have names, and custom fields have numeric ids. The AI uses only the names and ids from these lists, because Neon refuses a search with a field that it does not know.
2. It searches the donations of last year with `neon_search`, with a date filter from January 1 to December 31 of last year. It asks for columns such as the account id, the account name, the amount and the date. One call gives one page of rows, 50 by default and up to 200 (the Neon limit for a search). The AI asks for the next page until it has all the rows. If the server says that it shortened a reply, the AI starts again at page 0 with a smaller page size, so that it does not skip rows.
3. It searches the donations of this year the same way, from January 1 to today. Neon allows only one donation search at a time, so the AI runs the two searches one after the other.
4. Neon's donation search can also return pledges, pledge payments and donations that failed or are not paid yet. Before it compares the years, the AI keeps only the gifts that were received, with the same type and status filters for both years. A failed gift this year must not take a donor off the list. If the fields do not show the difference, the AI tells you that the list is not complete.
5. It adds up last year's received gifts for each account id and leaves out each account with a received gift this year. It shows the remaining donors, sorted by last year's total.
6. If you ask about one donor, it opens the account with `neon_get_account` for the contact details, or the donation history with `neon_list_account_donations`.
7. If you want follow-up tasks, ask the AI to show the drafts first. For each task that you approve, it logs an activity with `neon_create_activity`, linked to the donor's account. An activity needs a status and a time zone from your Neon lists, so the AI reads them with `neon_list_properties`. The tool has no preview step: it saves the activity when the AI calls it. Each call that succeeds adds a new activity, and the tool does not check for duplicates.

Neon CRM data calls that succeed count toward your plan. Each page of a search is a separate call. The server tries to refund a failed call.

## Can it change donations in Neon CRM?

No. No tool creates, changes or deletes a donation, a membership, an event registration or a payment, and no tool deletes an account or an activity.

Four tools write to Neon CRM. `neon_create_account` adds an account with names, emails, a job title, an address, a phone number, a source and the do-not-solicit flag. `neon_update_account` changes the names, the emails, the job title and the do-not-solicit and email opt-out flags. `neon_create_activity` logs an activity, such as a call or a task that the subject and the note describe. `neon_update_activity` changes the subject, the note, the status and the priority of an activity. These tools act when the AI calls them. Your AI client can also ask you to approve each tool call; this depends on the client and its settings. When you connect, you can choose **Read only** instead of the default full access: the server then hides the write tools and refuses them.

The UsefulAPI account tools are separate. `neon_usage_status` shows your usage and plan. `neon_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `neon_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `neon_request_feature` sends us a feature request. These tools do not change Neon CRM data.

## What do I need?

Your Neon CRM organization ID and an API key. The organization ID is in Neon CRM under **Settings**, **Organization Profile**. For the API key, open **Settings**, **User Management**, then a user, and turn on **API Access**. The key has the permissions of that user. If you use a Neon CRM trial instance, choose **Trial instance** when you connect.

See the [Neon CRM setup steps](/neon-crm/) for Claude, ChatGPT, Cursor and other MCP clients.
