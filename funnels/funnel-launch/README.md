# Launch-Funnel (Vorlage)

**Zweck:** Nachfrage vor dem Start sammeln. Interessenten tragen sich auf eine Warteliste ein, bekommen den Starttermin und können danach bestellen. Passt zu Kurs- oder Produktstarts.

Die Vorlage ist lauffähig und zeigt ein ausgedachtes KI-Kursangebot. Sie sendet nichts und bestellt nichts. Der Zahlungslink ist bewusst leer.

## Ablauf

```
01-warteliste ──► 02-danke-warteliste ──► 03-launch ──► 04-bestellung ──► 05-danke
 Eintragen mit     Double-Opt-in-          Startseite,     Preis inkl.      Bestätigung,
 Einwilligung      Hinweis, Starttermin    Countdown       MwSt., Pflicht-  Zugang per Mail
 (Hauptaktion)                             (nur mit        hinweise, Button
                                           echtem Datum)   "Zahlungspflichtig
                                                           bestellen"
```

Weitergabe: Nur `utm_*` und `vorname` werden per URL durchgereicht. Keine Cookies, kein localStorage.

Hinweis zum Countdown: Er erscheint nur, wenn `startDatum` in `config.js` ein echtes Datum enthält. Sonst bleibt er verborgen. Dasselbe gilt für die Frühbucher-Frist (`fristEnde`). Ein erfundenes Datum oder eine erfundene Frist ist irreführend (UWG).

## Kennzahl je Übergang

| Übergang | Formel | Hinweis |
|---|---|---|
| Warteliste | Eintragungen / Aufrufe 01 | Die Größe der Liste ist die erste Kennzahl |
| Öffnungsquote der Start-Mails | geöffnete Mails / versendete Mails | Zeigt, ob die Betreffzeilen tragen |
| Klick auf Bestellseite | Klicks „Zur Bestellseite“ / Aufrufe 03 | Hauptkennzahl der Launch-Seite |
| Kaufquote der Liste | Bestellungen / Eintragungen auf der Warteliste | Endkennzahl. Vergleichbar machen über den Zeitraum |

Messen über die Zugriffsstatistik des Hostings oder UTM-Parameter. Jede Analyse-Lösung braucht eine Einwilligung und muss in der Datenschutzerklärung stehen.

## 10-Minuten-Anpassung in 5 Schritten

1. **`config.js` oben:** `anbieter`, `produktname`, `versprechen`, `preisText`, `zahlungsart`, `kontaktMail`.
2. **`config.js`, Termine:** `startDatum` nur mit einem echten Datum im Format `JJJJ-MM-TTThh:mm` setzen. `fristEnde` nur, wenn es eine echte Frist gibt. Sonst leer lassen.
3. **`config.js`, Angebot:** `angebotsTitel`, `angebotsText`, `vorteile` (drei bis fünf ehrliche Punkte) und `wartelistenVorteil`. Den Vorteil nur nennen, wenn du ihn wirklich einhältst.
4. **`config.js`, Zahlungslink:** `zahlungslink` durch den Link deines Zahlungsdienstes ersetzen. Solange `[Zahlungslink hier]` steht, zeigt der Button nur einen Hinweis.
5. **Rechtstexte und Mails:** `rechtliches.html` vollständig füllen. Die Texte aus `MAILS.md` übernehmen. Danach den Formular-Endpunkt einrichten (siehe unten).

Optional: `farbe` als Hex-Wert setzen. Kontrast prüfen.

## Formular einrichten (Echtbetrieb)

In `01-warteliste.html` steht heute eine Demo-Weiterleitung (Skript leitet nur weiter, solange kein `action` gesetzt ist). Zwei Wege:

**A) Formular-Dienst (empfohlen):**
1. Beim Formular-Dienst ein Formular mit den Feldern `vorname`, `email` und `einwilligung` anlegen. Die Weiterleitung nach dem Absenden auf `02-danke-warteliste.html` einstellen.
2. In `01-warteliste.html` das `<form>` so ändern: `action="<Endpunkt aus dem Dienst>"` und `method="post"`. Den Kommentar `HIER Formular-Dienst/Endpunkt eintragen` entfernen.
3. `assets/funnel.js` **nicht ändern** und `data-next` im `<form>` stehen lassen. Das Skript prüft Pflichtfelder und Einwilligung und sendet dann an `action` (Doppelklick wird abgefangen). Ohne `action` leitet es nur weiter (Demo). Den sichtbaren Demo-Hinweis („sendet noch nichts“) im Formular entfernen.
4. Datenschutzerklärung ergänzen: Name des Dienstes, Zweck, Speicherdauer, Standort der Server. Bei Diensten außerhalb der EU Angemessenheit prüfen lassen. Mit dem Anbieter einen Auftragsverarbeitungsvertrag abschließen.

