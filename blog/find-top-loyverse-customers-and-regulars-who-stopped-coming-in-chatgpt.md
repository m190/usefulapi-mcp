---
title: Find top Loyverse customers and regulars who stopped coming in ChatGPT
description: Ask ChatGPT, Claude or Cursor to rank your Loyverse customers by what they spent this month and to list regular customers who have not visited for 60 days.
date: 2026-12-20
products: loyverse
---
You can ask ChatGPT, Claude or Cursor which customers spent the most in your Loyverse stores this month, and which regular customers have not come back for some time. The AI adds up the sales of each customer in the month, less refunds, and reads the visit count and the last visit date of each customer. Add `https://loyverse.usefulapi.io/mcp` as an MCP server, then ask in plain words.

## Which prompt do I start with?

> Rank my Loyverse customers by what they spent this month. Then list regulars with 5 or more visits who have not visited in 60 days.

Tell the AI your time zone if the month should start and end at your local midnight. You can also name another period, a different number of visits or a different number of days. The visit counts are for all your stores together. On the free Loyverse plan, sales reports show only the last 31 days. For an older period, you can need the Loyverse paid add-on for the full sales history.

## What does the AI do, step by step?

1. It reads your stores with `loyverse_list_stores`, so that it can name the store of each receipt. It also asks for deleted stores, because an old receipt can come from a store that you closed. It can read your business currency with `loyverse_get_merchant`.
2. It lists the receipts with `loyverse_list_receipts`, from the start of the month until now. This filter uses the time when Loyverse recorded the receipt. Loyverse keeps dates in UTC, so the AI converts the start of your month to UTC. It reads up to 250 receipts per page and passes the `cursor` of each reply to get the next page, until a reply has no `cursor`. Receipts with many items are large. If the server shortens a reply, the AI does not use the `cursor` of that reply. It asks for the same page again with a smaller page size.
3. It keeps the receipts with a receipt date in the month. Loyverse Back Office reports use the receipt date too. A receipt that another system sent to Loyverse later can have an older receipt date than the time it was recorded.
4. It skips cancelled receipts. For each customer, it adds up the receipt totals of the sales. The receipt total includes discounts, taxes, tips and surcharges. A refund is a separate receipt of the type REFUND, and its total is a positive number. The AI subtracts each refund of the month from the customer's sum, also when the sale was in an earlier month. If a refund has no customer, the AI looks up the original sale by its number in the refund_for field. A sale without a customer on the receipt does not count for any customer.
5. It sorts the customers by their sums. To show their names, it gives their customer ids to `loyverse_list_customers`, or it uses `loyverse_get_customer` for one customer. If a name is not available, the AI shows the customer id.
6. For the regulars, it reads all your customers with `loyverse_list_customers`, page by page, until a reply has no `cursor`. It reads a shortened reply again with a smaller page size, as for receipts. Each customer has the total number of visits and the date of the last visit, but the last visit can be empty. Loyverse counts a visit only when the cashier adds the customer to the receipt. The AI keeps the customers with 5 or more visits and a last visit 60 days ago or earlier. It shows the name, the last visit, the number of visits and the total spent. The total spent is the customer's total for all time, as Loyverse shows it.

Loyverse allows 300 API requests in 300 seconds for each account. A busy month needs many pages of receipts, so the AI can reach this limit. If Loyverse refuses a call with HTTP 429, wait a short time, then ask the AI to continue with the same page.

Each Loyverse tool call that succeeds counts once toward your UsefulAPI plan. Each page of receipts or customers is one call. The server tries to refund a failed call.

## Can it change my Loyverse data?

The prompt above only reads your data. The server has four tools that change Loyverse data. `loyverse_upsert_customer` creates a customer or updates one, `loyverse_upsert_category` creates or renames a category, `loyverse_upsert_supplier` creates or updates a supplier, and `loyverse_set_inventory_levels` sets the stock of items at a store. No tool deletes a record, creates a receipt, makes a refund or changes an item price. A write tool acts when it is called. If you want a note on the customers in the list, ask the AI to show you the list first. Loyverse does not say if an update keeps the fields that are not sent. So the AI reads each customer first, and sends the id, the name and the other fields that the tool can write, together with the new note. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `loyverse_usage_status` shows your usage and plan. `loyverse_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `loyverse_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `loyverse_request_feature` sends us a feature request. These tools do not change Loyverse data.

## What do I need?

A Loyverse account and a personal access token. In the Loyverse Back Office, go to **Integrations → Access tokens** and click **Add access token**. When you connect, you paste the token and choose **Full access** or **Read only**. For these lists, **Read only** is enough. With **Read only**, the server hides the four write tools on that connection and refuses calls to them.

See the [Loyverse setup steps](/loyverse/) for ChatGPT, Claude, Cursor and other MCP clients.
