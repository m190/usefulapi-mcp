---
title: Review tomorrow’s SmartMoving crew assignments in ChatGPT
description: Pull tomorrow’s assigned SmartMoving jobs for one branch into ChatGPT and list the crew members on each job for your dispatch handoff.
date: 2026-12-25
products: smartmoving
---
Before a dispatch handoff, ask ChatGPT for tomorrow’s SmartMoving jobs assigned to crew members at your branch. You can get one row per job with the people assigned to it, even when the job appears on several crew members’ lists. Add `https://smartmoving.usefulapi.io/mcp` as a connector to get started.

## Which prompt do I start with?

> Show tomorrow’s assigned SmartMoving jobs for our Austin branch. List each job once, with its assigned crew members. Flag any crew schedules you couldn’t read.

Replace Austin with your branch name. Use an exact service date if your team works across time zones. For a smaller handoff, name the crew members whose assignments you want to review.

## How does ChatGPT put the dispatch list together?

1. ChatGPT finds the branch with `smartmoving_list_branches` and uses its ID with `smartmoving_list_crew_members` to look up the people at that branch.
2. It calls `smartmoving_list_crew_member_jobs` for each selected person. It uses the same service date for the start and end of the range and reads the remaining pages of each list.
3. It groups matching rows by job ID and lists the crew members whose schedules contain each job. It flags any schedules the connector couldn’t read. This view covers assignments for the crew members it checked. Use the SmartMoving dispatch board to review unassigned jobs.
4. If you have SmartMoving’s Premium API tier, you can also ask for arrival windows, addresses and job status. ChatGPT can use `smartmoving_get_job` when it has both the job ID and the opportunity ID. The branch, crew and assignment lists work with SmartMoving’s Basic API tier.

## Can I keep the connection read-only?

Choose **Read only** on the UsefulAPI sign-in page to use this workflow with writes disabled. The connector also supports creating customers, leads and follow-ups when you use full access with SmartMoving’s Premium API tier.

## What do I need to connect?

You need a SmartMoving Open API key. Under **Settings → Integrations → Integration Library**, find the **SmartMoving API** card and choose **Manage**. Turn on access in the **API** tab to see your key. [SmartMoving Open API guide](https://help.smartmoving.com/en/articles/9739804-smartmoving-s-open-api)

Paste the key on the sign-in page that opens when you add the connector. [SmartMoving setup for ChatGPT](/smartmoving/)
