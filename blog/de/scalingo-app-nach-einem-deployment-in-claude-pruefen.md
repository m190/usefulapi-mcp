---
title: Scalingo-App nach einem Deployment in Claude prüfen
description: Frag Claude, ChatGPT oder Cursor, ob das letzte Scalingo-Deployment erfolgreich war, ob die App läuft, wie sie skaliert ist und ob neue Logs Fehler zeigen.
date: 2027-01-14
products: scalingo
lang: de
translation: check-a-scalingo-app-after-a-deployment-in-claude
source: 6c4480102b6ffcb21488a591301c69c3b1a9a81ae0f27b7864a5a71c0f062267
---
Du kannst Claude, ChatGPT oder Cursor bitten, eine Scalingo-App nach einem Deployment zu prüfen. Die KI liest den Status des letzten Deployments, den Zustand der App, die Anzahl und Größe ihrer Container und die neuesten Logzeilen. Dann sagt sie dir, ob du dich um etwas kümmern musst. Füge `https://scalingo.usefulapi.io/mcp` als MCP-Server hinzu und stelle deine Frage in normalen Worten.

## Mit welcher Frage fange ich an?

> War das letzte Deployment von my-app erfolgreich? Prüfe die Container und die letzten 200 Logzeilen auf Fehler.

Ersetze my-app durch den Namen deiner App. Du kannst die KI auch nach den letzten zehn Deployments oder den Ereignissen der letzten 24 Stunden fragen oder sie bitten, dieselbe Prüfung für mehrere Apps durchzuführen.

## Was macht die KI Schritt für Schritt?

1. Wenn du den genauen Namen nicht nennst, listet sie deine Apps mit `scalingo_list_apps` auf. Die Liste enthält deine eigenen Apps und die Apps, für die du als Collaborator eingetragen bist.
2. Sie liest die neuesten Deployments mit `scalingo_list_deployments`. Jedes Deployment hat einen Status und ein Erstellungsdatum. Der Eintrag kann auch eine Git-Referenz enthalten und angeben, wer das Deployment gestartet hat. Die Statuswerte queued, building, pushing und starting zeigen an, dass das Deployment noch läuft. Warte und frage dann erneut. Die endgültigen Statuswerte sind success, aborted, build-error, crashed-error (die App ist nicht gestartet), timeout-error (die App ist nicht innerhalb von 60 Sekunden gestartet) und hook-error (der Postdeploy-Befehl ist fehlgeschlagen).
3. Sie liest den Zustand der App mit `scalingo_get_app`, zum Beispiel running, stopped, crashed, restarting, scaling oder booting. Scalingo verwendet „crashed“ für eine App, die mehr als 12-mal hintereinander abgestürzt ist. Ein erfolgreiches Deployment beweist nicht, dass die App jetzt funktioniert. Darum prüft die KI beides.
4. Sie liest die Containertypen mit `scalingo_list_containers`: den Namen (zum Beispiel web oder worker), die Anzahl und die Größe für jeden Typ. Diese Angaben beschreiben die Containerkonfiguration der App. Das Tool zeigt den Zustand einzelner Container nicht an. Für die CPU-, Speicher- und Swap-Nutzung jedes Containers verwendet die KI `scalingo_get_app_stats`.
5. Sie liest die letzten Logzeilen mit `scalingo_get_app_logs`. Standard sind 50 Zeilen, das Maximum sind 1.000 Zeilen pro Aufruf. Scalingo garantiert die Reihenfolge der Zeilen nicht. Die KI muss sie darum nach ihren Zeitstempeln sortieren. Wenn der Download der Logs fehlschlägt, enthält die Antwort keine Logzeilen. Dann ist die Prüfung der Logs nicht vollständig: Frage erneut oder öffne den Tab „Logs“ im Scalingo-Dashboard.
6. Um zu sehen, ob ein Fehler neuer ist als das Deployment, liest sie das Deployment-Ereignis mit `scalingo_list_app_events`. Dieses Ereignis kann den Zeitpunkt enthalten, zu dem das Deployment fertig war. Das Erstellungsdatum reicht nicht aus, weil die vorherige Version noch Logzeilen schreiben kann, während die neue Version gebaut wird. Die KI vergleicht den Abschlusszeitpunkt mit dem Zeitstempel der Logzeile. Das zeigt, ob der Fehler nach dem Abschluss des Deployments protokolliert wurde, aber es beweist nicht, von welcher Version er stammt. Nach einem erfolgreichen Deployment haben alte Container bis zu 30 Sekunden Zeit, um sich zu beenden. Nach einem fehlgeschlagenen Deployment kann die vorherige Version weiterlaufen.
7. Dieselben Ereignisse zeigen Neustarts und Skalierungen. Du kannst sie auf die letzten 1 bis 72 Stunden begrenzen. Ein Neustart-Ereignis kann einen Grund nennen, zum Beispiel einen unerwarteten Fehler.

