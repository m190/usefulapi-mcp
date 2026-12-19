<!-- DRAFT — recommend a counsel skim before publishing. Not legal advice.
     Served in production at https://usefulapi.io/privacy. -->

# Privacy Policy

**Effective date:** 16 July 2026 · **Last updated:** 19 December 2026
**Operator:** Alexandr Maximov, IČO 88788814, Jeseniova 1196, 130 00 Prague, Czech Republic
("UsefulAPI", "we", "us"). Contact: **privacy@usefulapi.io**.

UsefulAPI provides hosted [Model Context Protocol](https://modelcontextprotocol.io) (MCP) servers
that let AI clients (e.g. Claude, Cursor) access third-party services (such as Linear) **on your
behalf**. This policy explains what we collect, why, and your choices. It covers `usefulapi.io` and
the `*.usefulapi.io` MCP endpoints. We are the data controller for the personal data described here,
except the personal data in records that a business customer reads or writes through the Service: for
that data the customer is the controller and we act as its processor under our
[Data Processing Agreement](/dpa/).

## 1. Data we process

**Account & identity.** When you connect a server, you authenticate to the underlying third-party
service. Depending on the service, you do this via OAuth or by entering credentials on our login
page: an API key or token, API client credentials, or, for some services, the username and password
of your account or of an API user. We receive and store that credential so the server can call
that service for you. Depending on the server, access tokens obtained with it are used in memory or
stored encrypted for reuse. We derive an account identifier from your credentials or account details
to key your usage and billing. If you sign in through the third-party service's OAuth page, we do
**not** receive your account password. Providing a credential is optional, but we cannot connect
that service without it. We process it to perform our contract with you.

**Usernames and passwords.** Where a server asks for a username and password, we store them
encrypted and use them to authenticate and make your requests to that service. We delete them as
described in section 5. Where the service offers it, use a dedicated API user with only the
permissions you need.

**Email login (servers without a credential).** Servers for public data sources need no credential;
you log in with your email address instead, and we send a 6-digit code from login@usefulapi.io. The
address is used only to send that code. We do **not** store it: we keep only a one-way hash of it,
which is your account identifier for usage and billing.

**Usage metering.** We record counts and timestamps of tool calls per user and per server to
enforce plan limits and bill you. We do not need, and do not retain, the
*contents* of your tool calls to meter them. To avoid counting a repeated call twice, we keep a one-way
hash of the tool arguments for about 10 seconds.

**Product telemetry.** For each tool call we also record the server, the tool name, the outcome (for
example success, or the class of a vendor error), the duration, the size of the result and the name of
the type of AI client (for example Claude or Cursor). This record has **no user id, no tool arguments and no
results**. We keep it for **90 days** to find tools that fail.

**Feature requests.** When your AI client uses a server's `<prefix>_request_feature` tool, we store the
text it sends with the server name, the type of AI client and the name of the tool that you tried (if
any), **not with your account**, for up to **90 days**, to plan new tools. Do not put personal data in
such a request. To allow at most 5 requests per day, we count them per account for 24 hours; this count
does not contain the text.

**Request contents (transient).** To fulfil a tool call, the server passes your request to the
third-party API and returns the response to your AI client. This data is processed **in transit to
complete your request** and is not stored by us beyond what is technically necessary to serve the
response, except transient logs (see §5) and the resumable-workflow and polling metadata described below. Our servers
process tool arguments and results in memory to complete each call. We do not log or retain full tool
payloads, and no person at UsefulAPI reads them. A
server can filter, reformat or shorten a result, or add a usage notice to it, before it reaches your AI
client.
For feature requests, we keep and read the text that you send with a
`<prefix>_request_feature` tool.

**Resumable product-copy workflows (Printify).** When you confirm a product-copy job, we retain its
job identifier, source and target shop/product identifiers, selection, progress, timestamps, error status
and one-way checksums of supported product fields. These checkpoints let a job resume after a disconnect
and prevent repeated requests from creating duplicate products. They do not contain API credentials,
full product records, descriptions or artwork files. Each operation checks access to both shops again.
Source-to-target mappings are long-lived so later jobs can recognize previous copies. You may request
deletion at privacy@usefulapi.io; removing these records also removes their protection against duplicate copies.

**API polling limits (SMS Everyone).** We keep an opaque account identifier, the fixed polling
endpoint names and next-allowed-request timestamps to limit repeated polling across connections.
These records contain no API credentials, message contents or phone numbers. Cooldown records may
remain between sessions; you can request their deletion at privacy@usefulapi.io.

**Action settings (Autonomous access).** Some servers (at first eDesk) offer Autonomous access: risky actions,
such as a reply to a customer, run only as the action settings of that vendor account allow. For each vendor
account that uses them, we store:

- the settings: the mode and limits of each action, the end of an Unattended permission, the stop switch, the
  vendor ids that you chose (for example channels, a tag and templates) and the account identifier of the
  person whose plan allowed an Unattended permission;
- a short record of each settings change, stop, confirmation and plan change, without message text;
- daily counters per action, and daily counters per recipient that contain only a one-way hash of the recipient;
- duplicate keys made of the vendor record id and message id (for example a ticket id and the customer message
  that the reply answers), so that the same message does not get two automatic replies;
- the action log: the time, the action, the vendor record id, the mode and the result of each action, without
  message text;
- for **Confirm each**, the confirmation request: the full action that the Confirm page shows (for example the
  ticket, the customer's contact id, the subject and the full reply text), so that a person can check it before
  it is sent;
- settings links and confirmation links: a one-way hash of the link secret and, for a settings link, the list of
  choices that the page shows (for example channel, tag and template names).

We use this data only to apply your settings, to show you the log and to prove what was allowed. It is keyed by
an identifier of the vendor account, so every connection of the same vendor account shares it.

**Billing.** Payments are handled by **Stripe**. We do not receive or store full card numbers;
Stripe does. We store your Stripe customer/subscription identifiers and plan status. To move a paid plan to
another connection, you confirm it with a code that we send to your billing email. We keep only one-way hashes of
that address and of your IP address, for 24 hours, to limit tries. To count connections (Terms, section 3), we
read the list of sign-ins of your account in our OAuth store (the app and the time of the last use) and store only
the number with your plan. The page that removes connections works the same way as the plan move: a code to the
billing email, one-way hashes of that address and of your IP address for 24 hours, and a session of 30 minutes.

**Operational logs.** Our infrastructure (Cloudflare) processes IP address, request metadata, and
error diagnostics for security, abuse prevention, and reliability.

**Website analytics.** On usefulapi.io we count page views with Cloudflare Web Analytics, which sets
no cookies. When you arrive from another site, the page also records where you came from (the referring
site or a link tag such as `utm_source`) and the page you landed on. We use this only to learn how people
find us, and it is kept with the operational logs.

## 2. Legal bases (GDPR)

We process personal data to: **perform our contract** with you (providing the service, billing);
pursue our **legitimate interests** (securing the service, preventing abuse, debugging); and
**comply with legal obligations** (accounting/tax). Where we ever rely on **consent**, you may
withdraw it at any time.

## 3. How we use data

- Provide the service — authenticate you and make the third-party API calls you request.
- Enforce plan limits and bill you.
- Secure the service, prevent abuse, and debug errors.
- Send you service and billing notices.

We do **not** sell your data, and we do **not** use your data or request contents to train machine
learning models.

## 4. Service providers and other recipients

We rely on: **Cloudflare, Inc.** (hosting, DNS, storage of encrypted credentials), **Stripe** (payments),
and the **third-party service you connect** (e.g. Linear) — your requests go to that provider under
its own privacy policy. A current list is available on request at privacy@usefulapi.io.

**Your AI client and its model provider** (for example Anthropic or OpenAI) receive the records you
ask for: the server returns them to the AI client you connect. You choose that provider. It handles
the data under its own terms and privacy policy, it is not our sub-processor, and we do not control
how it keeps or uses that data.

## 5. Retention

- Stored credentials (including usernames, passwords and stored access tokens): kept with the connection. A
  connection expires **90 days** after it was made or after your MCP client last refreshed its tokens (clients can
  do this in the background). When a connection expires, or when your MCP client revokes its refresh token as you
  disconnect, we delete the connection and the credentials stored in it. Some servers also keep copies of
  credentials or vendor access tokens in an encrypted cache or in server memory. Deleting a connection does not
  remove these copies at once: copies in memory have no fixed deletion deadline and remain until the entry is
  replaced or removed, or the server instance stops. If you ask us to delete your credentials, we do so within **30 days**.
- EasyStore connections: stored OAuth grants and installation metadata are deleted after a verified
  uninstall notification or a confirmed rejection of the store token, and after **30 days without a
  successful EasyStore API call**. If an uninstall notification is missed, a later token rejection
  or the inactivity deadline triggers cleanup.
- Billing/accounting records: retained as required by Czech accounting and tax law (**up to 10
  years** for tax/VAT documentation).
- Operational logs: retained about **30 days**, then rotated.
- Action settings (Autonomous access): the settings are kept while the vendor account uses them; ask us to delete
  them at privacy@usefulapi.io. Confirmation requests (with the full action text) end after **15 minutes** and
  are deleted within about one more hour; settings links end after **30 minutes** and are deleted the same way.
  The action log is kept **24 hours** on Pro+ and **7 days** on Team (no log below Pro+). Records of settings
  changes, stops, confirmations and plan changes: **30 days**. Duplicate keys: **7 days**. Daily counters: deleted
  after their day.
- Tool-call telemetry and feature requests: about **90 days**, then deleted.
- Resumable copy checkpoints and mappings: kept until deletion is requested, then deleted within
  **30 days**. They are retained across completed jobs to prevent later duplicate copies.

## 6. Your rights

Under the GDPR you may request **access, correction, deletion, export (portability), restriction,
or object** to processing, and withdraw consent where applicable. Contact privacy@usefulapi.io; we
respond within one month. You can disconnect a server at any time. If your MCP client revokes the connection's
refresh token, we delete the connection at once; otherwise it expires as described in section 5, or earlier on
request to privacy@usefulapi.io. Revoking or rotating a credential at the service stops new sign-ins with it;
access tokens that the service already issued can work until they expire or the service invalidates them. You also have the right to lodge a complaint with the Czech Data
Protection Authority (**Úřad pro ochranu osobních údajů**, uoou.gov.cz).

## 7. Security

Credentials are stored encrypted and scoped per user; webhook and payment flows are signature-
verified. No method of transmission or storage is perfectly secure, but we take measures
appropriate to the sensitivity of the data.

## 8. International transfers

We and our sub-processors may process data in the **European Union and the United States** (Stripe
and Cloudflare are US-based). Where data leaves the EEA, transfers rely on appropriate safeguards
(e.g. Standard Contractual Clauses and/or the EU-US Data Privacy Framework).

## 9. Children

The service is not directed to individuals under **16**, and we do not knowingly collect their
personal data.

## 10. Changes

We may update this policy; material changes will be posted here with a new effective date.

## 11. Contact

Alexandr Maximov — privacy@usefulapi.io — Jeseniova 1196, 130 00 Prague, Czech Republic.
