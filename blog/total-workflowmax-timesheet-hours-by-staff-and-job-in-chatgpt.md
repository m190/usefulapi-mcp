---
title: Total WorkflowMAX timesheet hours by staff and job in ChatGPT
description: Ask ChatGPT, Claude or Cursor to total WorkflowMAX timesheets by staff member and job, split billable from non-billable hours, and find time without an invoice.
date: 2027-01-12
products: workflowmax
---
You can ask ChatGPT, Claude or Cursor to total the WorkflowMAX timesheets of a week or a month. The AI reads the time entries for the period, adds up the hours for each staff member and job, and shows billable time separately. Add `https://workflowmax.usefulapi.io/mcp` as a connector, then ask in plain words.

## Which prompt do I start with?

> Total last month's WorkflowMAX hours by staff member and job. Show billable and non-billable time separately.

You can also name one job, one staff member or other dates. To prepare invoices, ask for the billable time entries that have no invoice.

## What does the AI do, step by step?

1. It reads the time entries with `workflowmax_list_timesheets`, and filters by entry date. For last month, it uses the first and the last day of that month. The filter uses the date of the work, not the day on which someone typed the entry.
2. It reads all pages. WorkflowMAX returns 100 entries on a page by default, and the AI can ask for up to 500. The AI keeps the same filters and page size and asks for the next page until a successful reply has no entries. A total is complete only when the AI has read every page, so ask it to say if it stopped earlier.
3. For each pair of staff member and job, it adds up the total, the billable and the non-billable time. Each entry has the job, the job task, the staff member, the date and a billable flag, and it can have a note. The duration of an entry is in minutes, so the AI divides each sum by 60 to show hours.
4. If you name one staff member or one job, the AI looks for the name in the pages of `workflowmax_list_staff` or `workflowmax_list_jobs`, and filters the time entries by the id. If more than one record matches, tell the AI which one you mean. The staff list shows only active staff by default. To find a person who left, the AI sets the status filter to active and deleted staff. The time entries themselves also carry the names.
5. For time that is not on an invoice, the AI sets the invoice filter of the timesheet tool to the text `null`. An entry without an invoice is not always ready to bill: it can also be non-billable time, so the AI must check the billable flag too.
6. If a total looks wrong, the AI opens one entry with `workflowmax_get_timesheet`, or the job with `workflowmax_get_job`.

The list does not show whether a timesheet is approved, and this server has no tool for timesheet approvals. Check approvals in WorkflowMAX before you use the totals for payroll or invoices.

Each WorkflowMAX tool call that succeeds counts once toward your UsefulAPI plan, and each page is one call. The server tries to refund a failed call.

## Can it change my timesheets?

No. No tool on this server creates, changes or deletes a time entry or an invoice. Only one tool writes WorkflowMAX data: each successful call to `workflowmax_add_job_note` adds a new note to a job. The steps above do not use it. If you choose **Read only** when you connect, the server hides that tool and refuses calls to it. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `workflowmax_usage_status` shows your usage and plan. `workflowmax_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `workflowmax_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `workflowmax_request_feature` sends us a feature request. These tools do not change WorkflowMAX data.

## What do I need?

A WorkflowMAX user with the **Authorize 3rd Party Full Access** privilege in the organisation that you connect. When you connect, you sign in with WorkflowMAX, choose the organisation and approve access. You do not need an API key.

See the [WorkflowMAX setup steps](/workflowmax/) for ChatGPT, Claude, Cursor and other MCP clients.
