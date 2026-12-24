# Challenge-Funnel: 3-Tage-Mini-Kurs mit Angebot am Ende

Ein kostenloser 3-Tage-Mini-Kurs. Jeder Tag ist eine kurze Lektion mit einer Aufgabe. Am Ende steht ein Angebot für das Vollprogramm. Beispielangebot: "KI-Start in 3 Tagen" für Selbstständige.

Dieser Ordner ist eine Vorlage. Die Beispieltexte sind ausgedacht. Die Seiten enthalten nur Platzhalter für Namen, Preise, Zahlungslink und Formular.

## Ablauf

```
01-anmeldung.html        Landing + Formular (Vorname, E-Mail, Einwilligung)
        |   Weitergabe: ?vorname=...&utm_...
        v
02-willkommen.html       Begrüßung, Fahrplan
        |
        v
03-tag1.html             Tag 1: Lektion + Aufgabe (Haken)
04-tag2.html             Tag 2: Lektion + Aufgabe (Haken)
05-tag3.html             Tag 3: Lektion + Aufgabe (Haken)
        |
        v
06-abschluss.html        Rückblick + Angebot + Zahlungslink (Platzhalter)
```

Seiten 02 bis 06 haben `noindex`. Tagesseiten sollen nicht bei Google landen.

## Kennzahlen je Übergang

| Übergang | Kennzahl | Formel |
|---|---|---|
| Landing → Anmeldung | Anmeldequote | Anmeldungen ÷ Besuche Seite 01 |
| Anmeldung → Bestätigung | Bestätigungsquote | Bestätigte ÷ Anmeldungen |
| Bestätigung → Tag 1 abgehakt | Start-Quote | Tag-1-Haken ÷ Bestätigte |
| Tag 1 → Tag 3 | Durchhalte-Quote (Tag-3-Quote) | Tag-3-Besuche ÷ Tag-1-Besuche |
| Tag 3 → Angebot | Abschlussquote | Klicks auf Zahlungslink ÷ Besuche Seite 06 |
| Angebot → Kauf | Kaufquote | Käufe ÷ Klicks Zahlungslink |

Messen geht über Zähler beim Hosting, UTM-Parameter in der URL oder den Zahlungsdienst. Die Seiten selbst setzen kein Tracking.

## 10-Minuten-Anpassung in 5 Schritten

1. **config.js öffnen.** Name, Angebotsname, Versprechen, Farbe, Preis, Kontaktmail eintragen. Leere Felder zeigen den Platzhalter an.
2. **Zahlungslink eintragen.** In config.js bei `zahlungsLink` den Link des Zahlungsdienstes setzen. Den Anbieter nicht im HTML nennen.
3. **Formular verbinden.** Siehe Abschnitt "Formular" unten. Ohne Verbindung sendet das Formular nichts.
4. **Texte in 01 und 06 prüfen.** Nutzen-Sätze, Stimmen (mit Einwilligung), Angebotstext.
5. **Tagesinhalte anpassen.** In 03 bis 05 Lektion und Aufgabe ersetzen. Platzhalter-Flächen durch eigene Bilder oder Kurzvideos ersetzen (keine Fremdbilder ohne Lizenz).

Danach die Datei `rechtliches.html` mit geprüften Texten füllen und die Go-live-Checkliste durchgehen.

## Formular

Die Seite `01-anmeldung.html` enthält das Formular mit dem Kommentar `<!-- HIER Formular-Dienst/Endpunkt eintragen -->`.

- **Ohne Verbindung (Demo):** Das Formular prüft die Eingaben und leitet zu Seite 02 weiter. Es speichert und sendet nichts.
- **Mit Formular-Dienst:** Beim `<form>` das Attribut `action="<Endpunkt des Dienstes>"` und `method="post"` setzen. Das Skript lässt dann das normale Absenden zu. Der Dienst leitet nach dem Absenden auf `02-willkommen.html` weiter (dort im Dienst einstellen).
- **Mit `mailto:`:** Für einen Test geeignet, nicht für Newsletter. Die Adresse landet dann in der Mail-Software des Absenders. Für den Livegang nicht empfohlen.

