---
title: Review Clio matter tasks due this week in Claude
description: Ask Claude to group incomplete Clio Manage tasks by open matter and show the assignee, due date and priority for each task due in the next seven days.
date: 2026-12-26
products: clio
---
Before your weekly case review, ask Claude which tasks on open Clio Manage matters are due in the next seven days. You can scan the due dates, assignees and priorities by matter and see who owns each follow-up. Add `https://clio.usefulapi.io/mcp` as a custom connector in Claude to get started.

## Which prompt do I start with?

> Show incomplete Clio tasks due in the next seven days on open matters. Group by matter and list each task’s due date, assignee and priority.

For a shorter review, give Claude a matter number or ask it to show only high-priority tasks. To include overdue work, ask for a separate list of incomplete tasks with a due date before today.

## What does Claude check in Clio?

1. Claude uses `clio_list_tasks` to fetch incomplete tasks in the requested date range, including their linked matter, assignee, due date and priority. It follows the next page when Clio returns one.
2. With `clio_list_matters`, Claude checks which matters are open and matches them to the tasks by matter ID. It uses the matter number to label each group.
3. Claude sorts the tasks by due date within each matter. If Clio returns no assignee for a task, Claude can flag it for you to check in Clio.

## Can I keep the connection read-only?

Choose **Read only** on the UsefulAPI sign-in page to disable changes through this connection.

## What do I need to connect?

Sign in with a US-region Clio Manage account that can view the matters and tasks you want to review, then approve access in Clio. [Clio Manage regions](https://docs.developers.clio.com/handbook/getting-started/regions/)

[Connect Clio to Claude](/clio/)
