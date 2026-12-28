---
title: Add Motion tasks from your meeting notes in Claude
description: Ask Claude, ChatGPT or Cursor to turn meeting notes into Motion tasks with due dates and durations, and to look for similar open tasks first.
date: 2027-01-18
products: motion
---
You can paste meeting notes into Claude, ChatGPT or Cursor and get the action items as tasks in Motion. The AI looks for similar open tasks, shows you the list, and creates the tasks that you approve. Motion can then place them in your calendar. Add `https://motion.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Turn these meeting notes into Motion tasks for me. Check for similar open tasks, then show me the list and wait for my OK.

Paste the notes under the prompt. You can also name the workspace or the project, a priority, or a label. For tasks that Motion must schedule, give a due date and a duration, for example "45 minutes, due Friday at 17:00". Also give your time zone.

## What does the AI do, step by step?

1. It finds the workspace with `motion_list_workspaces`. Each task belongs to one workspace, so say which one you mean if you have several. The reply also shows the statuses and the labels of each workspace.
2. If you name a project, it gets the project id with `motion_list_projects`.
3. It searches for similar tasks with `motion_list_tasks`. The name filter finds tasks whose name contains a text, in upper or lower case. Completed tasks are left out unless you ask for them. A long list comes in pages. If the server shortens a page and gives a continuation, the AI must read the rest of that page before it goes to the next page.
4. If the tasks are for you, it reads your user id with `motion_get_my_user`. If you want a special schedule, it reads the names with `motion_get_schedules`.
5. It shows you the list: the name, the workspace and the details of each new task, with the similar tasks that it found next to it. Then it waits for your OK. No match means only that these searches found nothing.
6. After your OK, it calls `motion_create_task` one time for each approved task. The same call can set the assignee, the due date and the duration. For a task that Motion must schedule, it also turns on auto-scheduling. Auto-scheduling needs a due date, and the status of the task must permit it. For a task of another person, Motion permits only the schedule Work Hours.
7. It tells you which tasks it created and which it could not confirm. It reads each task that Motion must schedule again with `motion_get_task` and shows the scheduled start and end, if Motion gives them. If Motion reports a scheduling issue, look at the task in Motion.

The base limit of Motion for individuals is 12 requests per minute. Teams can request a limit of up to 120. Ask the AI to create many tasks one after another, not at the same time. If Motion refuses a call with HTTP 429, wait for the time that the error shows, or about one minute if it shows none. Then ask the AI to continue with the tasks that are still missing.

## Can the AI make a task twice or change my other tasks?

The server does not check for duplicates. Each successful call of `motion_create_task` adds a new task, also when the same task exists. The search in step 3 lowers this risk, but it finds only names that contain the text. After an error, look in Motion or ask the AI to search again before you repeat a request.

The server can also change a task with `motion_update_task` and add a project with `motion_create_project`. It has no tool that deletes a task or a project. These write tools act when they are called and have no preview step, so the approval in the prompt is an instruction to the AI, not a lock. Your AI client can ask you to approve each tool call; this depends on the client and its settings. If you only want to read tasks, choose **Read only** when you connect: the server then hides the write tools on that connection and refuses calls to them.

A Motion tool call that succeeds normally counts once toward your UsefulAPI plan. The server tries to refund a failed call. The UsefulAPI account tools are separate. `motion_usage_status` shows your usage and plan. `motion_upgrade` gives plan options or a payment link, and it can undo a planned cancellation; you confirm a change from Pro to Pro+ on a Stripe page. `motion_cancel_subscription` requires confirmation. It ends each of your paid UsefulAPI subscriptions for Motion at the end of its paid period. `motion_request_feature` sends us a feature request. These tools do not change your Motion tasks.

## What do I need?

A Motion account and a Motion API key. Create the key in Motion under **Settings → API**. Motion shows the key only once, so copy it immediately. To create tasks, do not choose **Read only** when you connect.

See the [Motion setup steps](/motion/) for Claude, ChatGPT, Cursor and other MCP clients.
