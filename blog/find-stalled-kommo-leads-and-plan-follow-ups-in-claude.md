---
title: Find stalled Kommo leads and plan follow-ups in Claude
description: Ask Claude, ChatGPT or Cursor to find open Kommo leads with no record update in two weeks and no open task, and to draft follow-up tasks.
date: 2026-12-11
products: kommo
---
You can ask Claude, ChatGPT or Cursor to find the open leads in one Kommo pipeline that have no open task and whose lead record has not changed for two weeks. The AI lists them with the stage, the owner and the value, and drafts a follow-up task for each. It saves the tasks that you approve. Add `https://kommo.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Find open leads in my Sales pipeline last updated 14 or more days ago with no open task. Draft a follow-up task for each.

You can name another pipeline, another number of days, or one owner. You can also ask the AI to read the notes of each lead before it drafts a task.

## What does the AI do, step by step?

1. It finds the pipeline and its stages with `kommo_list_pipelines`. One call gives up to 25 pipelines by default, so the AI asks for the next offset until it finds the pipeline that you named. Each stage has an id. Kommo gives the won stage the id 142 and the lost stage the id 143. Leads in these two stages are closed, so the AI leaves them out.
2. It lists the leads of that pipeline with `kommo_list_leads`. It filters by the pipeline id and by the update time: only leads whose record Kommo last updated 14 or more days ago. This is the update time of the lead record. Kommo keeps notes, messages and tasks apart from it, so a lead can have new notes or messages but an old update time. One call gives one page of up to 25 leads, so the AI asks for the next page with the same page size until Kommo has no more leads. If the server says that it shortened a reply, ask the AI to start again at page 1 with a smaller page size, so that it does not skip leads.
3. Each lead row has the name, the value, the stage, the owner id, the last update time, the tags and the custom fields. To show owner names instead of ids, the AI reads the users with `kommo_list_users`, page by page, until it finds the owner ids or reaches the end. Kommo gives the user list only to administrators. If the AI cannot match an owner, it shows the owner id.
4. For each lead, it checks for open tasks with `kommo_list_tasks`, filtered by the lead and by open tasks only. This is one call per lead. A lead with an open task is not stalled, so the AI leaves it out.
5. If you ask for it, it reads the notes of a lead with `kommo_list_notes`, for example comments and logged calls. The tool has no sort option, so to find the newest note, the AI reads the note pages and compares the creation dates.
6. It shows the list and a draft task for each lead: a text and a due date with a time. The prompt only drafts the tasks. To save them, tell the AI which tasks to save. It saves each one with `kommo_create_task`, linked to the lead. Each call that succeeds adds a new task, and the tool does not check for duplicates. If the AI is not sure that a task was saved, check the tasks of that lead in Kommo before it tries again.
7. If you ask, it gives a lead to another owner or moves it to another stage with `kommo_update_lead`.

Kommo data calls that succeed count toward your plan. The server tries to refund a failed call.

## Can it change leads in Kommo?

Yes, when the AI calls a write tool. Thirteen tools write to Kommo. `kommo_create_lead` and `kommo_update_lead` add and change leads: the name, the value, the pipeline, the stage and the owner. `kommo_create_contact`, `kommo_update_contact`, `kommo_create_company` and `kommo_update_company` add and change contacts and companies. `kommo_create_task` and `kommo_update_task` add and change tasks. `kommo_create_custom_field`, `kommo_update_custom_field`, `kommo_create_pipeline_stage` and `kommo_update_pipeline_stage` change the account setup. `kommo_close_conversation` asks Kommo to close a chat conversation. No tool deletes a lead, a contact, a company or a task. The descriptions of the contact, company, task and conversation tools tell the AI to ask you first, but the server itself does not ask. A write tool acts when the AI calls it. Your AI client can also ask you to approve each tool call; this depends on the client and its settings. When you connect, you can choose **Read only** instead of the default full access: the server then hides the write tools and refuses them.

The UsefulAPI account tools are separate, and they stay available with **Read only**. `kommo_usage_status` shows your usage and plan. `kommo_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `kommo_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `kommo_request_feature` sends us a feature request. These tools do not change Kommo data.

## What do I need?

Your Kommo account subdomain and a long-lived token. An account administrator creates the token in Kommo under **Settings**, **Integrations**: open a private integration, then **Keys and scopes**, **Generate long-lived token**. Choose an expiry date and copy the token when Kommo shows it.

See the [Kommo setup steps](/kommo/) for Claude, ChatGPT, Cursor and other MCP clients.