Die Logs der App sind nicht die Build-Ausgabe. Wenn ein Deployment mit build-error endet, öffne es im Scalingo-Dashboard, um die Build-Ausgabe zu lesen. Bei crashed-error und hook-error sieh dir zuerst die Logs der App an. Mit der Rolle Limited Collaborator kannst du die Build-Ausgabe nur für Deployments der letzten 7 Tage lesen. Auch ältere Logzeilen können fehlen: Scalingo verschiebt sie in ein Archiv, wenn das Log groß wird, und `scalingo_get_app_logs` liest nur die neuesten Zeilen.

Scalingo erlaubt 60 API-Anfragen pro Minute. Wenn Scalingo einen Aufruf mit HTTP 429 ablehnt, warte etwa eine Minute und bitte die KI dann, weiterzumachen. Jeder erfolgreiche Aufruf eines Scalingo-Tools wird einmal auf dein UsefulAPI-Tarifkontingent angerechnet. Der Server versucht, einen fehlgeschlagenen Aufruf wieder gutzuschreiben.

## Kann die KI meine App neu starten oder ändern?

Die Prüfung oben liest nur Daten. Der Server hat vier Tools, die auf deine App einwirken: `scalingo_restart_app`, `scalingo_scale_app`, `scalingo_set_variables` und `scalingo_trigger_deployment`. Sie handeln, sobald die KI sie aufruft, und haben keinen Vorschauschritt. Bitte die KI, dir die App und die genaue Änderung zu zeigen, bevor sie eines davon aufruft. Wenn du beim Verbinden **Read only** wählst, blendet der Server diese vier Tools für diese Verbindung aus und lehnt Aufrufe dieser Tools ab. Dein KI-Client kann vor jedem Tool-Aufruf um Zustimmung bitten. Das hängt vom Client und seinen Einstellungen ab.

**Read only** verbirgt keine Geheimnisse. Wenn du mit deiner Scalingo-Rolle die Werte der Umgebungsvariablen einsehen darfst, gibt `scalingo_list_variables` sie zurück, zum Beispiel API-Schlüssel und Datenbank-URLs. Die Prüfung braucht dieses Tool nicht. Auch die Ereignisse einer App können nach einer Änderung der Variablen 24 Stunden lang deren Werte enthalten. Auch deine Logzeilen können personenbezogene Daten oder Geheimnisse enthalten. Der KI-Client erhält die Daten, die ein Tool zurückgibt. Sag der KI darum, dass sie die Variablen und die Ereignisse nicht lesen soll, wenn du diese Werte nicht im Chat haben möchtest.

Die Tools für dein UsefulAPI-Konto sind davon getrennt. `scalingo_usage_status` zeigt deine Nutzung und deinen Tarif. `scalingo_upgrade` gibt Tarifoptionen oder einen Zahlungslink; ein Wechsel von Pro zu Pro+ erfordert eine Bestätigung. `scalingo_cancel_subscription` erfordert ebenfalls eine Bestätigung und beendet das Abonnement zum Ende des aktuellen Zeitraums. `scalingo_request_feature` sendet uns einen Funktionswunsch. Diese Tools ändern deine Scalingo-Apps nicht.

## Was brauche ich dafür?

Ein Scalingo-Konto mit einer App in der Region osc-fr1 und einen API-Token. Der Server liest nur Daten aus dieser Region. Erstelle den Token im Scalingo-Dashboard im Bereich für API-Tokens in deinem Profil; er beginnt mit tk-us-. Wenn du dem Token eine begrenzte Laufzeit gibst, stell die Verbindung nach Ablauf mit einem neuen Token wieder her. Für diese Prüfung reicht **Read only** beim Verbinden.

Die [Scalingo-Einrichtung](/scalingo/) beschreibt die Schritte für Claude, ChatGPT, Cursor und andere MCP-Clients.
