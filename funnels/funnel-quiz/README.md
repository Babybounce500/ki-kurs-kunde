# Quiz-Funnel (Vorlage)

**Zweck:** Interessenten mit 6 kurzen Fragen segmentieren, pro Ergebnistyp eine passende Empfehlung zeigen und danach eine E-Mail-Anmeldung für die ausführliche Auswertung anbieten. Passt zu Beratung, Coaching und Handwerk.

Die Vorlage ist lauffähig und zeigt ein ausgedachtes Angebot zu einem KI-Thema. Sie sendet nichts und speichert nichts.

## Ablauf

```
01-start.html ──► 02-quiz.html ──► 03-ergebnis.html ──► 04-danke.html
 Start, Nutzen     6 Fragen,        Ergebnistyp +        Bestätigung
 Quiz starten      Punkte im        Angebot + E-Mail     (Double-Opt-in)
                   Browser          für Auswertung
                                    (Hauptaktion)
```

Weitergabe: Nur `utm_*` und `vorname` werden per URL durchgereicht. Der Ergebnistyp steht als `?typ=a|b|c` in der URL. Keine Cookies, kein localStorage.

## Kennzahl je Übergang

| Übergang | Formel | Faustregel (nicht belegt, nur Orientierung) |
|---|---|---|
| Start → Quiz | Klicks auf „Quiz starten“ / Aufrufe 01-start | Hoch ist gut, wenn Titel und Versprechen passen |
| Quiz-Abschluss | Aufrufe 03-ergebnis / Aufrufe 02-quiz | Zu niedrig = Quiz zu lang oder zu schwer |
| Ergebnis → Angebot | Klicks „Zum Angebot“ / Aufrufe 03-ergebnis | Zeigt, ob der Ergebnistext überzeugt |
| Ergebnis → Anmeldung | Aufrufe 04-danke / Aufrufe 03-ergebnis | Hauptkennzahl des Funnels |

Messen geht über die Zugriffsstatistik deines Hostings oder über UTM-Parameter in den Anzeigen-Links. Jede Analyse-Lösung braucht eine Einwilligung und muss in der Datenschutzerklärung stehen.

## 10-Minuten-Anpassung in 5 Schritten

1. **`config.js` oben:** `anbieter`, `produktname`, `versprechen`, `preisText`, `kontaktMail`, `angebotLink`.
2. **`config.js`, Block `quiz.fragen`:** Fragen und Antworten ersetzen. Jede Antwort vergibt Punkte für `a`, `b` oder `c`.
3. **`config.js`, Block `ergebnisse`:** Titel, Text, `angebotName` und `angebotText` für `a`, `b` und `c` schreiben. Die Schlüssel müssen zu den Punkten in Schritt 2 passen.
4. **Optional Farbe:** `farbe` als Hex-Wert setzen. Weißer Text auf dem Button braucht mindestens 4,5:1 Kontrast. Im Dunkelmodus gilt die Standardfarbe aus `funnel.css`.
5. **Rechtstexte und Mails:** `rechtliches.html` mit deinen geprüften Texten füllen. Die Texte aus `MAILS.md` übernehmen. Danach den Formular-Endpunkt einrichten (siehe unten).

Hinweis: Die Antworten im Quiz sind Beispiele. Sie sollten zu deinem Angebot passen und keine Diagnosen oder Heilversprechen enthalten.

## Formular einrichten (Echtbetrieb)

In `03-ergebnis.html` steht heute eine Demo-Weiterleitung (Skript leitet nur weiter, solange kein `action` gesetzt ist). Zwei Wege:

**A) Formular-Dienst (empfohlen):**
1. Beim Formular-Dienst, den du wählst, ein Formular mit den Feldern `vorname`, `email` und `einwilligung` anlegen. Dort die Weiterleitung nach dem Absenden auf `04-danke.html` einstellen.
2. In `03-ergebnis.html` das `<form>` so ändern: `action="<Endpunkt aus dem Dienst>"` und `method="post"`. Den Kommentar `HIER Formular-Dienst/Endpunkt eintragen` entfernen.
3. `assets/funnel.js` **nicht ändern** und `data-next` im `<form>` stehen lassen. Das Skript prüft Pflichtfelder und Einwilligung und sendet dann an `action`. Ohne `action` leitet es nur weiter (Demo). Wichtig: Das Formular hat `novalidate`. Wer `e.preventDefault()` oder die Prüfung entfernt, hebelt die Einwilligungsprüfung aus. Den sichtbaren Demo-Hinweis („sendet noch nichts“) im Formular entfernen.
4. Datenschutzerklärung ergänzen: Name des Dienstes, Zweck, Speicherdauer, Standort der Server. Bei Diensten außerhalb der EU Angemessenheit prüfen lassen. Mit dem Anbieter einen Auftragsverarbeitungsvertrag abschließen.

