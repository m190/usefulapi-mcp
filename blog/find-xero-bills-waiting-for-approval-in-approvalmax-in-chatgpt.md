---
title: Find ApprovalMax bills waiting for approval in ChatGPT
description: Ask ChatGPT which Xero bills still wait for approval in ApprovalMax, how many days ago each one was submitted, and what happened on it so far.
date: 2027-01-04
products: approvalmax
---
You can ask ChatGPT which Xero bills still wait for a decision in ApprovalMax. ChatGPT reads the bill requests of your organisation and shows the supplier, the amount, the due date and the number of days since the bill was submitted. It can also open one bill and tell you what happened on it so far. Add `https://approvalmax.usefulapi.io/mcp` as a connector to get started.

## Which prompt do I start with?

> List the Xero bills created in ApprovalMax since 1 November that still wait for approval. Show supplier, total, currency, due date and days since submission, longest first.

Use your own start date. If you have more than one organisation, add its name. The start date is the date when the request was created in ApprovalMax, not the date on the bill. You can also ask about Xero sales invoices, or about bills from QuickBooks Online or NetSuite. For Xero purchase orders, ask for the delivery date, and for Xero quotes, ask for the expiry date.

## What does ChatGPT do, step by step?

1. It finds your organisation with `approvalmax_list_companies`. The list has only the organisations that you shared when you signed in.
2. It reads the bills with `approvalmax_list_requests`, with the request type for Xero bills, the status filter `on-approval` and your start date. The reply then has only the bills that still wait for approval. The tool can also filter by the date when a request was created, changed or decided. It has no filter for the supplier. If there is more than one page, ChatGPT must read all of them.
3. It reads the details of each bill from the same reply: the status, the supplier, the total, the currency, the due date and the history of events. Some bills have no supplier or due date yet. If the bills have different currencies, ask for one total per currency.
4. It counts the days from the event that shows when the requester submitted the bill. If a bill was submitted more than once, tell ChatGPT to count from the last time. If the history has no submission, the number of days is unknown. The count includes any time that the bill was on hold or in review before.
5. To read one bill again, it uses `approvalmax_get_request`.

A bill created before your start date is not in the result, even if it still waits. To find old bills, use an earlier date or no start date. Bills that are on hold or in review have their own status, so ask for them separately: one call reads one status.

If the server shortens a long reply, a note in the reply says so. Then ChatGPT must start again at the first page with a smaller page size. If it continues with the next page, it can miss bills. If only the history of a bill is shortened, it can open that bill with `approvalmax_get_request`. If the submission date is still missing, check the history in ApprovalMax.

If ChatGPT cannot read all pages, for example because a call failed or you reached your plan limit, the list is incomplete. Ask it to tell you if that happens.

Each ApprovalMax data call that succeeds counts toward your UsefulAPI plan, and each page is one call. The server tries to refund a failed call.

## Can ChatGPT tell me who must approve a bill next?

Not reliably. The bill data has the events up to now, but no field for the next approver. ChatGPT can show who already approved, rejected or commented. The events contain user ids, and ChatGPT can match them to names with `approvalmax_list_user_profiles`. Some events come from the system and not from a person. To see whose decision is next, open the bill in ApprovalMax.

## Can ChatGPT approve or reject a bill?

No. No tool in this connector approves, rejects, edits or deletes a request. You make the decision in ApprovalMax.

One tool changes ApprovalMax data: `approvalmax_submit_request` submits a draft into its approval workflow. It works for Xero bills, purchase orders, sales invoices and quotes, and for standalone documents. It acts when it is called and shows no preview first, so ask ChatGPT to show you the draft first, and ask for the submission in a separate message. You do not need this tool to find bills that wait.

Choose **Read only** on the UsefulAPI sign-in page to hide the submit tool and refuse calls to it. This is the best choice for this workflow. If you already connected with full access, reconnect to change it. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `approvalmax_usage_status` shows your usage and plan. `approvalmax_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `approvalmax_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `approvalmax_request_feature` sends us a feature request. These tools do not change ApprovalMax data.

## What do I need?

An ApprovalMax organisation with a Premium subscription, a trial or an active All Features trial. You must be an Account Owner, an Account Manager or an Organisation Administrator to give access. You sign in with ApprovalMax and choose the organisations to share, so there is no API key to copy.

See the [ApprovalMax setup steps](/approvalmax/) for ChatGPT, Claude, Cursor and other MCP clients.
