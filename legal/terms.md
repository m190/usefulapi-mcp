<!-- DRAFT — recommend a counsel skim before publishing. Not legal advice.
     Served in production at https://usefulapi.io/terms. -->

# Terms of Service

**Effective date:** 16 July 2026 · **Last updated:** 19 December 2026
**Operator:** Alexandr Maximov, IČO 88788814, Jeseniova 1196, 130 00 Prague, Czech Republic
("UsefulAPI", "we", "us").

By connecting to or using a UsefulAPI MCP server or `usefulapi.io` (the "Service"), you agree to
these Terms. If you use the Service on behalf of an organization, you represent that you are
authorized to bind it.

## 1. The Service

UsefulAPI provides hosted MCP servers that let your AI client access third-party services (e.g.
Linear) **on your behalf**, using credentials you authorize. UsefulAPI is an **independent** product
and is not endorsed by or affiliated with those third-party providers.

## 2. Your accounts and third-party services

You must have a valid account with, and comply with the terms of, each third-party service you
connect. Your use of that service through UsefulAPI remains subject to that provider's own terms and
pricing. You are responsible for activity performed under your authorized credentials, including any
**write** actions (e.g. creating issues or comments) initiated through the Service.

### Extensiv API connections

When you connect Extensiv, you appoint UsefulAPI as your API service provider for the calls you request.
We accept the confidentiality duties applicable to that role under sections 5.3.1 and 10 of the
[Extensiv Master Subscription Agreement](https://www.extensiv.com/hubfs/MSAs%2C%20Terms%20of%20Service%2C%20Privacy%20Policy%2C%20etc/Extensiv%20-%20Master%20Subscription%20Agreement%20%28last%20updated%209.19.24%29.pdf).
These duties govern our handling of Extensiv API credentials and information that agreement protects
as confidential. We use it only for your authorized connection and restrict access to people and
infrastructure providers who need it for that work and are bound to the required confidentiality
standard. Your API credentials are not disclosed to your AI client or LLM provider, and we do not
transfer your API licence. These commitments prevail over any less protective provision of these
Terms for Extensiv confidential information. You remain responsible for your API entitlement and
authorization to send your own records to the AI client and provider you choose.

### currencylayer API connections

When you connect currencylayer, you appoint UsefulAPI under these written Terms as your outsourcing
provider solely for your own internal business operations, as permitted by section 2(a) of the
[APILayer Master SaaS Subscription Agreement](https://www.ideracorp.com/~/media/IderaInc/Files/APILayer/Apilayer%20Master%20Software%20as%20a%20Service%20Subscription%20Agreement%20SaaS%20082523ns%20FORM).
We agree to abide by that agreement as applicable to this role, including its restrictions on use and
disclosure and the confidentiality duties in section 9. We use your key only for your requested
connection and disclose protected confidential information only to providers who need it for that
work and are bound in writing to the required confidentiality standard. These commitments prevail
over any less protective provision of these Terms for APILayer confidential information.

You must use a paid currencylayer subscription that permits commercial use and comply with your
subscription's scope and quota. You remain responsible for our authorized use under your vendor
agreement and for authorizing the AI client and provider you choose to receive requested rates and
query details. Your API key is not sent to your AI client or LLM provider. No API account, licence,
redistribution right or vendor endorsement is transferred or claimed.

### ipapi.is API connections

When you connect ipapi.is with your own ipapi.is account and API key, you appoint UsefulAPI under
these written Terms as your contractor for the lookups you request, as contemplated by sections 2.2
and 2.3 ("External Access") of the [ipapi.is Terms of Service](https://ipapi.is/terms.html). In that
role we access ipapi.is data exclusively on your behalf and for your direct benefit, and we comply
with the ipapi.is Terms that apply to our access to and handling of that data. We do not retain,
cache, resell, redistribute or reuse ipapi.is data for our own benefit or for anyone else: each
response passes through to your AI client and is not stored by UsefulAPI. When your connection ends,
we hold no ipapi.is data to delete.

We keep ipapi.is data and your API key confidential to at least the standard of those terms. We
return results only to you, through the AI client you connect. We grant no third party persistent
access to ipapi.is data. Our hosting provider (Cloudflare) runs the server and processes your
requests and the responses transiently. Its written subscription agreement limits its use of that
content to providing the service, and its data processing addendum applies to any personal data.
Your API key is never sent to your AI client or LLM provider. These commitments prevail over any
less protective provision of these Terms for ipapi.is data.

You remain the ipapi.is Customer: your own plan, quota and the ipapi.is terms apply to your use,
including the permitted purposes in section 2.2. The AI client and LLM provider you choose receive the
IP addresses you ask about and the results on your instruction, not ours. You are responsible for
ensuring that they meet the conditions the ipapi.is terms set for contractors and external access,
and for their use of that data. No API account, licence, redistribution right or vendor endorsement
is transferred or claimed.

### Action settings (Autonomous access)

Some servers (at first eDesk) let you connect with **Autonomous access** until 19 December 2026. Since then a new
connection cannot choose it, and the **Unattended** mode (actions without a person) is no longer offered. On an
Autonomous access connection made before, risky actions, such as a reply to a customer, run only as the action
settings of that vendor account allow, and they need an active Pro+ or Team plan. On a Full access connection, the
same reply is a normal tool on every plan:

- **Off** (the default): the action does not run.
- **Confirm each** (Pro+ or Team): a person checks each action on a UsefulAPI page and clicks Confirm before it
  runs. The page shows the full action. An Unattended permission set before 19 December 2026 works as Confirm each.

A person sets and raises the settings on a UsefulAPI page that a one-time link opens. The settings apply to the
vendor account (on some servers, to the vendor user or API key). Any Full access or Autonomous access connection of
that account can lower a setting or turn on the stop switch, which blocks new calls of every action that the settings
cover, also on Full access connections. A write that already runs can still finish. The action settings never offer actions that move money, unlock doors or change account
access. Below Pro+, the actions do not run.

**Pro+ actions.** A tool that changes many records in one call, or that sends a message to many people at once or
in a way that cannot be taken back, can be a Pro+ action. Its description says so. A Pro+ action needs an active
Pro+ or Team plan on every connection: on a Full access connection a person confirms each call on a UsefulAPI page;
on an Autonomous access connection the action settings above apply. Each record that one call changes counts
against the daily limit. On Free and Pro the tool is listed, but a call does not run it. An existing tool keeps its plan when paying
customers used it in the 90 days before the change.

**Pro+ tools.** Some servers have tools that UsefulAPI computes over many records, such as reports, or tools that
copy data between accounts or shops. Their description says so. A read-only one (for example a report) gives the
full result on every paid plan, the free Pro trial included; on Free it gives at most a preview with the first 5 rows of each list. A
tool that copies or changes data needs an active Pro+ or Team plan.

**Your responsibility.** You choose which actions to allow, their limits and, in free text mode, that your AI
client writes the text. The server
checks the conditions it states before each action, but it cannot judge whether the content is right for your
customer. You are responsible for the actions that your settings allow, as for any other write action (section
2). Send a stop at once if an action goes wrong.

### Data processing for business customers

If you use the Service for a business or other organization and the records that you request contain
personal data, our [Data Processing Agreement](/dpa/) applies and forms part of these Terms.

## 3. Plans, billing, and cancellation

- **Free tier:** up to the stated monthly call limit. **Paid plans** (Pro, Pro+ and Team) are billed via
  Stripe on a recurring monthly or annual basis and **renew automatically** until cancelled.
- **Pro:** up to **10,000 tool calls per calendar month (UTC)** on each server. Above the limit, tool calls on
  that server stop until the next month. If you need more, change to Pro+ (below) or write to
  **support@usefulapi.io**. The limit applies to every Pro subscription, also to one started
  before it was introduced.
- **Pro+:** the same as Pro, with up to **100,000 tool calls per calendar month (UTC)**
  on each server, at the price shown when you subscribe. A Pro subscription can change to Pro+ with
  the `<product>_upgrade` tool; the change keeps the billing interval and charges the price
  difference for the rest of the current period at once.
- **Team** (called Max until 19 December 2026): the same as Pro+ (up to **100,000 tool calls per
  calendar month (UTC)** on each server), with up to **15 connections**, at the price shown when you
  subscribe. You get Team when you ask the `<product>_upgrade` tool for plan "team". A Pro or Pro+
  subscription changes to Team in the same way as Pro to Pro+, on a Stripe page that shows the exact charge
  before you confirm.
- **Extra connections (Team only):** the account that pays for Team can add up to 35 extra connections on a
  server. Each one adds 1 connection and **5,000 tool calls per calendar month (UTC)**, for **USD 5 per month**
  or **USD 50 per year** (the billing interval of the Team subscription), plus VAT where it applies. They are
  part of the Team subscription: the same invoice, billing date, renewal and cancellation. You change the
  number on a UsefulAPI page that the `<product>_upgrade` tool (plan "connections") returns; the page shows
  the exact charge before you confirm. An addition charges the rest of the current period at once; a removal
  gives a prorated credit on the next invoice. If the payment fails, nothing changes.
- **Connections:** a connection is one AI app signed in to a server with the same account (the vendor
  user, account or API key that the server bills by) and used in the last 30 days. A sign-in that a later
  sign-in of the same app replaced, and that was not used since, does not count. On each server, Free
  allows **2** connections, Pro **3**, Pro+ **5** and Team **15**. Until 31 December 2026 we only show a
  notice when an account has more. A subscription that starts on or after 19 December 2026, 12:00 UTC,
  has the limit from **1 January 2027**; a subscription that started before has it from **1 February
  2027**. With the limit, a
  new sign-in over it is refused; on Free there is a notice only. Connections that exist keep working.
  The person who pays can remove connections on a page that the notice links to; we first send a code
  to the billing email of the subscription.
- **Person accounts:** on servers where the vendor names the signed-in user (Kommo, Chatwoot, Re:amaze,
  SuperFaktura, CentralStationCRM, Booqable, Hiboutik and Lightspeed Retail (R-Series)), the account is
  the person in the company account. A Free, Pro or Pro+ plan covers only the use of the person who has
  it. A **Team** plan of a person covers all people of the company account on that server: their tool
  calls and connections count together against the Team limits. A Pro or Pro+ subscription that started
  before 20 December 2026, 12:00 UTC on a company account covers the people of that company until
  **1 February 2027**. After that date it covers only the connections made with the company account. The
  person who pays can move it to their own account on a page that our notice links to. Connections made
  before this change keep the plan of the company account.
- **Free Pro trial:** when the free tier of a server is used up, the server may offer Pro free for
  **7 days**, once per account on each server. Stripe asks for a card and charges nothing at the
  start. Unless you cancel before the trial ends (with `<product>_cancel_subscription`), the trial
  continues as monthly Pro and the first monthly payment is charged when the trial ends. If you
  cancel during the trial, Pro continues to the end of the trial and nothing is charged. A change to
  Pro+ or Team during the trial ends the trial and charges the full price of the new plan at once.
- **Billing is per server:** a Pro subscription covers only the server (`<product>.usefulapi.io`) you
  subscribed on. You subscribe with that server's `<product>_upgrade` tool, which returns a Stripe
  Checkout link.
- You may cancel at any time with the `<product>_cancel_subscription` tool of the server you
  subscribed to (for example `gumroad_cancel_subscription`), or by email to **support@usefulapi.io**
  from the address you paid with. Cancellation takes effect at the end of the paid period: Pro
  continues until then, and running `<product>_upgrade` before then undoes the cancellation. Except
  where required by law, payments are **non-refundable** and we do not provide partial-period refunds.
- **Support:** email **support@usefulapi.io**; on a paid plan, write from the address you paid with. Our target for the first
  reply is **1 business day** on Pro+ and Team and **2 business days** on Pro; Free has no reply target.
  Feature requests that Pro+ and Team customers send to this address go first in our queue, but we do not
  promise to build a requested feature or a delivery date. Business days are Monday to Friday, Prague
  time, without Czech public holidays. Reply targets are goals, not guarantees. A missed reply target
  does not by itself give a right to a refund, credit or damages; sections 7 and 8 apply. Mandatory
  rights and remedies under applicable law are not affected.
- Prices are shown in **USD**; your bank may apply currency conversion. Applicable **VAT** may be
  added.
- Prices and limits may change; we will give reasonable notice of changes affecting your plan.

## 4. Consumer withdrawal (EU)

If you are an EU consumer, you normally have a 14-day right of withdrawal for digital services.
Where you request immediate access and the Service begins, you acknowledge that the right of
withdrawal is lost once performance has begun with your consent, to the extent permitted by law.

## 5. Acceptable use

You will not: (a) use the Service unlawfully or to infringe others' rights; (b) attempt to access
other users' data or credentials; (c) probe, overload, or circumvent limits, metering, or security;
(d) resell the Service without authorization; or (e) use it in violation of a connected provider's
terms.

**Health data.** Do not send or retrieve protected health information (PHI) under HIPAA through any
UsefulAPI server. We do not sign Business Associate Agreements (BAAs). If you process health data
about other people, you need your own lawful basis under GDPR Articles 6 and 9. Tool results also
reach your AI client provider. Our servers process tool arguments and results in memory to
complete each call. We do not log or retain full tool payloads, and no person at UsefulAPI reads them. A
server can filter, reformat or shorten a result, or add a usage notice to it, before it reaches your AI
client.
For feature requests, we keep and read the text that you send with a
`<prefix>_request_feature` tool. We keep request
metadata, encrypted vendor credentials and, for about 10 seconds, a one-way hash of the arguments.
Resumable product-copy workflows also retain shop/product identifiers, progress, timestamps and
one-way checksums to support recovery and prevent duplicate copies; they do not retain full product records.
API polling limits may retain opaque account identifiers, endpoint names and cooldown timestamps,
without API credentials, message contents or phone numbers.
The Privacy Policy describes what we keep.

## 6. Availability and beta status

Portions of the Service may be offered on a **beta / pre-release** basis and may change or be
discontinued. We do not guarantee uninterrupted or error-free operation.

## 7. Disclaimer of warranties

TO THE EXTENT PERMITTED BY LAW, THE SERVICE IS PROVIDED **"AS IS"** AND **"AS AVAILABLE"**, WITHOUT
WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR
PURPOSE, AND NON-INFRINGEMENT. We are not responsible for the acts, content, or availability of
third-party services. (Mandatory consumer rights under Czech and EU law are unaffected.)

## 8. Limitation of liability

TO THE MAXIMUM EXTENT PERMITTED BY LAW, Alexandr Maximov WILL NOT BE LIABLE FOR ANY INDIRECT,
INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR EXEMPLARY DAMAGES, OR FOR LOST PROFITS OR DATA. OUR TOTAL
LIABILITY FOR ANY CLAIM ARISING FROM THE SERVICE WILL NOT EXCEED THE **GREATER OF** THE AMOUNTS YOU
PAID US IN THE **3 MONTHS** BEFORE THE CLAIM **OR USD 50**. Nothing limits liability that cannot be
excluded by law (e.g. for death, personal injury, or intentional/gross fault).

## 9. Indemnity

You will indemnify Alexandr Maximov against claims arising from your use of the Service, your
content or actions, or your violation of these Terms or a third-party provider's terms.

## 10. Termination

You may stop using the Service and disconnect at any time. We may suspend or terminate access for
violation of these Terms, non-payment, or to comply with law. Sections that by their nature should
survive (e.g. 7–9, 12) survive termination.

## 11. Changes

We may update these Terms; material changes will be posted here with a new effective date. Continued
use after changes take effect constitutes acceptance.

## 12. Governing law

These Terms are governed by the laws of the **Czech Republic**, and disputes are subject to the
competent courts of the Czech Republic, excluding conflict-of-laws rules. Mandatory consumer-
protection rights of your country of residence are unaffected.

## 13. Contact

Alexandr Maximov — support@usefulapi.io — Jeseniova 1196, 130 00 Prague, Czech Republic.