**B) mailto: (nur zum Testen):** `action="mailto:<deine Adresse>"` und `enctype="text/plain"`. Es gibt keine Einwilligungsverwaltung und keine Bestätigung. Für echte Anmeldungen nicht geeignet.

Double-Opt-in: Den Bestätigungsmechanismus nutzt du im Formular-Dienst oder in deinem Mailprogramm. Die Vorlage zeigt nur den Hinweis.

## Go-live-Checkliste

- [ ] Impressum, Datenschutz, AGB und (bei digitalen Produkten) Widerrufsbelehrung sind geprüft und eingetragen.
- [ ] Preis steht als „inkl. MwSt.“ auf der Angebotsseite.
- [ ] Formular-Dienst eingerichtet, Datenschutz ergänzt, Double-Opt-in getestet.
- [ ] Testanmeldung mit echter Adresse: Bestätigungsmail kommt an, Auswertung kommt an.
- [ ] Ergebnistexte gelesen: keine Heils-, Einkommens- oder Erfolgsversprechen, keine erfundenen Testimonials.
- [ ] Am Handy getestet (iOS und Android), Hochformat und Querformat.
- [ ] Nur mit Tastatur bedienbar (Tab, Enter, Pfeiltasten im Radio-Feld), sichtbarer Fokus.
- [ ] Hell- und Dunkelmodus geprüft.
- [ ] Alle Links funktionieren, `rechtliches.html` ist erreichbar.
- [ ] Danke-Seite bleibt auf `noindex`. Nur entfernen, wenn sie bewusst indexiert werden soll.

## Anpass-Prompt für eine KI

Kopiere den Block unten in eine KI und hänge deine Angaben an (Angebot, Zielgruppe, Preis, Fragen-Ideen).

```
Du passt eine bestehende Quiz-Funnel-Vorlage an. Die Vorlage besteht aus HTML-Seiten,
assets/funnel.css, assets/funnel.js und config.js. Es gibt kein Build und keine Frameworks,
keine externen Ressourcen (keine CDNs, keine Google Fonts, keine Tracker).

Regeln:
- Ändere NUR config.js, es sei denn ich bitte ausdrücklich um mehr.
- Schreibe auf Deutsch, du-Form, kurze Sätze, keine Fachbegriffe ohne Erklärung.
- Keine Heil-, Einkommens- oder Erfolgsversprechen. Keine erfundene Knappheit oder Testimonials.
- Preise nur als Platzhalter „XX € inkl. MwSt.“, außer ich gebe echte Preise an.
- Keine Zahlungs- oder Kalenderanbieter nennen, keine echten Personen- oder Firmennamen erfinden.
- Quiz: 6 Fragen mit je 3 Antworten. Jede Antwort vergibt Punkte an a, b oder c.
  Die Schlüssel a, b, c müssen in "ergebnisse" stehen. Ergebnisse haben titel, text,
  angebotName, angebotText.

Meine Angaben:
- Angebot: [Name und Kurzbeschreibung]
- Zielgruppe: [wer, was er gerade tut]
- Preis: [Betrag oder Platzhalter]
- Kontakt-Mail: [Adresse oder Platzhalter]
- Gewünschte Ergebnistypen: [z. B. 3 Typen mit Namen]

Gib mir am Ende: die geänderte config.js als vollständigen Block und eine Liste der
Platzhalter, die ich noch ausfüllen muss.
```

## Hinweis

Diese Vorlage ist keine Rechtsberatung. Impressum, Datenschutz, AGB, Widerruf und Werbeaussagen musst du selbst bzw. mit einer Fachperson prüfen lassen.
