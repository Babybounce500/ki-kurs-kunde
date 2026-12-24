# Local-Business-Funnel: Angebot mit Gutschein, Terminanfrage, Bestätigung

Für einen Laden, ein Studio oder eine Praxis mit Ortsbezug. Ziel: Besuche in einen festen Termin verwandeln. Die Seite zeigt ein lokales Angebot mit Gutschein, ein kurzes Terminformular und eine Bestätigung.

Dieser Ordner ist eine Vorlage. Alle Namen, Adressen und Preise sind Platzhalter. Beispielangebot: "Erstberatung vor Ort" mit 10 € Gutschein.

## Ablauf

```
01-landing.html          Angebot, Gutschein mit Bedingungen, Kontakt, Öffnungszeiten
        |   Weitergabe: ?vorname=...&utm_...
        v
02-termin.html           Terminformular (Vorname, Telefon, optional E-Mail, Anliegen,
        |                Wunschdatum, Wunschzeit, optional Gutscheincode, Einwilligung)
        v
03-bestaetigung.html     Danke, was jetzt passiert, Anfahrt
```

Seiten 02 und 03 sowie `rechtliches.html` haben `noindex`.

## Kennzahlen je Übergang

| Übergang | Kennzahl | Formel |
|---|---|---|
| Besuch → Klick auf Terminwahl | Klickrate Angebot | Klicks auf "Wunschtermin wählen" ÷ Besuche 01 |
| Formular → Anfrage | Abschlussquote Formular | Besuche 03 ÷ Besuche 02 |
| Anfrage → bestätigter Termin | Bestätigungsquote | Bestätigte Termine ÷ Anfragen |
| Termin → Besuch | Erscheinquote | Erschienene ÷ bestätigte Termine |
| Gutschein → Einlösung | Einlösequote | Eingelöste Gutscheine ÷ ausgegebene (Gutschein-Zähler im Betrieb) |

Erfassung: Zähler über das Hosting, UTM in der URL oder die Terminverwaltung des Betriebs. Die Seiten selbst setzen kein Tracking.

## 10-Minuten-Anpassung in 5 Schritten

1. **config.js öffnen.** Betrieb, Ort, Leistung, Gutscheintext und Bedingungen, Adresse, Telefon, Öffnungszeiten eintragen.
2. **Gutschein-Gültigkeit setzen.** `gutscheinGueltigBis` nur mit einem echten Datum (JJJJ-MM-TT). Ohne Datum bleibt ein Platzhalter stehen.
3. **Formular verbinden.** Siehe Abschnitt "Formular". Ohne Verbindung sendet das Formular nichts.
4. **Leistungen in 02 eintragen.** Die Auswahlliste "Anliegen" durch die eigenen Leistungen ersetzen.
5. **Branchenhinweis prüfen.** Die Hinweisbox auf 01 an die Branche anpassen (siehe unten).

Danach `rechtliches.html` mit geprüften Texten füllen. Dann die Go-live-Checkliste durchgehen.

## Branchenregeln (wichtig)

Bei Praxen, Heilberufen und Gesundheitsangeboten gelten strenge Werberegeln, zum Beispiel das Heilmittelwerbegesetz. Daraus folgt:

- Keine Heilversprechen, keine Garantien, keine Vorher-Nachher-Aussagen ohne Prüfung.
- Berufsbezeichnung, Kammer und zuständige Aufsicht nennen, wenn sie vorgeschrieben sind (Platzhalter in der Hinweisbox auf 01).
- Gutschein nur für Leistungen, die rechtlich als Werbung zulässig sind. Im Zweifel die Fachstelle fragen.

Auch bei anderen Branchen (Friseur, Gastronomie): Preisangaben inkl. MwSt., klare Gutschein-Bedingungen, keine erfundene Knappheit ("nur noch 2 Plätze").

## Formular

Die Seite `02-termin.html` enthält das Formular mit dem Kommentar `<!-- HIER Formular-Dienst/Endpunkt eintragen -->`.

- **Ohne Verbindung (Demo):** Das Formular prüft die Eingaben und leitet zur Bestätigung weiter. Es speichert und sendet nichts.
- **Mit Formular-Dienst oder Terminverwaltung:** Beim `<form>` das Attribut `action="<Endpunkt>"` und `method="post"` setzen. Das Skript lässt dann das normale Absenden zu. Der Dienst muss nach dem Absenden auf `03-bestaetigung.html` weiterleiten.
- **Mit `mailto:`:** Nur für einen Test. Für den Livegang nicht empfohlen, weil Adressen im Mail-Programm landen.

Pflichten für jeden Dienst: Auftragsverarbeitung, Datenschutzerklärung (Name des Dienstes, Zweck, Speicherdauer), keine Weitergabe ohne Rechtsgrundlage. Telefon nur bewusst anzeigen.

Hinweis: Die Seite speichert nichts Persönliches im Browser. Vorname und UTM-Parameter reisen in der URL. Keine Cookies.

## Gutschein und Countdown

- Der Gutschein ist ein Text auf der Seite, kein Code-System. Einlösung und Prüfung erfolgen im Betrieb.
- Ein Countdown ist in dieser Vorlage nicht aktiv. Falls du einen einsetzt, nur mit echtem Datum und echter Frist.

## Go-live-Checkliste

- [ ] Impressum, Datenschutz, AGB, Gutschein-Bedingungen in `rechtliches.html` (juristisch geprüft)
- [ ] Branchenhinweis auf 01 geprüft (Heilmittelwerbung, Kammer, Berufsrecht)
- [ ] Telefon, Adresse und Öffnungszeiten stimmen
- [ ] Gutschein-Bedingungen auf 01 und in `rechtliches.html` identisch
- [ ] Einwilligungs-Checkbox auf 02 ist nicht vorangekreuzt
- [ ] Am Handy getestet (iOS und Android), Formular einmal komplett durchgeklickt
- [ ] Ohne Internet-Schriften und ohne externe Skripte (Entwicklertools, Netzwerk-Tab)
- [ ] Bestätigungs- und Erinnerungsmail aus MAILS.md mit echten Angaben versehen
- [ ] noindex auf 02, 03 und `rechtliches.html` prüfen. Für die Startseite 01 bleibt Indexierung erlaubt.

## Anpass-Prompt für eine KI

```text
Du passt eine statische Terminseite für ein lokales Angebot an (HTML, CSS, JS, ohne Framework, ohne CDN, ohne externe Schriften).
Ändere NUR:
1. config.js: Werte für anbieter, produktname, versprechen, farbe (Kontrast mind. 4,5:1 zu Weiß), gutscheinText, gutscheinBedingungen, gutscheinGueltigBis (nur echtes Datum oder leer), adresse, telefon, öffnungszeiten, kontaktMail, frist, anzahlTage.
2. Textinhalte auf 01 bis 03 und die Leistungsauswahl in 02.
Regeln: Deutsch, du-Form. Keine Heil-, Garantie- oder Erfolgsversprechen. Keine erfundene Knappheit. Keine Zahlungsanbieter nennen. Keine externen Ressourcen. Keine Keys oder Zugangsdaten schreiben. Branchenhinweis (Heilmittelwerbung) beibehalten und an die Branche anpassen.
Gib am Ende eine Liste der geänderten Stellen aus.
```

## Hinweis

Keine Rechtsberatung. Diese Vorlage ersetzt weder Impressum- noch Datenschutz- noch Werberechtsprüfung durch eine Fachperson.
