# Funnel-Vorlage: Tripwire (Einstiegsangebot mit One-Time-Offer)

Ein Funnel mit vier Seiten: Landing mit klarem Einstiegsprodukt, Bestellung mit Pflicht-Zustimmungen, ein einmaliges Zusatzangebot, Danke-Seite. Ziel: einen kleinen, ehrlichen Erstkauf auslösen und dem Käufer einmal sinnvoll einen nächsten Schritt zeigen.

Für wen: günstige Einstiegsprodukte, digitale Vorlagen, kleine Kurse.

## Ablauf

```
[Anzeige / Post / Link]
        |
        v
01-landing.html        Einstiegsprodukt, Preis, Nutzen
        |
        v
02-bestellung.html     Übersicht, AGB und Widerruf (nicht vorangekreuzt), Zahlungslink  (noindex)
        |  Zahlung beim Zahlungsdienst
        v
03-zusatzangebot.html  EIN Angebot: Ja (Zahlung) oder Nein danke       (noindex)
        |
        v
04-danke.html          Zugang, nächste Schritte, je nach Entscheidung  (noindex)
```

Mails: Bestellbestätigung mit Zugang (sofort), Onboarding nach einem Tag. Texte in MAILS.md.

## Kennzahl je Übergang

| Übergang | Kennzahl | Formel | Hinweis |
|---|---|---|---|
| Besucher → Bestellung | Klickquote Landing | Klicks auf 02 / Besucher 01 | Richtwert, bitte selbst messen |
| Bestellung → Kauf | Kaufquote Erstkauf | Käufe / Besucher 02 | Hängt stark von Preis und Angebot ab |
| Kauf → Zusatz | Zusatzquote | Ja-Entscheidungen / Käufe | Der wichtigste Wert für den Funnel |
| Gesamt | Umsatz je Besucher | Gesamtumsatz / Besucher 01 | Zeigt, ob der Einstieg sich lohnt |

Richtwerte sind keine Zusage. Ein One-Time-Offer ist nur gut, wenn das Zusatzangebot wirklich passt.

## 10-Minuten-Anpassung in 5 Schritten

1. **Ordner kopieren** und umbenennen.
2. **config.js:** `anbieter`, `produktname`, `versprechen`, `preisText`, `kontaktMail`, `farbe` (nur mit Kontrollblick).
3. **Zusatzangebot:** `zusatzProdukt`, `zusatzPreisText` eintragen. Inhalt auf 03 anpassen.
4. **Zahlungslinks:** `zahlungsLink` und `zusatzZahlungsLink` als fertige https-Links eintragen. Zugangslink in `zugangsLink`.
5. **Texte im HTML prüfen:** Nur beschreiben, was du wirklich lieferst. Platzhalter in 01, 03, 04 ersetzen.

## Zahlung und Rückkehr

- Die Vorlage fragt **keine Zahlungsdaten** ab. Das macht der Zahlungsdienst, den du selbst wählst.
- Die Rückkehr-Adresse beim Zahlungsdienst auf die Danke-Seite setzen: für Ja `04-danke.html?zusatz=ja`, für Nein `04-danke.html?zusatz=nein`. Die Seite zeigt dann den passenden Text.
- Ohne https-Link zeigt jeder Zahlungs-Button einen Hinweis statt eines kaputten Links.
- Preis immer inkl. MwSt. angeben. Widerruf für digitale Inhalte auf rechtliches.html ausfüllen.
- Keine erfundene Knappheit. Eine Frist nur mit echtem Datum (`fristEnde`), sonst kein Countdown.

## Formular

Auf 02 gibt es keine Formularfelder außer den zwei Zustimmungen. Sie sind nicht vorangekreuzt und werden vor der Weiterleitung geprüft. Wenn du eine Kontaktanfrage ergänzt, gilt die Formular-Regel: Endpunkt eintragen, Datenschutz ergänzen.

## Go-live-Checkliste

- [ ] Widerrufsbutton (§ 356a BGB): Auf der Bestellseite steht ein Platzhalter "Vertrag hier widerrufen". Ersetze ihn durch eine echte Widerrufsfunktion (während der gesamten Widerrufsfrist gut sichtbar erreichbar, verschickt eine Eingangsbestätigung) und lass sie juristisch prüfen. Der Platzhalter ist kein Rechtstext.
- [ ] Impressum, Datenschutz, AGB, Widerruf auf rechtliches.html durch echte Texte ersetzt und geprüft
- [ ] Widerrufs-Zustimmung auf 02 ist nicht vorangekreuzt und wirkt rechtlich wie gewünscht (Fachperson prüfen)
- [ ] Zahlungslinks beider Stufen getestet, Rückkehr-Adressen gesetzt
- [ ] Zugangslink funktioniert, Bestellbestätigung kommt an
- [ ] Preise inkl. MwSt. auf allen Seiten
- [ ] Test am Handy (iOS und Android) und per Tastatur
- [ ] noindex auf 02, 03 und 04 bewusst gesetzt
- [ ] Keine erfundenen Fristen, Zahlen oder Testimonials

## Anpass-Prompt für eine KI

Kopiere den folgenden Block in eine KI deiner Wahl. Füge danach deine Angaben an.

```
Du passt eine statische HTML-Vorlage für einen Tripwire-Funnel an. Regeln:
- Nur HTML, CSS und JavaScript, keine Frameworks, keine CDNs, keine externen Schriften, keine Tracker.
- Werte in config.js (window.FUNNEL) ändern, nicht im HTML hart codieren, wo ein data-cfg-Attribut steht.
- Keine Zahlungsdaten-Felder. Zahlung nur über den Link in config.js. Keinen Zahlungsanbieter nennen.
- Keine erfundene Knappheit, keine erfundenen Fristen, keine Testimonials. Das One-Time-Offer muss ehrlich sein.
- Die Zustimmungs-Checkboxen auf 02 bleiben NICHT vorangekreuzt.
- Preise immer inkl. MwSt. Keine Heil-, Einkommens- oder Erfolgsversprechen.
- Schreibe auf Deutsch, du-Form, kurze Sätze.

Meine Angaben:
- Mein Einstiegsprodukt: [...]
- Mein Zusatzangebot und sein Preis: [...]
- Preis Einstieg: [...]
- Mein Name oder Firma: [...]
- Akzentfarbe: [Hex oder leer]

Aufgabe: Passe config.js und die Texte in 01, 03 und 04 an. Lass Zahlungslinks, Zugangslink und Rechtstexte als Platzhalter stehen. Liste danach auf, welche Dateien du geändert hast.
```

## Hinweis

Keine Rechtsberatung. Diese Vorlage enthält nur Platzhalter. Vor dem Livegang müssen Impressum, Datenschutz, AGB und Widerruf von einer Fachperson geprüft werden.