Mit jedem Dienst gelten Pflichten: Auftragsverarbeitung, Datenschutzerklärung (Name des Dienstes, Zweck, Speicherdauer), Double-Opt-in für den Newsletter. Diese Punkte bitte mit einer Fachperson klären.

Hinweis: Die Seite speichert nur Aufgaben-Haken im Browser (localStorage, ohne Name und E-Mail). Vorname und UTM-Parameter reisen in der URL. Keine Cookies.

## Countdown

Ein Countdown erscheint nur, wenn in config.js bei `frist` ein echtes Datum im Format JJJJ-MM-TT steht. Ohne Datum wird das Element entfernt. Nur setzen, wenn die Frist stimmt. Eine erfundene Frist ist unlauter und kann gegen das Wettbewerbsrecht verstoßen.

## Go-live-Checkliste

- [ ] Widerrufsbutton (§ 356a BGB): Auf der Bestellseite steht ein Platzhalter "Vertrag hier widerrufen". Ersetze ihn durch eine echte Widerrufsfunktion (während der gesamten Widerrufsfrist gut sichtbar erreichbar, verschickt eine Eingangsbestätigung) und lass sie juristisch prüfen. Der Platzhalter ist kein Rechtstext.
- [ ] Impressum, Datenschutzerklärung, AGB, Widerrufsbelehrung in `rechtliches.html` (juristisch geprüft)
- [ ] Datenschutz nennt jeden Dienst (Mail, Formular, Hosting, Zahlung)
- [ ] Double-Opt-in für den Newsletter aktiv
- [ ] Einwilligungs-Checkbox ist nicht vorangekreuzt (in 01 geprüft)
- [ ] Preisangabe "inkl. MwSt." und Gesamtpreis stehen auf der Bestellseite
- [ ] Button "Zahlungspflichtig bestellen" steht unverändert
- [ ] Keine Testimonials ohne Einwilligung. Beispiel-Boxen entfernt oder ersetzt
- [ ] Kein Countdown ohne echte Frist
- [ ] Keine Heil-, Einkommens- oder Erfolgsversprechen in Texten und Mails
- [ ] Am Handy getestet (iOS und Android), Formular einmal komplett durchgeklickt
- [ ] Ohne Internet-Schriften und ohne externe Skripte (Browser-Entwicklertools, Netzwerk-Tab)
- [ ] noindex auf 02 bis 06 und rechtliches.html prüfen. Für öffentliche Tagesseiten entfernen.
- [ ] Mails aus MAILS.md mit echten Links und Abmeldelink versehen

## Anpass-Prompt für eine KI

Kopiere den folgenden Block in eine KI, zusammen mit den Dateien dieses Ordners oder den Dateinamen:

```text
Du passt eine statische 3-Tage-Challenge an (HTML, CSS, JS, ohne Framework, ohne CDN, ohne externe Schriften).
Ändere NUR:
1. config.js: Werte für anbieter, produktname, versprechen, farbe, preisText, zahlungsLink, frist (nur echtes Datum oder leer), kontaktMail, communityLink, anzahlTage.
2. Textinhalte in 01 bis 06 (Lektion und Aufgabe je Tag, Angebotstext). Behalte die Dateinamen und die data-Attribute bei.
Regeln: Deutsch, du-Form. Keine Heil-, Einkommens- oder Erfolgsversprechen. Keine erfundene Knappheit. Keine Testimonials als echt ausgeben. Keine Zahlungsanbieter nennen. Keine externen Ressourcen. Keine Keys oder Zugangsdaten schreiben.
Gib am Ende eine Liste der geänderten Stellen aus.
```

## Hinweis

Keine Rechtsberatung. Diese Vorlage ersetzt weder Impressum- noch Datenschutz- noch Widerrufsprüfung durch eine Fachperson.
