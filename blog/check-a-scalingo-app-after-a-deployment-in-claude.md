---
title: Check a Scalingo app after a deployment in Claude
description: Ask Claude, ChatGPT or Cursor if the last Scalingo deployment succeeded, if the app runs, how it is scaled, and if the recent logs show errors.
date: 2027-01-14
products: scalingo
---
You can ask Claude, ChatGPT or Cursor to check a Scalingo app after a deployment. The AI reads the status of the last deployment, the state of the app, the number and size of its containers, and the most recent log lines. Then it tells you if something needs attention. Add `https://scalingo.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Did the last deployment of my-app succeed? Check its containers and the last 200 log lines for errors.

Use the name of your app in place of my-app. You can also ask for the last ten deployments, for the events of the last 24 hours, or for the same check on more than one app.

## What does the AI do, step by step?

1. If you did not give the exact name, it lists your apps with `scalingo_list_apps`. The list has your own apps and the apps where you are a collaborator.
2. It reads the newest deployments with `scalingo_list_deployments`. Each deployment has a status and a creation date. It can also show a git reference and the user who started it. The statuses queued, building, pushing and starting mean that the deployment still runs: wait and ask again. The final statuses are success, aborted, build-error, crashed-error (the app did not boot), timeout-error (the app did not start in 60 seconds) and hook-error (the postdeploy command failed).
3. It reads the state of the app with `scalingo_get_app`: for example running, stopped, crashed, restarting, scaling or booting. Scalingo uses "crashed" for an app that crashed more than 12 times in a row. A successful deployment does not prove that the app works now, so the AI checks both.
4. It reads the container types with `scalingo_list_containers`: the name (for example web or worker), the number and the size of each type. This is the formation that is set for the app. It does not show the state of each container. For the CPU, memory and swap use of each container, it uses `scalingo_get_app_stats`.
5. It reads the last log lines with `scalingo_get_app_logs`. The default is 50 lines, and the maximum is 1,000 lines in one call. Scalingo does not guarantee the order of the lines, so the AI must sort them by their timestamps. If the log download fails, the reply has no log lines. Then the log check is not complete: ask again, or open the Logs tab in the Scalingo dashboard.
6. To see if an error is newer than the deployment, it reads the deployment event with `scalingo_list_app_events`. This event can give the time when the deployment finished. The creation date is not enough, because the previous version can still write log lines while the new version builds. The AI compares the finish time with the timestamp of the log line. This shows if the error was logged after the deployment finished, but it does not prove which version wrote it. After a successful deployment, old containers have up to 30 seconds to stop. After a failed deployment, the previous version can continue to run.
7. The same events show restarts and scaling operations. You can limit them to the last 1 to 72 hours. A restart event can give a reason, for example an unexpected failure.

The logs of the app are not the build output. If a deployment ends with build-error, open it in the Scalingo dashboard to read the build output. For crashed-error and hook-error, look at the app logs first. A limited collaborator can read this output only for deployments of the last 7 days. Older log lines can also be missing: Scalingo moves them to an archive when the log becomes large, and `scalingo_get_app_logs` reads only the recent lines.

Scalingo permits 60 API requests per minute. If it refuses a call with HTTP 429, wait about one minute, then ask the AI to continue. Each Scalingo tool call that succeeds counts once toward your UsefulAPI plan. The server tries to refund a failed call.

## Can it restart or change my app?

The check above only reads data. The server has four tools that act on your app: `scalingo_restart_app`, `scalingo_scale_app`, `scalingo_set_variables` and `scalingo_trigger_deployment`. They act when they are called and have no preview step. Ask the AI to show you the app and the exact change before it calls one of them. If you choose **Read only** when you connect, the server hides these four tools on that connection and refuses calls to them. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

**Read only** does not hide secrets. If your Scalingo role can see the values of the environment variables, `scalingo_list_variables` returns them, for example API keys and database URLs. The check does not need this tool. The events of an app can also contain variable values for 24 hours after a change of the variables. Your log lines can also contain personal data or secrets. The AI client receives the data that a tool returns, so tell the AI not to read the variables or the events if you do not want these values in the chat.

The UsefulAPI account tools are separate. `scalingo_usage_status` shows your usage and plan. `scalingo_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `scalingo_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `scalingo_request_feature` sends us a feature request. These tools do not change your Scalingo apps.

## What do I need?

A Scalingo account with an app in the region osc-fr1, and an API token. The server reads only that region. Create the token in the Scalingo dashboard, in the API tokens section of your profile; it starts with tk-us-. If you give the token a limited lifetime, connect again with a new token after it expires. For this check, **Read only** is enough when you connect.

See the [Scalingo setup steps](/scalingo/) for Claude, ChatGPT, Cursor and other MCP clients.
