---
title: Replace a custom GPT action with an MCP server in ChatGPT
description: Custom GPTs are scheduled to retire on 11 December 2026, and actions do not move to plugins. Connect a supported business tool as a hosted MCP server.
date: 2026-12-04
products: freshdesk edesk teamleader-focus hostaway recruitee less-annoying-crm
---
OpenAI has scheduled the retirement of custom GPTs for 11 December 2026. FedRAMP workspaces and affected Enterprise workspaces with a qualifying, approved deferral have until 28 February 2027. Follow the date in your account or workspace notice. **Migrate to plugin** keeps the GPT's instructions (as a skill), its knowledge files and its connected apps, but custom actions do not transfer. If your GPT used an action to read or change data in a business tool, you can connect that tool to ChatGPT as an MCP server instead. UsefulAPI hosts MCP servers for more than 1,800 business tools, for example `https://freshdesk.usefulapi.io/mcp` for Freshdesk. If UsefulAPI has a server for the service behind your action, check that the server has the operations you need, and that your ChatGPT account or workspace allows custom MCP servers.

## Which prompt do I start with?

> List my open Freshdesk tickets with high or urgent priority.

Use a request that your old action did often, then compare the answer with what the action gave you. OpenAI's FAQ says that a rebuilt integration should not be expected to do everything the old action did, so test it before the old GPT stops. The server can also do things that your action did not do: each server page lists all of its tools.

## How do I move the action, step by step?

1. Find the service behind the action. In the GPT editor, open **Actions** and look for the API base URL under `servers` in the action's OpenAPI schema. If the URL points to a proxy, use the operation names or your own notes to find the service.
2. Search for that service on [usefulapi.io](/). Its server page shows the MCP server URL, the tools and what you need to sign in.
3. Migrate the rest of the GPT. Publish your last edits first. When migration is available in your account or workspace, go to **My GPTs → Created by me**, find your GPT and choose **Migrate to plugin**. The migration uses the latest published version and makes a private plugin with the instructions, the knowledge files and the connected apps. The selected model does not carry over, and the original GPT becomes read-only. Review and install the migrated plugin, so that you can choose it in a chat.
4. Add the MCP server. In ChatGPT on the web, go to **Plugins**, click **+**, then **Add custom MCP server**. Enter a name and the server URL under **Connection**, choose **OAuth**, accept the risk warning and choose **Create as a plugin**.
5. Sign in when ChatGPT asks, and follow the sign-in steps on the server page. Some servers ask for an API key or other credentials of the tool. Others send you to the tool to sign in and approve access, and some of them first ask for the client ID and secret of your own OAuth app. Servers for a public API can ask you to confirm your email address with UsefulAPI.
6. Check the list of tools that ChatGPT found and install the new plugin. Start a new chat, type `@` and choose it, then send the start prompt. If the task also needs the instructions of your old GPT, choose the migrated plugin in the same chat too, if your workspace settings allow it.
7. In a managed workspace, use **Share Plugin** to give the people who used the GPT access to the migrated plugin. They do not get access automatically. Make sure that they also have access to the MCP plugin; if the workspace requires it, an admin or owner publishes it. Ask a teammate to install and test both.

We have not tested whether an MCP server can be added inside a migrated plugin. The steps above add it as a plugin of its own.

## Which ChatGPT plans can use an MCP server?

OpenAI's guide (December 2026) says:

- **Business, Enterprise and Edu:** full MCP support, with read and write tools. In a Business workspace, only admins and owners can create and publish plugins for custom MCP servers. In Enterprise and Edu, admins can also give selected members the **Create plugins with MCPs** permission.
- **Pro:** custom MCP servers with read and fetch permissions only, so tools that change data do not run.
- **Other plans** are not named in the guide.
- You add custom MCP servers in ChatGPT on the web, not on mobile.

You can use the same server URL in Claude, Cursor and other clients that support remote MCP servers (Streamable HTTP) with OAuth.

## What changes for the people who used my GPT?

An action that used an API key from the GPT's builder sent that key with every request. An action with OAuth could already ask each user to sign in. With UsefulAPI, each person signs in for their own connection, and the tool applies the permissions of the access that they give.

When the sign-in page offers **Full access** or **Read only**, choose **Read only** to hide the tools that change data in the connected tool and to refuse calls to them. The UsefulAPI account tools stay available. Your AI client can also ask you to approve each tool call; this depends on the client and its settings.

## What do I need?

A ChatGPT plan that allows custom MCP servers, and access to the tool that you connect. The server page shows what the sign-in needs. Each server has a free plan, and its page shows the limits and the paid plans.

See [OpenAI's custom GPT retirement FAQ](https://help.openai.com/en/articles/20001519-custom-gpt-retirement-and-migration-faq) and [OpenAI's guide to custom MCP servers](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt). For the Freshdesk example, see the [Freshdesk server page](/freshdesk/) and [Find open and urgent Freshdesk tickets from ChatGPT](/blog/freshdesk-open-and-urgent-tickets-from-chatgpt/).
