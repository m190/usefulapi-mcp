---
title: Compare planned and worked hours in Tamigo in Claude
description: Ask Claude, ChatGPT or Cursor to compare the planned rota with the worked hours in Tamigo per employee, before you run payroll.
date: 2026-12-07
products: tamigo
---
You can ask Claude, ChatGPT or Cursor to compare the planned hours with the worked hours in Tamigo, per employee and day. The AI reads the shifts for a date range, puts the planned rota next to the timesheet, and lists the differences that you want to check before payroll. Add `https://tamigo.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Compare planned and worked hours per employee in Tamigo for last week. Who worked more or less than planned?

You can also name one department, a different date range, or a minimum difference in hours. You can ask for the original rota too, to see how the planned rota changed.

## What does the AI do, step by step?

1. If you name a department, it finds the department id with `tamigo_list_departments`, and reads the next replies if the department is not in the first one. For a parent department, it asks that tool to include parent departments. Without a department, the AI reads the shifts of all departments.
2. It reads the shifts for your date range with `tamigo_list_shifts`. Each row is one employee on one day, with the original rota, the planned (current) rota and the worked hours from the timesheet, and the department, the email and the wage number when Tamigo has them. The values are in hours. A reply has up to 200 rows by default (you can ask for up to 1,000), and a large reply can have fewer. The AI must call again with the offset that the reply gives, until no offset is left. If Tamigo's reply is too large, the AI reads one department or a shorter date range at a time. If a reply warns that a record was cut, the cut fields are not available through this tool.
3. If it needs the names of the employees, it reads them with `tamigo_list_employees`.
4. For each employee, it adds up the planned hours and the worked hours of the period, and shows worked minus planned. It lists the days that make the difference, for example worked hours on a day with no planned shift, or a planned shift with no worked hours. The AI should show a value that Tamigo does not give as missing, not as zero.
5. If you ask, it also compares the original rota that Tamigo gives with the planned rota. This shows the net change on each day, not each edit.
6. If you ask about one difference, it reads the absences that overlap the same dates with `tamigo_list_absences` and matches them by employee and date. Each absence has its type, its start and end, and whether the leave request is approved or rejected. An absence is context only: the reply does not link it to a shift.
7. If you ask to compare the hours with the contract, it reads the contract hours with `tamigo_list_employee_details`. A reply has up to 50 employees by default (you can ask for up to 500). The AI continues with the page and the offset that each reply gives, until no next page is left. The server removes the known bank-account and ID-number fields from these records.

The AI compares the numbers. It does not decide which hours are correct. Tamigo and your payroll rules decide what is paid.

Tamigo data calls that succeed count toward your plan. The server tries to refund a failed call.

## Can it change hours in Tamigo?

It can, if you ask. `tamigo_register_attendance` sends check-in and check-out times to the timesheet, so it can change worked hours and payroll. A second call does not undo the first one. `tamigo_upload_daily_revenue` imports daily revenue per department; for a date that already has revenue, Tamigo can overwrite it. No tool on this server changes the rota or deletes data. The server tells the AI to ask you before it changes Tamigo data, but the server itself does not ask. Your AI client can also ask you to approve each tool call; this depends on the client and its settings. When you connect, you can choose **Read only** instead of the default full access: the server then hides these two tools and refuses them.

The UsefulAPI account tools are separate, and they stay available with **Read only**. `tamigo_usage_status` shows your usage and plan. `tamigo_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `tamigo_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `tamigo_request_feature` sends us a feature request. These tools do not change Tamigo data.

## What do I need?

A Tamigo application name and application key. A Tamigo administrator creates them under **Configuration → Web Services (API)**. The web-services API may need to be turned on in your Tamigo package.

See the [Tamigo setup steps](/tamigo/) for Claude, ChatGPT, Cursor and other MCP clients.
