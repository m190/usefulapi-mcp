---
title: Check an address and send a letter with Lob in Cursor
description: Ask Cursor, Claude or ChatGPT to verify an address in Lob, look for an earlier letter to the same name and address, and send a letter after you approve it.
date: 2027-01-15
products: lob
---
You can ask Cursor, Claude or ChatGPT to prepare and send a letter with Lob. The AI verifies the address, looks for earlier letters with the same name and address, and shows you the details. Ask it to wait for your approval before it sends the letter. Add `https://lob.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Verify this address with Lob and check if we already sent this person a letter. Show me the draft and wait for my approval before you send it.

Give the name and address of the recipient, your return address, and the text of the letter in the same message. You can also ask only for the address check, or only for the list of earlier letters.

## What does the AI do, step by step?

1. It verifies a US address with `lob_verify_us_address`. The reply has the address in the standard format and one of the five results below. For another country, it uses `lob_verify_intl_address`, which has its own results.
2. It reads your earlier letters with `lob_list_letters` and compares the name and address. The newest letters come first, and scheduled letters are in the list too. The tool has no search by name or date. One page has 10 letters by default, or up to 100 if the AI asks for more. So tell the AI how far back to look, for example 90 days, and ask it to say how far it looked. If the server shortens a long page, the AI must read the rest of that page before it goes to the next one.
3. It shows you the draft: recipient, return address, text, color or black and white, mail class, and paid extras. Lob also needs a use type: operational (for example bills and notices) or marketing. You can leave it out only if your Lob account has a default. If you want to send the letter later, check the date, the time and the time zone.
4. After you approve, it sends the letter with `lob_create_letter`. The return address must be in the US.
5. It opens the new letter with `lob_get_letter`. When Lob has made the PDF, the reply has a link to it. Open the link and check every page. Lob can cut off a very long letter that the AI wrote as HTML. This check comes after the order. To check the pages before you order, create the same letter with a test key first.

The five results of a US address check are:

- **deliverable**: the US Postal Service (USPS) can deliver to the address.
- **deliverable_unnecessary_unit**: USPS can deliver, but the apartment or suite is not necessary.
- **deliverable_incorrect_unit**: USPS can deliver to the building, but the apartment or suite may not exist.
- **deliverable_missing_unit**: USPS can deliver to the building, but the apartment or suite is missing.
- **undeliverable**: USPS does not deliver to the address.

If the apartment or suite is incorrect or missing, the letter may not reach the person. Get the correct one before you send. If the result is undeliverable, correct the address and check it again. The check does not tell you who lives there.

Each Lob tool call that succeeds counts once toward your UsefulAPI plan. The server tries to refund a failed call. Lob charges you separately for mail, and address checks can also cost money.

## Can the AI send a letter without my approval?

The tool itself does not stop it. With a live key, `lob_create_letter` places a real order when it is called, and it has no preview or confirmation field. The prompt above tells the AI to wait for you. Your AI client can also ask you to approve each tool call; this depends on the client and its settings. Keep that approval on for this tool, and read the details before you approve.

To test first, connect with a Lob test key, which starts with test_. Lob then prints nothing, mails nothing and charges nothing. You can still open the PDF to check the layout. But a test key does not verify real addresses: the result is empty or simulated. It also shows only test letters. Connect again with your live key to check a real address and your real letters. UsefulAPI counts each Lob key as a separate account with its own plan.

If you only want to check addresses and read earlier letters, choose **Read only** when you connect. This hides every tool that changes data in Lob and refuses calls to it.

## Can I stop a letter after I send it?

Not with this server. It can cancel a scheduled postcard with `lob_cancel_postcard`, but it has no tool that cancels a letter. Open the letter in the Lob dashboard immediately and cancel it there. For new Lob accounts, the default time to cancel is 5 minutes.

If your Lob plan includes scheduled mail, you can set a send date up to 180 days ahead. Then you can cancel until that exact time. Give a time and a time zone, because a date alone means midnight UTC at the start of that day.

If a call to send a letter ends with a timeout or an unclear answer, do not let the AI try again immediately. Lob can have the letter already, and a second call can send a second paid letter. Look in the Lob dashboard, or ask the AI to read the newest letters with `lob_list_letters`. If you are not sure, do not send again.

## How do I see if the letter arrived?

Ask for the letter again after a few days. `lob_get_letter` gives the expected delivery date and the tracking events that Lob has. An event with the name Delivered does not tell you who received an ordinary letter. The status field is not the delivery status: processed, rendered and failed are about the PDF only.

If you need a tracking number and proof of delivery in the US, ask for that paid extra before you send. It needs first-class mail. You can also ask for a return receipt, which adds a copy of the signature of the recipient.

## Which other tools change something?

`lob_create_address` saves an address in Lob and sends no mail. With a live key, `lob_create_postcard`, `lob_create_self_mailer` and `lob_create_check` send real mail. A check is drawn on your verified bank account in Lob, so read the recipient, the amount and the bank account first. The self-mailer and check tools need a confirmation value, but the AI sets this value. The postcard tools do not have one.

The UsefulAPI account tools are separate. `lob_usage_status` shows your usage and plan. `lob_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `lob_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `lob_request_feature` sends us a feature request. These tools do not send mail or change Lob data.

## What do I need?

A Lob account and a secret API key. In the Lob dashboard, open **Settings → API Keys**. Copy the live key for real mail, or the test key for a test. For live mail, Lob also needs a billing address and a verified payment method. When you connect, you paste the key on the UsefulAPI page.

See the [Lob setup steps](/lob/) for Cursor, Claude, ChatGPT and other MCP clients.
