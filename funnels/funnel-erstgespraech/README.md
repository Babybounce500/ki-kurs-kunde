# Funnel-Vorlage: Erstgespräch (Bewerbung und Qualifizierung)

Ein Funnel mit vier Seiten: Landing, Kurzfragebogen mit Ausschluss-Logik, Terminbuchung, Bestätigung. Ziel: nur passende Anfragen in den Kalender bringen, höflich umleiten, wo es nicht passt.

Für wen: hochpreisige Dienstleistungen, Beratung, Coaching mit persönlichem Erstgespräch.

## Ablauf

```
[Anzeige / Post / Link]
        |
        v
01-landing.html          Nutzen, für wen, Ablauf, Einstieg
        |
        v
02-kurzfragebogen.html   4 Fragen, Fortschrittsbalken
        |  Ergebnis: ja oder nein (nur dieses Ergebnis wird übergeben)
        v
03-termin.html           ja: Terminbuchung   |   nein: Leitfaden
        |
        v
04-bestaetigung.html     Bestätigung, Vorbereitung   (noindex)
```

Mails: Terminbestätigung (sofort), Erinnerung 24 h vorher, Nachfassen nach dem Gespräch. Texte in MAILS.md.

## Kennzahl je Übergang

| Übergang | Kennzahl | Formel | Hinweis |
|---|---|---|---|
| Besucher → Fragebogen | Startquote | Starts 02 / Besucher 01 | Richtwert, bitte selbst messen |
| Fragebogen → Terminbuchung | Qualifizierungsquote | ja-Ergebnisse / Abschlüsse 02 | Zeigt, ob der Fragebogen filtert |
| Terminbuchung → Erscheinen | Anwesenheitsquote | Teilnehmende / Buchungen | Ohne Erinnerungs-Mail niedriger |
| Gespräch → Abschluss | Abschlussquote | Kunden / Gespräche | Hängt stark vom Angebot ab |

Kosten je gebuchtem Termin sind die Kennzahl, die zählt. Richtwerte sind keine Zusage.

## 10-Minuten-Anpassung in 5 Schritten

1. **Ordner kopieren** und umbenennen.
2. **config.js:** `anbieter`, `angebotTitel`, `versprechen`, `dauerText`, `kontaktMail`, `mindestbudgetText`.
3. **Fragen im HTML anpassen** in 02-kurzfragebogen.html. Maximal vier, damit die Quote hoch bleibt.
4. **Ausschluss-Antwort prüfen:** Welche Antwort führt zum "nein"-Ergebnis? Nur eine klare Grenze wählen (z. B. Budget), keine persönliche Bewertung.
5. **Buchungsdienst einbetten** an der Stelle `[Terminbuchung hier einbetten]` in 03. Leitfaden-Link in config.js (`leitfadenLink`).

## Formular und Übergabe

Ohne `action` speichert und sendet die Vorlage nichts. Sie leitet nur weiter, mit `qualifiziert=ja` oder `qualifiziert=nein` in der Adresse.
Mit `action` wird nach bestandener Prüfung abgesendet (Doppelklick wird abgefangen). Das Ergebnis merkt sich das Skript im Browser (sessionStorage), sodass `03-termin.html` Termin oder Leitfaden auch dann richtig zeigt, wenn der Formular-Dienst ohne Parameter weiterleitet. Der Dienst muss auf `03-termin.html` weiterleiten (dort im Dienst einstellen). Wird die Seite in einem anderen Browser oder Tab geöffnet, fehlt das Ergebnis: dann ist `03-termin.html?qualifiziert=ja` bzw. `?qualifiziert=nein` als Weiterleitung nötig.

- Antworten sollen **nicht** per URL an einen Kalenderdienst übergeben werden. Das sind personenbezogene Daten in der Adresszeile. Der Buchungsdienst fragt nur, was er braucht.
- Wenn du Antworten speichern willst: Formular-Dienst anschließen, in der Datenschutzerklärung nennen, Einwilligung einholen.
- `[HIER Formular-Dienst/Endpunkt eintragen]`-Kommentar in 02 ersetzen, wenn du einen Dienst nutzt.

## Go-live-Checkliste

- [ ] Impressum, Datenschutz, AGB auf rechtliches.html durch echte Texte ersetzt und geprüft
- [ ] Datenschutz nennt Buchungsdienst, E-Mail-Dienst, Hosting, ggf. Drittland
- [ ] Buchungsdienst-Einbettung getestet (Termin buchen, Bestätigung kommt an)
- [ ] Erinnerungs-Mail getestet
- [ ] Ja- und Nein-Zweig in 03 getestet (mit ?qualifiziert=ja und ?qualifiziert=nein)
- [ ] Test am Handy und per Tastatur
- [ ] Zitate auf 01 durch echte Stimmen ersetzt oder entfernt (mit Einwilligung)
- [ ] Keine Versprechen über Ergebnisse oder Umsatz

## Anpass-Prompt für eine KI

Kopiere den folgenden Block in eine KI deiner Wahl. Füge danach deine Angaben an.

```
Du passt eine statische HTML-Vorlage für einen Erstgespräch-Funnel an. Regeln:
- Nur HTML, CSS und JavaScript, keine Frameworks, keine CDNs, keine externen Schriften, keine Tracker.
- Werte in config.js (window.FUNNEL) ändern, nicht im HTML hart codieren, wo ein data-cfg-Attribut steht.
- Der Fragebogen hat höchstens vier Fragen. Die Ausschluss-Antwort (data-ausschluss) bleibt eine höfliche Weiterleitung.
- Keine Antworten in der Adresszeile übergeben, außer dem Ergebnis ja oder nein.
- Ohne `action` senden die Formulare nichts (Demo). Mit `action` und `method="post"` wird nach bestandener Prüfung abgesendet; `data-next` bleibt stehen. Behalte den Kommentar "HIER Formular-Dienst/Endpunkt eintragen".
- Keine Heilversprechen, keine Einkommensversprechen, keine erfundenen Testimonials. Zitate als Beispiel kennzeichnen.
- Keine Buchungs- oder Zahlungsanbieter nennen, nur Platzhalter.
- Schreibe auf Deutsch, du-Form, kurze Sätze.

Meine Angaben:
- Mein Angebot: [...]
- Dauer des Gesprächs: [...]
- Vier Fragen und ihre Antworten: [...]
- Welche Antwort ist die Ausschluss-Antwort: [...]
- Mein Name oder Firma: [...]
- Akzentfarbe: [Hex oder leer]

Aufgabe: Passe config.js und die Texte in 01 bis 04 an. Lass die Platzhalter für Buchungseinbettung und Rechtstexte stehen. Liste danach auf, welche Dateien du geändert hast.
```

## Hinweis

Keine Rechtsberatung. Diese Vorlage enthält nur Platzhalter. Vor dem Livegang müssen Impressum, Datenschutz und AGB von einer Fachperson geprüft werden.
