# VSL-Funnel: Video-Sales-Letter (Vorlage)

**Zweck:** Ein Erklärvideo bringt Interessenten zu einer Bestellseite. Darunter steht der Angebotstext, und auf der Bestellseite folgt der Kauf. Passt zu digitalen Produkten (Kurse, Vorlagen, Begleitmaterial).

Die Vorlage ist lauffähig und zeigt ein ausgedachtes digitales Angebot zu einem KI-Thema. Sie bestellt nichts und sendet nichts. Der Zahlungslink ist bewusst leer.

## Ablauf

```
01-video-seite.html ──► 02-bestellung.html ──► 03-danke.html
 Video + Angebotstext    Angebot, Preis inkl.    Bestätigung,
 Button "Zur Bestell-    MwSt., Pflichthinweise, nächster Schritt
 seite" (Hauptaktion)    Button "Zahlungspflichtig
                         bestellen" → Zahlungslink
```

Weitergabe: Nur `utm_*` und `vorname` werden per URL durchgereicht. Keine Cookies, kein localStorage.

## Kennzahl je Übergang

| Übergang | Formel | Hinweis |
|---|---|---|
| Video gestartet | Starts / Aufrufe 01 | Zeigt, ob der Einstieg (Hook) trägt |
| Haltequote | Zuschauer bis Minute X / Starts | Zeigt, wo das Video langweilt. Die Textfassung hilft dabei |
| Klick auf Bestellseite | Klicks „Zur Bestellseite“ / Aufrufe 01 | Hauptkennzahl der Seite 01 |
| Klick auf Zahlungsbutton | Klicks „Zahlungspflichtig bestellen“ / Aufrufe 02 | Die „gesunde Mitte“ des Tracking-Ereignisses |
| Kaufquote | Bestellungen / Aufrufe 02 | Endkennzahl. Ohne genug Zahlen nicht interpretieren |

Richtwert aus der Quelle, nicht belegt: Für belastbare Aussagen braucht man viele Besucher. Erst messen, dann ändern. Ein Element pro Test verändern.

Tracking: Die Zahlen kommen aus der Zugriffsstatistik deines Hostings oder aus UTM-Links. Jede Analyse-Lösung braucht eine Einwilligung und muss in der Datenschutzerklärung stehen. Sauberes Tracking (Pixel oder serverseitig) ist die häufigste Fehlerquelle. Bitte vorher klären.

## 10-Minuten-Anpassung in 5 Schritten

1. **`config.js` oben:** `anbieter`, `produktname`, `versprechen`, `preisText`, `zahlungsart`, `kontaktMail`.
2. **`config.js`, Angebot:** `angebotsTitel`, `angebotsText` und die Liste `vorteile` (mindestens drei Punkte, ehrlich formuliert).
3. **Video:** Ersetze in `01-video-seite.html` den Block `.video-platz` durch das `<video>`-Element (Anleitung im Kopfkommentar). Lege die Datei in einen Ordner `video` neben den Seiten. Textfassung im Bereich „Textfassung des Videos“ eintragen.
4. **Zahlungslink:** In `config.js` den Wert `zahlungslink` durch den Link deines Zahlungsdienstes ersetzen. Solange `[Zahlungslink hier]` steht, zeigt der Button nur einen Hinweis.
5. **Rechtstexte:** `rechtliches.html` vollständig füllen. Danach die Seiten 02 und 03 gegenlesen.

Optional: `farbe` in `config.js` als Hex-Wert setzen. Kontrast prüfen.

## Video einbinden

Die Vorlage hat bewusst keinen Videodienst eingebunden. Drei Wege:

- **Eigene Datei (empfohlen für die Vorlage):** Video als MP4 in den Ordner `video` legen und das `<video>`-Element nutzen. Lade-Verhalten `preload="metadata"`.
- **Eingebettetes Video eines Dienstes:** Der Einbettungscode lädt Skripte und Daten von Drittanbietern. Dann muss das in der Datenschutzerklärung stehen und die Einwilligung vor dem Laden greifen. Für die Vorlage nicht vorgesehen.
- **Mit Untertiteln:** Die Textfassung unter dem Video ist in jedem Fall Pflicht für Barrierefreiheit.

Keine Verknappung im Video: kein Countdown, keine „nur noch wenige Plätze“-Aussage ohne echten Grund. Die Vorlage hat keinen Countdown.

