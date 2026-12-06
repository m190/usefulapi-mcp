---
title: Answer and resolve open Chatwoot conversations in Claude
description: Ask Claude, ChatGPT or Cursor to read your open Chatwoot conversations, draft replies, send the replies you approve and resolve those conversations.
date: 2026-12-18
products: chatwoot
---
You can ask Claude, ChatGPT or Cursor to go through your open Chatwoot conversations with you. The AI lists the open conversations, reads the messages of each one, drafts a reply, and shows you the drafts. With the prompt below, it sends only the replies that you approve, then sets those conversations to resolved. Add `https://chatwoot.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Read my open Chatwoot conversations and draft replies without private-note details. Before sending, check for new messages. Send only replies I approve, then resolve those.

You can limit the list to conversations that are assigned to you or not assigned, or to one inbox, team or label. You can also ask the AI to save a draft as a private note for a colleague instead of sending it, or to assign a conversation that it cannot answer to an agent or a team.

## What does the AI do, step by step?

1. It lists the conversations with `chatwoot_list_conversations`. The status filter is open by default. Each conversation is one short row: the contact, the assignee, the team, the labels, the dates and a preview of the last message. A Chatwoot page has up to 25 conversations. If the server shortens a page, the reply usually tells the AI how to read the rest of the same page. If it does not, the AI uses narrower filters and reads again. Then the AI goes to the next page. To filter by inbox, team or label, it finds the ids and names with `chatwoot_list_inboxes`, `chatwoot_list_teams` and `chatwoot_list_labels`.
2. It reads the messages of each conversation with `chatwoot_list_messages`. One call gives the most recent messages of the conversation, up to 20, oldest first. If the page is too large for one reply, the AI reads the rest of it with the cursor that the reply gives. For a long conversation, it asks for the older messages with the id of the oldest message that it has. Messages marked `private` are internal notes of your team. The customer does not see them, but the AI can read them, also in the preview of the last message. The prompt tells the AI to keep the details of private notes out of the drafts.
3. If it needs the history of a customer, it uses the contact id from the conversation row and lists the recent conversations of that contact with `chatwoot_list_contact_conversations`. If the row has no contact id, it can search with `chatwoot_search_contacts`, and it checks the match before it uses another conversation. It can also read the saved replies of your team with `chatwoot_list_canned_responses` and use them in a draft.
4. It shows you the drafts, one per conversation, with the conversation id and the contact. You can change a draft, skip a conversation, or tell the AI to save a draft as a private note.
5. Before it sends a reply, the AI reads the new messages of that conversation. If the customer or a colleague wrote after the draft, it shows you the new messages first. When you approve, it sends each reply with `chatwoot_send_message` and `private` set to false. The reply comes from the Chatwoot user of your access token. If the AI does not set `private` to false, the tool saves a private note that the customer does not see. The reply is posted only when Chatwoot returns the new message. Chatwoot then tries to send it to the customer by email or chat, as the channel of the inbox does. If the inbox shows a delivery status, check it in Chatwoot. The tool does not check for duplicates. If a call fails, returns a notice instead of the new message, or the answer is not clear, the AI reads the messages again and looks for the reply before it sends anything again. After the last call, it tells you which replies it posted, which failed, and which you must check in Chatwoot.
6. It sets each conversation with a posted reply to resolved with `chatwoot_set_conversation_status`. It leaves a conversation open if the reply failed or was not clear, or if the customer wrote again. It can also set a conversation to pending, or snooze it until a time that you give. If your inbox sends customer satisfaction (CSAT) surveys, Chatwoot can send the survey to the customer when the conversation is resolved. If the customer writes again in the same conversation, Chatwoot usually opens it again.
7. For a conversation that it cannot answer, it can assign the conversation with `chatwoot_assign_conversation`. One call assigns either an agent or a team, not both, and the AI finds the ids with `chatwoot_list_agents` or `chatwoot_list_teams`. If the new team does not include the current agent, Chatwoot can change the agent. The AI can also set the priority with `chatwoot_set_conversation_priority`.

Each Chatwoot tool call that succeeds counts once toward your UsefulAPI plan. Each page of conversations, each page of messages and each continuation of a page is one call. The server tries to refund a failed call.

## Can it change my Chatwoot data without my approval?

The prompt above tells the AI to send only the replies that you approve. That is an instruction to the AI. The tools themselves do not enforce a separate preview step: a write tool acts when it is called.

The server has four tools that change Chatwoot data. `chatwoot_send_message` adds a private note, or a reply that the customer gets, and the server has no tool to delete a message. `chatwoot_set_conversation_status` opens, resolves, sets to pending or snoozes a conversation. `chatwoot_set_conversation_priority` sets or clears the priority. `chatwoot_assign_conversation` assigns a conversation to an agent or a team. If you choose **Read only** when you connect, the server hides these four tools on that connection and refuses calls to them. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `chatwoot_usage_status` shows your usage and plan. `chatwoot_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `chatwoot_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `chatwoot_request_feature` sends us a feature request. These tools do not change Chatwoot data.

## What do I need?

A Chatwoot Cloud account on app.chatwoot.com, your access token and your account ID. This server does not connect to a self-hosted Chatwoot. Copy the access token in Chatwoot under **Profile Settings**. The account ID is the number after `/app/accounts/` in your Chatwoot URL. The token acts with the permissions of your Chatwoot user, so you see and change only what that user can see and change. When you connect, you paste the token and the account ID, and you choose **Full access** or **Read only**. To send replies and resolve conversations, choose **Full access**.

See the [Chatwoot setup steps](/chatwoot/) for Claude, ChatGPT, Cursor and other MCP clients.
