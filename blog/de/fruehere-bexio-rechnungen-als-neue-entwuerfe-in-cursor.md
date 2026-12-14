---
title: Frühere bexio-Rechnungen in Cursor als neue Entwürfe kopieren
description: Lass Cursor die letzte bexio-Rechnung eines Kunden lesen und daraus einen neuen Entwurf anlegen. Du prüfst ihn in bexio und stellst dort die Rechnung.
date: 2026-12-31
products: bexio
lang: de
translation: copy-earlier-bexio-invoices-into-new-drafts-in-cursor
source: 8d5635fead706f452bf464c509192dfe3d6dd53a8d98858f7bf2d29bfd6ceabc
---
Du kannst Cursor bitten, eine neue bexio-Rechnung aus einer früheren zu erstellen. Cursor findet die letzte Rechnung des Kunden, liest ihre Positionen und legt daraus einen neuen Rechnungsentwurf an. Cursor kopiert die Positionen, die das Tool unterstützt, und nennt dir die anderen. Ein Entwurf wird nicht gestellt, nicht versendet und nicht verbucht. Du prüfst den Entwurf in bexio und stellst dort die Rechnung. Füge `https://bexio.usefulapi.io/mcp` in Cursor als MCP-Server hinzu, um zu beginnen.

## Mit welcher Frage fange ich an?

> Erstelle einen neuen bexio-Rechnungsentwurf für die Muster AG mit denselben Positionen wie in ihrer letzten Rechnung. Zeig mir die Positionen und warte auf mein OK.

Nimm deinen eigenen Kunden. Du kannst die frühere Rechnung auch mit ihrer Nummer nennen, Mengen oder Preise ändern oder einen Entwurf für jeden Kunden einer Liste verlangen. Cursor muss dir die Positionen zeigen und auf dein OK warten, denn der Entwurf ist gespeichert, sobald Cursor ihn anlegt.

## Was macht Cursor Schritt für Schritt?

1. Cursor findet den Kunden mit `bexio_list_contacts`. Der Namensfilter sucht im Firmennamen oder im Nachnamen einer Person; für den Vornamen einer Person gibt es einen eigenen Filter. Die Filter finden Namen, die deinen Text enthalten. Wenn mehr als ein Kontakt passt, muss Cursor dich fragen.
2. Cursor findet die frühere Rechnung mit `bexio_list_invoices`, gefiltert nach dem Kunden. Die Liste ist nach ID sortiert, die älteste zuerst, standardmässig in Seiten zu 25. Die ID-Reihenfolge ist nicht immer die Reihenfolge der Rechnungsdaten. Darum muss Cursor jede Seite lesen und die Rechnungsdaten vergleichen, um die letzte Rechnung zu finden. Die Liste enthält auch Entwürfe und stornierte Rechnungen. Darum muss Cursor nach Status filtern, um sie wegzulassen. Wenn zwei Rechnungen dasselbe letzte Datum haben, muss Cursor dich fragen, welche es nehmen soll. Der Nummernfilter findet auch Nummern, die deinen Text nur enthalten. Darum muss Cursor prüfen, dass die Nummer genau stimmt.
3. Cursor öffnet die Rechnung mit `bexio_get_invoice` und liest ihre Positionen, Steuern, Summen, Währung und Steuerart.
4. Cursor ruft mit `bexio_list_taxes` die MWST-Codes für Verkäufe ab, die am neuen Rechnungsdatum gültig sind. Jede Standardposition und jede Produktposition braucht einen MWST-Code, und bexio nimmt auf einer neuen Rechnung nur aktive Codes für Verkäufe an. Ein Code einer alten Rechnung kann am neuen Datum inaktiv sein. Dann muss Cursor dich fragen, welchen aktiven Code es verwenden soll.
5. Wenn die frühere Rechnung Produktpositionen hat, kann Cursor die Artikel mit `bexio_list_articles` prüfen.
6. Cursor legt den Entwurf mit `bexio_create_draft_invoice` an. Das Tool nimmt Standardpositionen mit Text und Preis, Produktpositionen mit einem Artikel und Textpositionen. Eine Standardposition oder eine Produktposition kann einen Rabatt in Prozent haben. Für eine Produktposition muss Cursor den Text und den Preis der früheren Rechnung mitsenden: Für jeden Wert, den Cursor nicht sendet, verwendet bexio den aktuellen Wert des Artikels. Cursor muss auch die Währung der früheren Rechnung mitsenden: Ohne diese Angabe erhält der Entwurf die Standardwährung der Firma. Andere Positionen, zum Beispiel Zwischentotale, eine eigene Rabattposition oder eine Position mit negativer Menge, kann Cursor nicht kopieren. Cursor muss dir diese Positionen nennen, damit du sie in bexio ergänzen kannst. Cursor kann die Steuerart auf netto, brutto oder steuerbefreit setzen, passend zur früheren Rechnung; netto ist der Standard. Wenn die frühere Rechnung eine andere Steuerart hat, muss Cursor dich fragen, bevor es den Entwurf anlegt.
7. Cursor kann den neuen Entwurf mit `bexio_get_invoice` öffnen und die Summen mit der früheren Rechnung vergleichen.

