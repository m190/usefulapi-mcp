---
title: Check Homebase hours and overtime before payroll in Claude
description: Ask Claude, ChatGPT or Cursor to compare scheduled and paid hours in Homebase, show overtime by employee and list timecards to check before payroll.
date: 2027-01-23
products: homebase
---
You can ask Claude, ChatGPT or Cursor to go through the Homebase timecards of a pay period before you run payroll. The AI reads the hours, the overtime and the labor cost of each employee, and it can compare them with the schedule. It cannot change anything in Homebase. Add `https://homebase.usefulapi.io/mcp` as a connector, sign in and turn the connector on in your chat. Then ask in plain words.

## Which prompt do I start with?

> Show paid hours, overtime and labor cost by employee at Main Street for January 4 to 10. Then list timecards without a clock-out or approval.

Give the location and the exact dates of your pay period. If you have only one location, you can leave out its name.

## What does the AI do, step by step?

1. It finds the location and its time zone with `homebase_list_locations`.
2. It reads the totals of each employee with `homebase_get_labor_by_employee`: regular and paid hours, overtime, labor cost, tips and time off. Homebase gives daily, weekly, double and seventh-day overtime as separate numbers, with two rates for the seventh day. Ask the AI to show each type.
3. It reads each timecard of the period with `homebase_list_timecards`: clock-in, clock-out, breaks, hours and approval.
4. To compare with the plan, it reads the schedule with `homebase_list_shifts`. This list can also contain open shifts, shifts that are not published, and shifts that Homebase created when a person clocked in without a schedule. Ask the AI to compare only the scheduled, published shifts of each employee and to show unscheduled work separately.
5. If you ask for a table, it puts the results together: scheduled hours, paid hours, the difference and the timecards to check.

A long period can have more than one page of timecards or shifts, and a long reply can be shortened. Ask the AI to finish each shortened reply before it reads the next page, and to tell you if a list or a report is not complete.

For the labor cost of each day, ask for `homebase_get_labor`. For the cost of each role, ask for `homebase_get_labor_by_role`.

## What do I check before I trust the totals?

- **Time off:** Homebase always shows zero hours of time off on a single timecard. Use the totals by employee for time off, and check the details of sick time in Homebase.
- **Missing clock-out:** a timecard without a clock-out can belong to a person who works right now, or to a person who forgot to clock out. Ask the employee before you correct it.
- **Approval:** Homebase marks a timecard as approved when a manager locks the timesheet. The totals by employee do not tell you if all timecards are approved, so check each timecard that is not approved before payroll, also if it has a clock-out.
- **Night shifts:** the timecards are selected by their clock-in time, if you do not ask for something else. Check the work that goes past midnight at the start and at the end of the period, in the time zone of the location.
- **More than one location:** each report covers one location. If a person works at two locations, ask for both and check the overtime of that person in Homebase.
- **Credit card tips:** Homebase documents these only for merchants that use Clover.
- **Overtime:** Homebase calculates it. The AI only reads the result, so check the overtime settings in Homebase if a number looks wrong.

The AI can make a mistake when it adds or compares numbers. Check the result in Homebase before you pay your team.

## Can the AI correct a timecard or run payroll?

No. All tools that read Homebase are read-only, and the API key that Homebase gives you is read-only too. You correct and approve timecards in Homebase, and you run payroll there or in your payroll software.

The replies can contain names, contact details and wages of your employees. The server removes the time-clock PIN field from the Homebase data before the AI gets it. Connect only an AI account that is allowed to see this data.

## What do I need?

A Homebase API key. Ask for it in Homebase under **Settings → API**. Homebase must approve the request, and then the key shows on the same page. Paste it on the UsefulAPI sign-in page when you connect, not in the chat.

Homebase can refuse API access for a location because of its plan. In that case, the AI shows you the message from Homebase, and you can ask Homebase about access for that location.

See the [Homebase setup steps](/homebase/) for Claude, ChatGPT, Cursor and other MCP clients.
