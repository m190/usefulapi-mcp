---
title: Log time and check weekly totals in Clockify from ChatGPT
description: Ask ChatGPT, Claude or Cursor to log your hours in Clockify from a short list, then show your tracked time of the week per project.
date: 2026-12-17
products: clockify
---
You can ask ChatGPT, Claude or Cursor to log your hours in Clockify from a short list that you type, then show your hours of the week per project. The AI matches each line to a project, shows you the entries, waits for your approval, logs the entries you approve, and runs a summary report for the week. Add `https://clockify.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Show me these Clockify entries, wait for my OK, then log them: Monday 9-12 Acme website, 13-17 Beta app. Then sum my hours this week by project.

You can add more days and lines. You can also add a description, a task or tags to a line, or mark a line as billable or not billable. For the totals, you can ask for your hours per client or per day instead of per project.

## What does the AI do, step by step?

1. It uses your active workspace, or your default workspace if there is no active one. If you have more than one workspace, it can list them with `clockify_list_workspaces` and ask which one to use. It reads your profile with `clockify_get_current_user` to get your user id, your time zone and the first day of your week. It uses the time zone to give each start and end time its offset from UTC.
2. It finds the project of each line with `clockify_list_projects`, filtered by name. If you name a task, it finds it in that project with `clockify_list_tasks`, and it finds tags with `clockify_list_tags`. A name filter can match more than one item, and one call gives one page, so the AI reads the next pages before it decides. If a name matches nothing or more than one item, the AI asks you. It does not create a project, a task or a tag unless you ask.
3. It looks for entries that you already have on those days with `clockify_list_time_entries`, filtered by start and end time, and reads every page. If the server shortens a page, the AI starts the list again at page 1 with a smaller page size, so that it does not skip entries. It marks the lines that look like an entry you already have. This check reduces duplicates but it can miss an entry, and the log tool itself does not check for duplicates.
4. It shows you the list: workspace, day, start, end, project, task, tags, description and billable. When you approve, it logs each entry with `clockify_create_time_entry`, one call per entry. The AI must give a start and an end time for each entry. Without an end time, the tool starts a running timer instead. After the last call, it tells you which entries it logged, which failed, and which you must check in Clockify because the answer was not clear.
5. If you do not set billable, the tool copies the billable setting of the project. If there is no project and no billable setting, Clockify saves the entry as not billable. Clockify documents billable time as a feature of its paid plans. If your workspace has required fields, Clockify can refuse an entry. The tool has no input for custom fields, so enter such entries in Clockify yourself.
6. It runs `clockify_summary_report` for your user id, from the first to the last day of the week, grouped by project. It uses the first day of the week from your profile, so the week does not always start on Monday. Without your user id, the report can include the time of other people that you can see. The report counts time in seconds, and the AI changes it to hours. The dates use your profile's time zone unless the AI gives another one. On Clockify's Free plan, one report covers 31 days or fewer.
7. If an entry is wrong and you approve the change, it changes the entry with `clockify_update_time_entry`, then runs the report again. Only the fields it gives change, but a new project without a new task removes the task. If the same entry is edited in the Clockify app at the same time, that edit can be lost.

Clockify limits how many API requests a workspace can make. A new workspace on the Free plan gets 30 requests per hour, and one log call can use up to three requests. A long list of entries can hit this limit. If a call fails with a rate-limit error or without a clear answer, wait. Then ask the AI to read the entries of those days again and to log only the approved entries that are still missing. Each Clockify tool call that succeeds counts once toward your UsefulAPI plan, separately from Clockify's request limit. The server tries to refund a failed call.

## Can it change my Clockify data without my approval?

The prompt above tells the AI to wait for your OK before it logs anything. That is an instruction to the AI. The tools themselves do not enforce a separate preview step: a write tool acts when it is called.

The server has ten tools that write Clockify data. `clockify_create_time_entry` logs time or starts a timer, and `clockify_stop_timer` stops a running timer. `clockify_update_time_entry` changes an entry. `clockify_delete_time_entry` deletes one entry, and the server has no tool to undo this. `clockify_create_project`, `clockify_create_task`, `clockify_create_client` and `clockify_create_tag` add a project, a task, a client or a tag. `clockify_create_time_off_request` asks for whole days off under a time-off policy. `clockify_set_time_off_request_status` approves or rejects a request if you have that permission in Clockify. If you choose **Read only** when you connect, the server hides these ten tools on that connection and refuses calls to them. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `clockify_usage_status` shows your usage and plan. `clockify_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `clockify_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `clockify_request_feature` sends us a feature request. These tools do not change Clockify data.

## What do I need?

A Clockify API key and the data region of your workspace. Make the key in Clockify under **Profile settings**, **Advanced**, **Manage API keys**, **Generate new**. The key acts with your permissions in each workspace. The region is shown in your workspace settings, and **Global** is the default. When you connect, you paste the key, choose the region, and choose **Full access** or **Read only**. To log time, choose **Full access**. A regional workspace on its own subdomain also needs that subdomain.

See the [Clockify setup steps](/clockify/) for ChatGPT, Claude, Cursor and other MCP clients.