Wenn du kein Rechnungsdatum und kein Fälligkeitsdatum nennst, sendet das Tool keines, und bexio setzt die Daten. Mit automatischer Nummerierung in bexio vergibt bexio die Nummer. Wenn die automatische Nummerierung ausgeschaltet ist, muss Cursor dich nach der neuen Rechnungsnummer fragen.

Erfolgreiche Aufrufe mit bexio-Daten werden auf dein Tarifkontingent angerechnet. Der Server versucht, einen fehlgeschlagenen Aufruf wieder gutzuschreiben.

## Kann Cursor eine Rechnung stellen oder versenden?

Nein. `bexio_create_draft_invoice` legt nur Entwürfe an. Kein Tool kann Rechnungen stellen, versenden oder verbuchen. Bestehende Datensätze lassen sich mit diesen Tools weder ändern noch löschen.

Das Tool speichert den Entwurf, sobald Cursor es aufruft. Es zeigt vorher keine Vorschau. Darum bittet die Startfrage Cursor, dir zuerst die Positionen zu zeigen. Wenn der Aufruf mit einem Verbindungsfehler, einem Serverfehler oder einer unlesbaren Antwort scheitert, kann der Entwurf trotzdem existieren. Prüfe in bexio, ob der Entwurf bereits vorhanden ist, bevor du Cursor erneut darum bittest, sonst kann ein Duplikat entstehen.

Der Server kann auf deinen Wunsch vier Änderungen machen: `bexio_create_contact`, `bexio_create_note`, `bexio_create_timesheet` und `bexio_create_draft_invoice`. Wenn du beim Verbinden **Read only** wählst, blendet der Server diese vier Tools aus und lehnt Aufrufe dieser Tools ab. Um Entwürfe anzulegen, wähle **Full access**. Dein KI-Client kann dich bitten, jeden Tool-Aufruf freizugeben; das hängt vom Client und seinen Einstellungen ab.

Die Tools für dein UsefulAPI-Konto sind davon getrennt. `bexio_usage_status` zeigt deine Nutzung und deinen Tarif. `bexio_upgrade` gibt Tarifoptionen oder einen Zahlungslink; ein Wechsel von Pro zu Pro+ erfordert eine Bestätigung. `bexio_cancel_subscription` erfordert ebenfalls eine Bestätigung und beendet das Abonnement zum Ende des aktuellen Zeitraums. `bexio_request_feature` sendet uns einen Funktionswunsch. Diese Tools ändern keine bexio-Daten.

## Was brauche ich dafür?

Ein bexio-Login. Du meldest dich mit bexio an und gibst den Zugriff frei. Der Server kann nur, was dein bexio-Benutzer darf. Dein Benutzer braucht also Zugriff auf Kontakte und Rechnungen und das Recht, Rechnungen anzulegen. Du kannst den Zugriff später in bexio widerrufen.

Die [bexio-Einrichtung](/bexio/) beschreibt die Schritte für Grok Build (Cursor), Claude, ChatGPT und andere MCP-Clients.
