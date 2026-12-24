# Funnel-Vorlage: Webinar (Live oder Replay mit Angebot)

Ein Funnel mit fünf Seiten: Anmeldung, Danke mit Kalenderdatei, Erinnerung, Live-Raum mit Video, Angebot. Ziel: Vertrauen in einer Stunde aufbauen und danach ein Angebot machen.

Für wen: Kurse, Beratung, alle, die eine Stunde Inhalt geben und danach ein Angebot haben.

## Ablauf

```
[Anzeige / Post / Link]
        |
        v
01-anmeldung.html   Titel, Termin, 3 Lerninhalte, Anmeldung
        |  Formular (ohne action nur Weiterleitung, mit action Absenden)
        v
02-danke.html       Kalenderdatei (.ics), Hinweis Bestätigung    (noindex)
        |
        v
03-erinnerung.html  Countdown (mit echtem Datum), Vorbereitung    <- Mail 2 und 3 verlinken hierher
        |
        v
04-live.html        Video-Platzhalter, Kernfragen, Replay-Link    <- Mail 3 verlinkt hierher
        |
        v
05-angebot.html     Angebot, Preis, Zahlungslink                  (noindex)  <- Mail 4 verlinkt hierher
```

Mails: Bestätigung (sofort), Erinnerung 24 h vorher, Start 1 h vorher, Replay und Angebot nach dem Webinar. Texte in MAILS.md.

## Kennzahl je Übergang

| Übergang | Kennzahl | Formel | Faustwert |
|---|---|---|---|
| Besucher → Anmeldung | Anmeldequote | Anmeldungen / Besucher 01 | Richtwert, nicht belegt. Bitte selbst messen |
| Anmeldung → Erscheinen | Anwesenheitsquote | Teilnehmende live / Anmeldungen | Ohne Messung keine Aussage |
| Erscheinen → Angebotsklick | Klickrate Angebot | Klicks auf 05 / Teilnehmende live | Stark vom Inhalt abhängig |
| Angebot → Kauf | Kaufquote | Käufe / Besucher 05 | Richtwert, bitte selbst messen |

Richtwerte sind keine Zusage. Miss drei bis vier Termine, bevor du etwas umstellst.

## 10-Minuten-Anpassung in 5 Schritten

1. **Ordner kopieren** und umbenennen.
2. **config.js:** `anbieter`, `webinarTitel`, `versprechen`, `terminAnzeige`, `kontaktMail`.
3. **Termin eintragen:** `terminStart` im Format `2027-01-20T19:00`. Erst dann gibt es die .ics-Datei und den Countdown. Ohne Datum bleibt beides aus.
4. **Inhalte im HTML:** die drei Lerninhalte auf 01, die drei Kernfragen auf 04, das Angebot auf 05.
5. **Video einbetten** an der Stelle `[Videoeinbettung hier einfügen]` in 04. Replay-Link in 04 eintragen.

## Formular einbinden

Ohne `action` senden die Formulare nichts (Demo). Sie prüfen die Pflichtfelder und leiten nur weiter. Mit `action` wird nach bestandener Prüfung (Pflichtfelder, Einwilligung) wirklich abgesendet; der Formular-Dienst muss danach auf die Folgeseite weiterleiten.

- In 01-anmeldung.html an der Stelle `<!-- HIER Formular-Dienst/Endpunkt eintragen -->` das `action` mit dem Endpunkt deines Formular-Dienstes und `method="post"` setzen. Das Attribut `data-next` stehen lassen: Die Prüfung der Pflichtfelder und der Einwilligung hängt daran.
- Datenschutzerklärung um den Dienst ergänzen (Empfänger, Speicherdauer, Drittland falls zutreffend).

## Zahlung und Angebot

