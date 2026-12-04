---
title: Check an email list with Reoon before a campaign in Claude
description: Ask Claude, ChatGPT or Cursor to check a list of email addresses with Reoon after your approval, then see which ones Reoon marks as safe to send to.
date: 2026-11-07
products: reoon-email-verifier
---
You can ask Claude, ChatGPT or Cursor to check a list of email addresses with Reoon Email Verifier before you send a campaign. For 10 to 1,000 addresses, the AI starts a Reoon bulk verification job, waits for it to finish, and groups the addresses by the status that Reoon gives: safe, invalid, disposable, catch-all and others. Add `https://reoon-email-verifier.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Check these email addresses with Reoon and tell me which ones are safe to send to. Ask me before you spend credits.

Paste the addresses after the prompt. You can also ask the AI to check your credits first, to give the job a name, or to list only the addresses that you should remove.

## What does the AI do, step by step?

1. It reads your remaining daily and instant credits with `reoon_account_balance`. This does not spend credits.
2. It checks that each entry is an email address. One entry that is not an email address makes the whole bulk call fail, so the AI sets such entries aside and tells you about them. A list of more than 1,000 addresses goes in more than one job.
3. It starts a bulk job with `reoon_create_bulk_verification`. Reoon checks a bulk job in POWER mode. If the AI sends the call without confirm set to true, the tool only returns the number of addresses and a request for confirmation, and nothing goes to Reoon. A call with confirm set to true starts the job, so the AI should ask you first. The reply gives the task id and the numbers of addresses submitted, removed as duplicates, rejected and in processing. It does not list which addresses Reoon rejected.
4. It reads the job with `reoon_bulk_results` and the task id. While the job waits or runs, the reply gives the status and, when Reoon sends it, the progress. The AI should wait between two reads. Reading a job does not start a new verification. If Reoon reports a file error for the task, the AI tells you.
5. When the job is complete, the results come in pages of 50 addresses by default and at most 100. If more results remain, the reply gives a next offset, and the AI asks again with that offset until no next offset is given. If a reply says that it was shortened, the AI asks again for the same offset with a smaller page, so that it does not skip addresses. Very large results must be downloaded in the Reoon dashboard.
6. It groups the addresses by the status that Reoon gives: safe, valid, invalid, disabled, disposable, inbox full, catch-all, role account, spam trap or unknown. For the answer to your question, it lists the addresses that Reoon flags as safe to send to. A valid status alone is not that flag. When a result has no flag, or an address has no result, the AI tells you.
7. For one address, or for a list of fewer than 10, it uses `reoon_verify_email`. This is a QUICK check of the syntax, the domain and its mail servers, and disposable addresses. It does not check that the inbox exists, so the AI should tell you that these results do not confirm delivery. This tool also runs only with confirm set to true, and its description tells the AI not to run more than five checks at the same time.

UsefulAPI counts the Reoon tool calls toward your monthly plan. If a counted call fails, UsefulAPI tries to give that call back to your plan.

## Does it spend my Reoon credits without asking?

Checking the balance and reading the results of a job do not spend credits. `reoon_verify_email` and `reoon_create_bulk_verification` can spend Reoon credits as soon as the AI sends confirm set to true. The server cannot know if you approved, so tell the AI to wait for your approval. Your AI client can also ask you to approve each tool call; this depends on the client and its settings.

The server never repeats a verification on its own. If the answer to a verification is lost, Reoon can already have used credits, and a bulk job can still run. Check the Reoon dashboard before you submit the same list again. If Reoon rejects the key or denies access, the tool returns an error that tells you to check the key and the available credits.

When you connect, you can choose **Read only**: the server then hides the two tools that can spend credits and refuses them. You can still check the balance and read jobs that already exist.

The UsefulAPI account tools are separate. `reoon_usage_status` shows your usage and plan. `reoon_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `reoon_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `reoon_request_feature` sends us a feature request. These tools do not change Reoon data.

## What do I need?

A Reoon Email Verifier account with credits and an API key from the Reoon Email Verifier dashboard. When you connect, the server only checks your credit balance; it does not verify an address.

See the [Reoon Email Verifier setup steps](/reoon-email-verifier/) for Claude, ChatGPT, Cursor and other MCP clients.
