---
title: sevdesk-Kunden ohne E-Mail-Adresse in ChatGPT finden
description: Frag ChatGPT oder Claude, welche sevdesk-Kunden keine E-Mail-Adresse haben, und lass die fehlenden Adressen, die du angibst, beim richtigen Kontakt eintragen.
date: 2026-12-13
products: sevdesk
lang: de
translation: find-sevdesk-customers-without-an-email-address-in-chatgpt
source: 53a7470fe6c5dce3b76436d823da170b3025ffe009b89a7a8a8326647a0eedb9
---
Du kannst ChatGPT oder Claude die Kunden in deinem sevdesk-Konto finden lassen, die keine E-Mail-Adresse haben. Die KI vergleicht deine Kundenkontakte mit den E-Mail-Adressen, die in sevdesk gespeichert sind, und listet die Kunden ohne E-Mail-Adresse auf. Wenn du ihr die fehlenden Adressen gibst, ordnet sie diese den Kunden zu. Bitte sie, dir die Paare zuerst zu zeigen, und sag ihr dann, welche sie speichern soll. Füge `https://sevdesk.usefulapi.io/mcp` als Konnektor hinzu und stelle deine Frage in normalen Worten.

## Mit welcher Frage fange ich an?

> Welche meiner sevdesk-Kunden haben keine E-Mail-Adresse? Liste sie auf, ich gebe dir dann die fehlenden Adressen.

Du kannst auch nach Lieferanten oder Interessenten statt nach Kunden fragen, oder nach Kunden ohne Telefonnummer. Die fehlenden Adressen kannst du als Liste mit Namen und E-Mail-Adressen einfügen, zum Beispiel aus einer Tabelle.

## Was macht die KI Schritt für Schritt?

1. Sie listet deine Kunden mit `sevdesk_list_contacts` auf, gefiltert nach der Kategorie Kunde. Standardmäßig gibt sevdesk nur Organisationen zurück, darum bittet die KI sevdesk, auch Personen einzuschließen. Eine Antwort enthält höchstens 50 Kontakte. Die KI ruft das Tool darum mit dem nächsten Offset erneut auf, bis die Liste leer ist.
2. Sie listet die E-Mail-Adressen mit `sevdesk_list_communication_ways` auf, gefiltert nach dem Typ EMAIL. sevdesk speichert jede E-Mail-Adresse, Telefonnummer und Website als eigenen Eintrag, und jeder Eintrag hat die ID seines Kontakts. Eine Antwort enthält höchstens 100 Einträge, darum liest die KI auch diese Liste Seite für Seite.
3. Wenn der Server meldet, dass er eine Antwort gekürzt hat, verwendet die KI den nächsten Offset aus diesem Hinweis. Wenn der Hinweis keinen Offset nennt, fragt die KI am selben Offset mit einem kleineren Limit erneut, damit sie keine Kontakte überspringt.
4. Sie vergleicht die Kontakt-IDs der beiden Listen und zeigt die Kunden ohne E-Mail-Eintrag, mit dem Namen und der Kundennummer, wenn sevdesk sie hat. Ein Ansprechpartner ist in sevdesk ein eigener Kontakt. Eine Organisation kann darum auf der Liste stehen, auch wenn einer ihrer Ansprechpartner eine E-Mail-Adresse hat. Um einen einzelnen Kunden zu prüfen, kann die KI `sevdesk_list_communication_ways` nur für diesen Kontakt aufrufen.
5. Wenn du ihr die fehlenden Adressen gibst, ordnet sie jede Adresse über den Namen oder die Kundennummer einem Kunden zu. In sevdesk können eine Organisation und ihr Ansprechpartner dieselbe Kundennummer haben. Wenn ein Name oder eine Nummer zu mehr als einem Kontakt passt, fragt die KI dich, welchen du meinst. Sie zeigt dir die Paare, und du sagst ihr, welche sie speichern soll.
6. Für jedes Paar, das du freigibst, trägt sie die Adresse mit `sevdesk_add_communication_way` beim Kontakt mit dieser ID ein, mit dem Typ EMAIL. Das Tool hat keinen Vorschauschritt: Es speichert die Adresse, sobald die KI es aufruft. Die Standardbezeichnung ist Arbeit. Die KI kann die anderen Bezeichnungen mit `sevdesk_list_communication_way_keys` anzeigen und die neue Adresse auf Wunsch zur Haupt-E-Mail des Kontakts machen. Jeder erfolgreiche Aufruf legt einen neuen Eintrag an, und das Tool prüft nicht auf Duplikate. Wenn die KI nicht sicher ist, ob eine Adresse gespeichert wurde, bitte sie, die E-Mail-Adressen dieses Kontakts aufzulisten, bevor sie es erneut versucht.

