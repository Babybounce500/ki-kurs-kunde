# Funnel-Vorlage: Lead-Magnet (Gratis-Download)

Ein Funnel mit drei Seiten: Landing mit Anmeldung, Danke-Seite mit Download, Bestätigung per Mail. Ziel: aus einem Besucher eine bestätigte E-Mail-Adresse machen, im Austausch gegen einen echten Nutzen.

Für wen: Coaches, Berater, alle, die am Anfang stehen und eine erste Liste aufbauen wollen.

## Ablauf

```
[Anzeige / Post / Link]
        |
        v
01-landing.html   Nutzen + Anmeldung (E-Mail, Einwilligung)
        |  Formular (ohne action nur Weiterleitung, mit action Absenden)
        v
02-danke.html     Download-Link + Hinweis auf Bestätigung   (noindex)
        |
        v
03-bestaetigung.html   Erklärt den Double-Opt-in-Klick
        |
        v
[Mail 1: Bestätigung] -> [Mail 2: Lieferung] -> [Mail 3: Nachfassen nach 3 Tagen]
```

## Kennzahl je Übergang

| Übergang | Kennzahl | Formel | Faustwert |
|---|---|---|---|
| Besucher → Anmeldung | Anmeldequote | Anmeldungen / Besucher der Landing | 20 bis 40 % bei warmem Traffic gilt als Richtwert, nicht belegt |
| Anmeldung → Bestätigung | Bestätigungsquote | Bestätigte / Anmeldungen | Hoch ist gut. Niedrig heißt oft: Mail im Spam, Text unklar |
| Bestätigung → Download | Öffnungsquote der Lieferung | geöffnete Lieferungs-Mails / bestätigte | Ohne Messung gibt es keine Aussage |
| Bestätigung → Angebot | Klickrate Nachfass-Mail | Klicks / Zustellungen | Richtwert, bitte selbst messen |

Richtwerte sind keine Zusage. Miss deine eigenen Zahlen über drei bis vier Wochen, bevor du etwas änderst.

## 10-Minuten-Anpassung in 5 Schritten

1. **Ordner kopieren** und umbenennen, z. B. `mein-funnel`.
2. **config.js öffnen** und `anbieter`, `magnetTitel`, `versprechen`, `kontaktMail` eintragen. Farbe nur ändern, wenn der Kontrast stimmt.
3. **Download vorbereiten:** PDF in den Ordner legen oder https-Link eintragen (`downloadLink`).
4. **Texte im HTML anpassen:** die drei Inhaltspunkte auf 01-landing.html, die Formulierungen in 02 und 03.
5. **Mails in MAILS.md** übernehmen und in deinen Versanddienst einfügen. Abmeldelink ist Pflicht.

## Formular einbinden

Ohne `action` senden die Formulare in dieser Vorlage nichts (Demo). Sie prüfen die Pflichtfelder und leiten nur weiter. Mit `action` wird nach bestandener Prüfung (Pflichtfelder, Einwilligung) wirklich abgesendet; der Formular-Dienst muss danach auf die Folgeseite weiterleiten.

- An der Stelle `<!-- HIER Formular-Dienst/Endpunkt eintragen -->` in 01-landing.html ein `action` mit dem Endpunkt deines Formular-Dienstes und `method="post"` setzen. Das `data-next`-Attribut stehen lassen: Die Prüfung der Pflichtfelder und der Einwilligung hängt daran.
- Oder ein `mailto:`-Link als einfache Variante (weniger komfortabel, Adresse ist dann öffentlich lesbar).
- Wenn Daten gespeichert werden: Datenschutzerklärung um den Dienst ergänzen (Empfänger, Speicherdauer, Drittland, falls zutreffend).

## Option: Download erst nach Bestätigung

Bei Double-Opt-in ist der Download auf der Danke-Seite schneller, aber nicht an die Bestätigung gekoppelt. Wenn du das trennen willst, entferne den Download-Button aus 02-danke.html und setze den Link in Mail 1 (Bestätigung) oder Mail 2 (Lieferung). Danach ist der Download nur nach dem Klick möglich.

## Go-live-Checkliste

- [ ] Impressum, Datenschutz, AGB auf rechtliches.html durch echte Texte ersetzt und geprüft
- [ ] Datenschutz nennt Versanddienst, Hosting, Rechtsgrundlage, Widerruf
- [ ] Double-Opt-in aktiv, Bestätigungs-Mail getestet
- [ ] Abmeldelink in jeder Mail
- [ ] Download getestet (Link funktioniert, Datei öffnet)
- [ ] Test am Handy (iOS und Android) und per Tastatur durchgeklickt
- [ ] noindex auf 02 und 03 bewusst gesetzt (oder entfernt, wenn gewollt)
- [ ] Keine erfundenen Zahlen, Testimonials oder Fristen auf den Seiten
- [ ] Kontrast geprüft, falls die Farbe geändert wurde

## Anpass-Prompt für eine KI

Kopiere den folgenden Block in eine KI deiner Wahl. Füge danach deine Angaben an.

```
Du passt eine statische HTML-Vorlage für einen Lead-Magnet-Funnel an. Regeln:
- Nur HTML, CSS und JavaScript, keine Frameworks, keine CDNs, keine externen Schriften, keine Tracker.
- Alle Werte in config.js (window.FUNNEL) ändern, nicht im HTML hart codieren.
- Ohne `action` senden die Formulare nichts (Demo). Behalte `data-next` (Prüfung und Weiterleitung hängen daran) und den Kommentar "HIER Formular-Dienst/Endpunkt eintragen". Mit `action` muss der Formular-Dienst nach dem Absenden auf die Folgeseite weiterleiten (dort im Dienst einstellen). Den sichtbaren Demo-Hinweis im Formular dann entfernen.
- Keine Heilversprechen, keine Einkommensversprechen, keine erfundenen Fristen oder Testimonials.
- Einwilligungs-Checkbox bleibt NICHT vorangekreuzt. Datenschutz-Verweis bleibt.
- Zahlungslinks nur als Platzhalter, keinen Anbieter nennen.
- Schreibe auf Deutsch, du-Form, kurze Sätze.

Meine Angaben:
- Mein Angebot: [z. B. Checkliste zu Thema X für Zielgruppe Y]
- Mein Name oder Firma: [...]
- Nutzen in einem Satz: [...]
- Akzentfarbe: [Hex oder leer]

Aufgabe: Passe config.js und die Texte in 01 bis 03 an meine Angaben an. Liste danach auf, welche Dateien du geändert hast.
```

## Hinweis

Keine Rechtsberatung. Diese Vorlage enthält nur Platzhalter. Vor dem Livegang müssen Impressum, Datenschutz und AGB von einer Fachperson geprüft werden.
