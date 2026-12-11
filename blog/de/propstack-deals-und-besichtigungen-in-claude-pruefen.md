---
title: Propstack-Deals und Besichtigungen in Claude prüfen
description: Prüfe mit Claude, für welche Deals in deiner Propstack-Vertriebspipeline in den nächsten sieben Tagen eine Besichtigung ansteht.
date: 2026-12-24
products: propstack
lang: de
translation: review-propstack-deals-and-viewings-in-claude
source: 8415ce41dd2b9cd2af7f5590cb5bde1278b8ee11ffc2b67d8eeb23d8fdaf14de
---
Frag Claude vor eurem wöchentlichen Vertriebsmeeting, für welche Deals in der Besichtigungsphase schon ein Termin im Propstack-Kalender steht. Du bekommst eine Zeile pro Deal mit dem Kontakt, dem Objekt und der nächsten passenden Besichtigung. Füge dazu `https://propstack.usefulapi.io/mcp` als Konnektor hinzu.

## Mit welcher Frage fange ich an?

> Zeig mir die Propstack-Deals in der Besichtigungsphase mit Kontakt, Objekt und dem nächsten Besichtigungstermin innerhalb von sieben Tagen. Markiere Deals ohne passenden Termin.

Verwende den Namen, den ihr der Phase in Propstack gegeben habt. Wenn ihr getrennte Pipelines für Verkauf und Vermietung habt, nenne auch die Pipeline. Du kannst nach den Deals eines bestimmten Maklers fragen oder Claude die Zeitzone deines Büros vorgeben.

## Was prüft Claude in Propstack?

1. Claude liest mit `propstack_list_deal_pipelines` die Namen deiner Pipelines und Phasen. Über die passenden IDs findet es die Deals in der genannten Phase.
2. Mit `propstack_list_deals` kann Claude den verknüpften Kontakt und das Objekt pro Deal mit abrufen. Wenn Propstack weitere Ergebnisse meldet, ruft Claude die nächste Seite ab.
3. Mit `propstack_list_events` liest Claude die Kalendereinträge der nächsten sieben Tage. Im Kalender stehen auch andere Termine. Claude sucht nach Titeln, die auf eine Besichtigung hinweisen, und ordnet die Termine anhand der Kontakt- und Objekt-IDs zu. Abgesagte Termine lässt es weg.
4. Claude zeigt pro Deal die früheste passende Besichtigung mit Uhrzeit. Es kann Deals ohne Treffer im gewählten Zeitraum markieren und Termine mit fehlenden Verknüpfungen oder unklaren Titeln zur Prüfung in Propstack aufführen.

## Kann ich die Verbindung schreibgeschützt nutzen?

Wähle bei der UsefulAPI-Anmeldung **Read only**, um Änderungen über diese Verbindung zu sperren. Mit Vollzugriff kann der Konnektor auch Kontakte, Aufgaben und Deals in Propstack anlegen und bearbeiten. Für diese Übersicht braucht Claude nur die drei oben genannten Lese-Tools.

## Was brauche ich für die Verbindung?

Bitte deinen Propstack-Admin um einen API-Schlüssel für Version 1 mit Leserechten für Pipelines, Deals und Kalendertermine. Unter **Verwaltung → API-Schlüssel** kann der Admin die Schlüssel und ihre Berechtigungen verwalten. [API-Dokumentation von Propstack](https://docs.propstack.de/)

Füge den Schlüssel auf der Anmeldeseite ein, die sich beim Hinzufügen des Konnektors öffnet. [Propstack mit Claude verbinden](/propstack/)