Erfolgreiche Aufrufe mit sevdesk-Daten werden auf dein Tarifkontingent angerechnet. Jede Seite einer Liste ist ein eigener Aufruf. Der Server versucht, einen fehlgeschlagenen Aufruf wieder gutzuschreiben.

## Kann die KI meine sevdesk-Daten ohne meine Zustimmung ändern?

Um die Kunden ohne E-Mail-Adresse aufzulisten, verwendet die KI nur lesende Tools. Kein Tool löscht einen Kontakt, eine Rechnung, einen Beleg oder einen Kontoumsatz, und kein Tool bucht eine Zahlung.

Neun Tools schreiben in sevdesk. `sevdesk_create_contact` und `sevdesk_update_contact` legen Kontakte an und ändern sie. `sevdesk_add_communication_way` fügt einem Kontakt eine neue E-Mail-Adresse, Telefonnummer oder Website hinzu; kein Tool ändert oder löscht einen vorhandenen Eintrag. `sevdesk_create_draft_invoice`, `sevdesk_update_draft_invoice` und `sevdesk_create_draft_order` legen Entwürfe an und bearbeiten sie. `sevdesk_set_draft_voucher_supplier` setzt den Lieferanten bei einem Belegentwurf. `sevdesk_send_invoice_email` und `sevdesk_mark_invoice_sent` brauchen den Bestätigungscode aus einer Vorschau: Ohne ihn geben sie nur die Vorschau zurück und ändern nichts. Die anderen schreibenden Tools handeln, sobald die KI sie aufruft. Dein KI-Client kann vor jedem Tool-Aufruf um Zustimmung bitten. Das hängt vom Client und seinen Einstellungen ab. Wenn du beim Verbinden **Read only** statt des standardmäßigen Vollzugriffs wählst, blendet der Server diese neun Tools aus und lehnt Aufrufe dieser Tools ab. `sevdesk_render_invoice` bleibt verfügbar: Es kann sevdesk bitten, das PDF einer Rechnung zu erzeugen.

Die Tools für dein UsefulAPI-Konto sind davon getrennt. `sevdesk_usage_status` zeigt deine Nutzung und deinen Tarif. `sevdesk_upgrade` gibt Tarifoptionen oder einen Zahlungslink; ein Wechsel von Pro zu Pro+ erfordert eine Bestätigung. `sevdesk_cancel_subscription` erfordert ebenfalls eine Bestätigung und beendet das Abonnement zum Ende des aktuellen Zeitraums. `sevdesk_request_feature` sendet uns einen Funktionswunsch. Diese Tools ändern keine sevdesk-Daten.

## Was brauche ich dafür?

Einen sevdesk-API-Token. Öffne in sevdesk **Erweiterungen**, dann **Integrationen**, und klicke im Bereich für den API-Token auf **Einblenden**. sevdesk fragt nach deinem Passwort und zeigt dann den Token. In Deutschland enthält sevdesk die API ab dem Tarif Buchhaltung Pro.

Die [sevdesk-Einrichtung](/sevdesk/) beschreibt die Schritte für ChatGPT, Claude, Cursor und andere MCP-Clients.
