---
title: Review Encircle claim photos and notes in Cursor
description: Ask Cursor, Claude or ChatGPT to list the photos, files and notes of an Encircle property claim by day, with labels, creators and download links.
date: 2027-01-05
products: encircle
---
You can ask Cursor, Claude or ChatGPT what is documented on an Encircle property claim. The AI lists the photos, videos, reports and claim notes, and groups them by day. It shows who added each one if Encircle gives the creator. It can also tell you which days have photos but no claim note. Add `https://encircle.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> List the photos and claim notes on the Encircle claim for policyholder Jane Smith. Group them by day. Which days have photos but no note?

Use the name of your policyholder. You can also give the Encircle claim id, or the reference that the contractor, the insurer or the assignment uses for this claim. To review more than one claim, ask for example for "my 10 newest claims".

## What does the AI do, step by step?

1. It finds the claim with `encircle_list_property_claims` and the policyholder name. If more than one claim matches, ask the AI to show the matches, so that you can choose. To show the address, the type of loss or the date of loss, it can open the claim with `encircle_get_property_claim`.
2. It lists the media of the claim with `encircle_list_media`. Each row has the file name, the file type, the labels, the time when Encircle received it and a download link. A row can also have the email of the creator and the time from the device. The list can contain photos, videos, scanned documents, sketches, and PDF or Excel reports.
3. It reads the notes of the claim with `encircle_list_claim_notes`. Each note has a title, a text or both, with the same times. These are the notes of the whole claim. Encircle keeps notes of a single room separately, and this server does not read them.
4. It separates the photos from scans, sketches and reports by the source type of each row. Then it groups the photos and notes by day and compares the two lists. Tell the AI which time zone to use for a day.

Both lists come in pages of 50 rows, or up to 100 if the AI asks for more. If a reply has a cursor for the next page, the AI must call the tool again with that cursor. A claim with many photos needs several calls. If the server shortens a long reply, a note in the reply says so. Then the AI must ask for the same page again with a smaller page size, and not continue with the cursor from the shortened reply. If a page is missing, the list is incomplete, and a day can look as if it has no note. Ask the AI to tell you if that happens.

One photo or note can have two different times. The Encircle app works offline, so an item can reach Encircle hours or days after the device recorded it. For a list by site visit, ask the AI to use the device time for both photos and notes, and to list items without a device time separately. A note without a device time can belong to a day that looks empty. The device time shows when the app created the record, and Encircle does not verify it.

Encircle allows 90 read requests per minute for each API key. If Encircle refuses a call with HTTP 429, the error gives the number of seconds to wait. Then ask the AI to continue with the same page.

Each Encircle tool call that succeeds counts once toward your UsefulAPI plan, and each page is one call. The server tries to refund a failed call.

## Can the AI see what is in the photos?

Not from this list. `encircle_list_media` gives the details and the download link of each file, not the image itself. The labels can help to find the room or the context of a photo, but Encircle can change the labels and their order at any time. The download links work for 24 hours. A person who has a link may be able to open the file, so share the list with care. After 24 hours, ask the AI to list the media again to get new links.

## Can it change or delete my claim?

The prompt above only reads data. The server has one tool that changes Encircle data: `encircle_create_claim_note` adds a new note to a claim. It saves the note when it is called and shows no preview first. If you want a summary as a note, ask the AI to show you the text in the chat first. No tool edits or deletes a claim, a photo or a note.

When you connect, you choose **Full access** or **Read only** on the UsefulAPI page. For this review, **Read only** is enough. It hides the note tool on that connection and refuses calls to it. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `encircle_usage_status` shows your usage and plan. `encircle_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `encircle_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `encircle_request_feature` sends us a feature request. These tools do not change Encircle data.

## What do I need?

An Encircle account with API access and an API bearer token. Encircle explains in its help center how to set up your own token. When you connect, you paste the token on the UsefulAPI page.

See the [Encircle setup steps](/encircle/) for Cursor, Claude, ChatGPT and other MCP clients.