**B) mailto: (nur zum Testen):** `action="mailto:<deine Adresse>"` und `enctype="text/plain"`. Keine Einwilligungsverwaltung, keine Bestätigung. Für echte Listen nicht geeignet.

Double-Opt-in: Die Bestätigung kommt aus dem Formular-Dienst oder deinem Mailprogramm. Die Vorlage zeigt nur den Hinweis.

## Go-live-Checkliste

- [ ] Widerrufsbutton (§ 356a BGB): Auf der Bestellseite steht ein Platzhalter "Vertrag hier widerrufen". Ersetze ihn durch eine echte Widerrufsfunktion (während der gesamten Widerrufsfrist gut sichtbar erreichbar, verschickt eine Eingangsbestätigung) und lass sie juristisch prüfen. Der Platzhalter ist kein Rechtstext.
- [ ] Impressum, Datenschutz, AGB und Widerrufsbelehrung für digitale Inhalte geprüft und eingetragen.
- [ ] `startDatum` ist ein echtes Datum, und der Starttermin stimmt mit dem Angebot überein.
- [ ] Keine Frist ohne echten Grund. Ist `fristEnde` gesetzt, gilt sie tatsächlich.
- [ ] Der Countdown zählt korrekt, und die Seite zeigt nach dem Start „Der Start ist da.“.
- [ ] Preis steht als „inkl. MwSt.“. Der Button führt zum echten Zahlungslink (Testkauf, falls möglich).
- [ ] Double-Opt-in getestet: Testanmeldung mit echter Adresse, Bestätigung kommt an.
- [ ] Am Handy getestet (iOS und Android), Hochformat und Querformat.
- [ ] Nur mit Tastatur bedienbar, sichtbarer Fokus, Kontrast passt im Hell- und Dunkelmodus.
- [ ] Keine falsche Knappheit („nur noch 3 Plätze“) ohne echte Grundlage. Keine Testimonials ohne Einwilligung.
- [ ] Danke- und Bestellseiten bleiben auf `noindex`. Nur entfernen, wenn du das bewusst willst.
- [ ] Alle Links prüfen, `rechtliches.html` ist erreichbar.

## Anpass-Prompt für eine KI

Kopiere den Block unten in eine KI und hänge deine Angaben an (Angebot, Zielgruppe, Preis, Starttermin).

```
Du passt eine bestehende Launch-Funnel-Vorlage an. Die Vorlage besteht aus HTML-Seiten,
assets/funnel.css, assets/funnel.js und config.js. Es gibt kein Build und keine Frameworks,
keine externen Ressourcen (keine CDNs, keine Google Fonts, keine Tracker).

Regeln:
- Ändere NUR config.js, es sei denn ich bitte ausdrücklich um mehr.
- Schreibe auf Deutsch, du-Form, kurze Sätze.
- Setze startDatum und fristEnde NUR mit den Daten, die ich dir gebe. Sonst leer lassen.
  Erfinde keine Termine, keine Plätze und keine Verknappung.
- Keine Heil-, Einkommens- oder Erfolgsversprechen. Keine erfundenen Testimonials.
- Preise nur als Platzhalter „XX € inkl. MwSt.“, außer ich gebe echte Preise an.
- Keinen Zahlungsanbieter nennen. Der Zahlungslink bleibt Platzhalter, außer ich gebe ihn an.
- Die Liste "vorteile" und der Text "wartelistenVorteil" nur mit ehrlichen Aussagen.

Meine Angaben:
- Produkt oder Kurs: [Name und Kurzbeschreibung]
- Zielgruppe: [wer, was er gerade tut]
- Preis und Zahlungsart: [Betrag, einmalig oder Raten]
- Startdatum (echt): [Datum und Uhrzeit oder leer]
- Frist für Frühbucher (echt): [Datum oder leer]
- Kontakt-Mail: [Adresse oder Platzhalter]
- Die Stichpunkte: [drei bis fünf Punkte]

Gib mir am Ende: die geänderte config.js als vollständigen Block und eine Liste der
Platzhalter, die ich noch ausfüllen muss.
```

## Hinweis

Diese Vorlage ist keine Rechtsberatung. Fristen, Verknappung, Preisangaben und Widerruf musst du selbst bzw. mit einer Fachperson prüfen lassen.
