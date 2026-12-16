---
title: Check Oxygen Pelatologio prices and stock in Claude
description: Ask Claude for the price, VAT and stock per warehouse of your Oxygen Pelatologio products, by code or by name, and for the price in earlier quotes.
date: 2027-01-03
products: oxygen-pelatologio
---
You can ask Claude for the price and the stock of your Oxygen Pelatologio products. Give it a list of product codes or a part of a name. Claude reads the products and shows the net price, the VAT, the price with VAT and the quantity in each warehouse of the product in one table. It can also find the price that you gave a customer in an earlier quote. Add `https://oxygen-pelatologio.usefulapi.io/mcp` as a connector to get started.

## Which prompt do I start with?

> Find the Oxygen products with codes A-100, A-101 and A-205. Show the price with and without VAT, and the stock in each warehouse.

Use your own codes. If you do not know the code, give a part of the product name. You can also ask for the purchase price or the default discount.

## What does Claude do, step by step?

1. Claude finds the products with `oxygen_list_products`. The code filter accepts more than one code, separated by commas, so one call can search for many codes. The name filter finds products whose name contains your text. If more than one product can match a name, ask Claude to show you the matches, so that you can choose.
2. It reads the prices from the same reply: the net sale price, the VAT rate, the VAT amount and the total with VAT. If the product has a default discount, the reply shows the discount too. The reply also has the purchase price and the profit, so ask Claude to leave them out if you want to share the table.
3. It reads the stock: the total quantity and the quantity in each warehouse that Oxygen lists for the product. The type shows if the record is a product, a service or merchandise. The status shows if the product is active.
4. Claude compares the reply with your list. Before it tells you that a code is missing, it must read all matching products, also those that a shortened reply left out.
5. If you want the current data of one product again, Claude opens it with `oxygen_get_product`.

Each Oxygen tool call that succeeds counts once toward your UsefulAPI plan. A list of codes in one call is one call, and one call for each product is many. The server tries to refund a failed call.

## Can Claude find products with low stock?

Yes, but Oxygen has no stock filter in this list. Claude must read all pages of the product list and compare the total quantity with the limit that you give. Each page is one call. If the server shortens a long reply, some data is missing from it, for example products or warehouse rows, and a note in the reply says so. Then Claude must start again at page 1 with a smaller page size, and not continue with the next page. It can also use a narrower filter or open one product by its id.

## Can Claude find the price in an earlier quote?

Yes. Claude finds the customer with `oxygen_list_contacts`. This list has filters for the VAT number, the email and the contact code, but not for the name, so give Claude one of these. Then it reads the quotes of this customer with `oxygen_list_notices`, for the dates that you give. Each quote has its lines, with the quantity and the net unit price. A line also shows the product code and the discount, if it has them. The list can contain canceled and expired quotes, so ask Claude to show the status and the expiry date next to each price.

## Can it change my Oxygen data?

This workflow only reads data. The connector also has three tools that send a new record to Oxygen: `oxygen_create_contact`, `oxygen_create_product` and `oxygen_create_invoice`. You do not need them to check prices and stock. They send the record when they are called and show no preview first. An invoice can be a real tax document that Oxygen sends to myDATA, and the connector cannot undo it. No tool changes the price or the stock of an existing product, creates a quote, or deletes a record.

Choose **Read only** on the UsefulAPI sign-in page to hide the three create tools. This is the best choice for this workflow. Your AI client can ask you to approve each tool call; this depends on the client and its settings.

The UsefulAPI account tools are separate. `oxygen_usage_status` shows your usage and plan. `oxygen_upgrade` gives plan options or a payment link; a change from Pro to Pro+ requires confirmation. `oxygen_cancel_subscription` also requires confirmation and ends the subscription at the end of the current period. `oxygen_request_feature` sends us a feature request. These tools do not change Oxygen data.

## What do I need?

An Oxygen Pelatologio account with API access, and its API key. In the Oxygen app, go to **Settings → API** and copy the key. You paste it on the sign-in page that opens when you add the connector. One connection reads one company.

See the [Oxygen Pelatologio setup steps](/oxygen-pelatologio/) for Claude, ChatGPT, Cursor and other MCP clients.