- `zahlungsLink` in config.js: nur eine https-Adresse wird aktiv. Solange der Platzhalter steht, zeigt der Button einen Hinweis.
- Kein Anbieter ist in der Vorlage genannt. Den Link erhältst du von deinem Zahlungsdienst.
- Preis immer inkl. MwSt. angeben. Widerrufsbelehrung in rechtliches.html ausfüllen.
- Countdown nur mit echter Frist (`fristEnde`). Keine erfundene Knappheit, kein "nur noch heute", wenn es nicht stimmt.
- Replay-Versprechen nur, wenn du das Replay wirklich anbietest.

## Go-live-Checkliste

- [ ] Widerrufsbutton (§ 356a BGB): Auf der Bestellseite steht ein Platzhalter "Vertrag hier widerrufen". Ersetze ihn durch eine echte Widerrufsfunktion (während der gesamten Widerrufsfrist gut sichtbar erreichbar, verschickt eine Eingangsbestätigung) und lass sie juristisch prüfen. Der Platzhalter ist kein Rechtstext.
- [ ] Impressum, Datenschutz, AGB, Widerruf auf rechtliches.html durch echte Texte ersetzt und geprüft
- [ ] Datenschutz nennt Versanddienst, Videodienst, Hosting, Zahlungsdienst
- [ ] Double-Opt-in aktiv, Anmeldung getestet
- [ ] Abmeldelink in jeder Mail
- [ ] Termin stimmt, Zeitzone geprüft, .ics-Datei in einem Kalender geöffnet
- [ ] Video-Einbettung und Replay getestet
- [ ] Zahlungslink getestet (Testkauf im Testmodus des Anbieters, falls verfügbar)
- [ ] Test am Handy (iOS und Android) und per Tastatur durchgeklickt
- [ ] noindex auf 02 und 05 bewusst gesetzt
- [ ] Keine Testimonials ohne Einwilligung, keine erfundenen Zahlen

## Anpass-Prompt für eine KI

Kopiere den folgenden Block in eine KI deiner Wahl. Füge danach deine Angaben an.

```
Du passt eine statische HTML-Vorlage für einen Webinar-Funnel an. Regeln:
- Nur HTML, CSS und JavaScript, keine Frameworks, keine CDNs, keine externen Schriften, keine Tracker.
- Alle Werte in config.js (window.FUNNEL) ändern, nicht im HTML hart codieren, wo ein data-cfg-Attribut steht.
- Ohne `action` senden die Formulare nichts (Demo). Behalte `data-next` (Prüfung und Weiterleitung hängen daran) und den Kommentar "HIER Formular-Dienst/Endpunkt eintragen". Mit `action` muss der Formular-Dienst nach dem Absenden auf die Folgeseite weiterleiten (dort im Dienst einstellen). Den sichtbaren Demo-Hinweis im Formular dann entfernen.
- Countdown und .ics nur mit echtem Datum aus config.js. Keine erfundene Knappheit, keine erfundenen Fristen.
- Keine Heilversprechen, keine Einkommensversprechen, keine erfundenen Testimonials.
- Zahlungslinks nur als Platzhalter, keinen Anbieter nennen. Preis inkl. MwSt.
- Einwilligungs-Checkbox bleibt NICHT vorangekreuzt.
- Schreibe auf Deutsch, du-Form, kurze Sätze.

Meine Angaben:
- Mein Thema und Titel des Webinars: [...]
- Termin (Datum, Uhrzeit, Zeitzone): [...]
- Drei Lerninhalte: [...]
- Mein Angebot nach dem Webinar: [...]
- Mein Name oder Firma: [...]
- Akzentfarbe: [Hex oder leer]

Aufgabe: Passe config.js und die Texte in 01 bis 05 an meine Angaben an. Lass die Platzhalter für Video, Zahlungslink und Rechtstexte stehen. Liste danach auf, welche Dateien du geändert hast.
```

## Hinweis

Keine Rechtsberatung. Diese Vorlage enthält nur Platzhalter. Vor dem Livegang müssen Impressum, Datenschutz, AGB und Widerruf von einer Fachperson geprüft werden.
