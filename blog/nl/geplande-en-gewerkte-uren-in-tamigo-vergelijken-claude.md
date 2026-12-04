---
title: Vergelijk in Claude de geplande en gewerkte uren uit Tamigo
description: Laat Claude, ChatGPT of Cursor per medewerker het geplande rooster vergelijken met de gewerkte uren in Tamigo, voordat je de salarissen verwerkt.
date: 2026-12-08
products: tamigo
lang: nl
translation: compare-planned-and-worked-hours-in-tamigo-in-claude
source: 278491f64cfa1c12e74c39e8c5f93a952b937227b61ef7aad6399fd82c47f09d
---
Je kunt Claude, ChatGPT of Cursor vragen om de geplande uren en de gewerkte uren in Tamigo te vergelijken, per medewerker en per dag. De AI leest de diensten van een periode, zet het geplande rooster naast de urenregistratie en toont de verschillen die je vóór de salarisverwerking wilt controleren. Voeg `https://tamigo.usefulapi.io/mcp` toe als MCP-server en stel je vraag in gewone woorden.

## Met welke vraag begin ik?

> Vergelijk de geplande en gewerkte uren per medewerker in Tamigo over vorige week. Wie werkte meer of minder dan gepland?

Je kunt ook één afdeling of een andere periode opgeven, of aangeven hoe groot het verschil in uren minimaal moet zijn. Je kunt ook om het oorspronkelijke rooster vragen, om te zien hoe het geplande rooster veranderde.

## Wat doet de AI stap voor stap?

1. Als je een afdeling noemt, zoekt de AI de afdelings-ID op met `tamigo_list_departments`, en leest de volgende antwoorden als de afdeling niet in het eerste staat. Voor een bovenliggende afdeling vraagt de AI die tool om ook bovenliggende afdelingen te tonen. Als je geen afdeling noemt, haalt de AI de diensten van alle afdelingen op.
2. De AI leest de diensten van je periode met `tamigo_list_shifts`. Elke rij bevat voor één medewerker op één dag het oorspronkelijke rooster, het geplande (huidige) rooster en de gewerkte uren uit de urenregistratie. Als Tamigo die gegevens heeft, staan ook de afdeling, het e-mailadres en het loonnummer in de rij. De waarden zijn in uren. Een antwoord bevat standaard maximaal 200 rijen; je kunt maximaal 1.000 rijen per antwoord opvragen. Bij een groot antwoord kan het aantal rijen lager uitvallen. De AI moet de tool opnieuw aanroepen met de offset uit het antwoord, totdat het antwoord geen offset meer bevat. Als het antwoord van Tamigo te groot is, haalt de AI de diensten per afdeling of voor een kortere periode op. Als een antwoord meldt dat een record is ingekort, zijn de weggelaten velden niet via deze tool beschikbaar.
3. Als de AI de namen van de medewerkers nodig heeft, leest hij die met `tamigo_list_employees`.
4. Per medewerker telt de AI de geplande en de gewerkte uren over de periode op en toont het verschil (gewerkt min gepland). De AI vermeldt op welke dagen de uren afwijken, bijvoorbeeld gewerkte uren op een dag zonder geplande dienst, of een geplande dienst zonder gewerkte uren. Een waarde die Tamigo niet geeft, moet de AI als ontbrekend tonen, niet als nul.
5. Als je erom vraagt, vergelijkt de AI ook het oorspronkelijke rooster dat Tamigo geeft met het geplande rooster. Dat toont de netto wijziging per dag, niet elke aanpassing.
6. Als je naar één verschil vraagt, haalt de AI met `tamigo_list_absences` de afwezigheden op die geheel of gedeeltelijk met dezelfde datums overlappen, en zoekt op medewerker en datum naar overeenkomsten. Elke afwezigheid vermeldt het soort afwezigheid, wanneer die begint en eindigt, en of de verlofaanvraag is goedgekeurd of afgewezen. De afwezigheid dient alleen als context: het antwoord koppelt haar niet aan een dienst.
7. Als je de uren met het contract wilt vergelijken, leest de AI de contracturen met `tamigo_list_employee_details`. Een antwoord bevat standaard maximaal 50 medewerkers; je kunt maximaal 500 medewerkers per antwoord opvragen. De AI gaat verder met de pagina en de offset uit elk antwoord, tot er geen volgende pagina meer is. De server verwijdert de bekende velden voor bankrekening en identiteitsnummer uit deze gegevens.

De AI vergelijkt de getallen. De AI beslist niet welke uren juist zijn. Tamigo en de regels voor je salarisverwerking bepalen wat er wordt uitbetaald.

Geslaagde aanroepen voor Tamigo-gegevens tellen mee voor je abonnement. Bij een mislukte aanroep probeert de server die niet mee te tellen voor je verbruik.

## Kan de AI uren in Tamigo wijzigen?

Ja, als je erom vraagt. `tamigo_register_attendance` stuurt in- en uitkloktijden naar de urenregistratie. Daardoor kunnen de gewerkte uren wijzigen en kan de salarisverwerking veranderen. Een tweede aanroep maakt de eerste niet ongedaan. `tamigo_upload_daily_revenue` importeert de dagomzet per afdeling; als er voor die afdeling op die datum al omzet is vastgelegd, kan Tamigo die overschrijven. Geen tool op deze server wijzigt het rooster of verwijdert gegevens. De server instrueert de AI om jouw toestemming te vragen voordat die Tamigo-gegevens wijzigt. De server vraagt zelf niet om die toestemming. Je AI-client kan ook voor elke aanroep om toestemming vragen; dat hangt af van de client en de instellingen. Bij het koppelen kun je **Read only** kiezen in plaats van de standaard volledige toegang: de server verbergt dan beide tools en weigert aanroepen ervan.

De UsefulAPI-accounttools staan hier los van, en ze blijven beschikbaar met **Read only**. Met `tamigo_usage_status` bekijk je je gebruik en abonnement. `tamigo_upgrade` geeft abonnementsopties of een betaallink; een wijziging van Pro naar Pro+ vereist bevestiging. `tamigo_cancel_subscription` vraagt ook om bevestiging en beëindigt het abonnement aan het einde van de lopende periode. Met `tamigo_request_feature` vraag je ons om een functie toe te voegen. Deze tools veranderen geen Tamigo-gegevens.

## Wat heb ik nodig?

Een Tamigo-applicatienaam en -applicatiesleutel. Een Tamigo-beheerder maakt die aan onder **Configuration → Web Services (API)**. Mogelijk moet de API voor webservices in je Tamigo-pakket worden geactiveerd.

Bekijk [hoe je Tamigo koppelt](/tamigo/) aan Claude, ChatGPT, Cursor en andere MCP-clients.