## Formular einrichten (nur, wenn du eines ergänzt)

Die Vorlage hat kein Formular. Wenn du eine Mail-Anmeldung vor der Bestellseite einbauen willst, gilt: Formular-Dienst einrichten, `action` im `<form>` setzen, `data-next` stehen lassen (das Skript prüft Pflichtfelder und Einwilligung und sendet dann an `action`, ohne `action` leitet es nur weiter) und die Datenschutzerklärung ergänzen. Die Vorlage nutzt dafür bereits den Platzhalter `<!-- HIER Formular-Dienst/Endpunkt eintragen -->` als Vorbild.

## Go-live-Checkliste

- [ ] Widerrufsbutton (§ 356a BGB): Auf der Bestellseite steht ein Platzhalter "Vertrag hier widerrufen". Ersetze ihn durch eine echte Widerrufsfunktion (während der gesamten Widerrufsfrist gut sichtbar erreichbar, verschickt eine Eingangsbestätigung) und lass sie juristisch prüfen. Der Platzhalter ist kein Rechtstext.
- [ ] Impressum, Datenschutz, AGB und Widerrufsbelehrung für digitale Inhalte geprüft und eingetragen.
- [ ] Preis steht als „inkl. MwSt.“ auf der Bestellseite, Zahlungsart ist genannt.
- [ ] Der Button „Zahlungspflichtig bestellen“ führt zum echten Zahlungslink (Test mit einem Testkauf, falls der Zahlungsdienst das anbietet).
- [ ] Widerrufshinweis steht sichtbar auf der Bestellseite und verweist auf den vollständigen Text.
- [ ] Video läuft auf dem Handy (iOS und Android), Ton an und aus, Textfassung vorhanden.
- [ ] Nur mit Tastatur bedienbar, sichtbarer Fokus, Kontrast passt im Hell- und Dunkelmodus.
- [ ] Keine falschen Testimonials, keine Ergebnis- oder Einkommensversprechen, keine künstliche Knappheit.
- [ ] Die Bestell- und Danke-Seiten bleiben auf `noindex`. Nur entfernen, wenn du das bewusst willst.
- [ ] Alle Links prüfen, `rechtliches.html` ist erreichbar.

## Anpass-Prompt für eine KI

Kopiere den Block unten in eine KI und hänge deine Angaben an (Angebot, Zielgruppe, Preis, Stichpunkte).

```
Du passt eine bestehende VSL-Funnel-Vorlage an (Video-Sales-Letter). Die Vorlage besteht aus HTML-Seiten,
assets/funnel.css, assets/funnel.js und config.js. Es gibt kein Build und keine Frameworks,
keine externen Ressourcen (keine CDNs, keine Google Fonts, keine Tracker).

Regeln:
- Ändere NUR config.js, es sei denn ich bitte ausdrücklich um mehr.
- Schreibe auf Deutsch, du-Form, kurze Sätze, keine Fachbegriffe ohne Erklärung.
- Keine Heil-, Einkommens- oder Erfolgsversprechen. Keine erfundene Knappheit, kein Countdown, keine Testimonials.
- Preise nur als Platzhalter „XX € inkl. MwSt.“, außer ich gebe echte Preise an.
- Keinen Zahlungsanbieter nennen. Der Zahlungslink bleibt Platzhalter, außer ich gebe ihn an.
- Die Liste "vorteile" hat mindestens drei ehrliche Punkte, keine Übertreibungen.

Meine Angaben:
- Produkt: [Name und Kurzbeschreibung]
- Zielgruppe: [wer, was er gerade tut]
- Preis und Zahlungsart: [Betrag, einmalig oder Abo]
- Kontakt-Mail: [Adresse oder Platzhalter]
- Die Stichpunkte: [drei bis fünf Punkte]

Gib mir am Ende: die geänderte config.js als vollständigen Block, einen Vorschlag für die
Textfassung des Videos (Gliederung: Problem, Lösung, Angebot, Aufruf) und eine Liste der
Platzhalter, die ich noch ausfüllen muss.
```

## Hinweis

Diese Vorlage ist keine Rechtsberatung. Die Pflichtangaben für Preis, Widerruf und Datenschutz musst du selbst bzw. mit einer Fachperson prüfen lassen.
