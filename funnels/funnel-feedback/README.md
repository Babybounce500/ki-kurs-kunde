# Feedback-Funnel: Umfrage, Dank, neutraler Bewertungsaufruf

Ein kurzer Kundenumfrage-Ablauf für Kundenbindung. Vier Fragen (davon eine Skala von 0 bis 10), eine Dankseite mit Kontakt für kritische Rückmeldungen und eine Bewertungsseite, die gleich für alle gilt.

Dieser Ordner ist eine Vorlage. Die Beispieltexte sind ausgedacht. Die Seiten enthalten nur Platzhalter für Namen, Kontakt und Bewertungsportal.

## Ablauf

```
01-umfrage.html          4 Fragen: Skala 0 bis 10, Zufriedenheit (Pflicht),
        |                Was gefällt, Was verbessern (optional). Anonym.
        v
02-dank.html             Danke, Kontakt für Rückmeldungen (auch kritische)
        |
        v
03-bewertung.html        Bewertungsaufruf für ALLE, freiwillig, ohne Auswahl
```

Seite 02 und 03 sowie `rechtliches.html` haben `noindex`.

Wichtig: Der Bewertungsaufruf wird nicht nach Antwort gefiltert. Wer nur zufriedene Kundinnen und Kunden zur Bewertung einlädt, wirkt irreführend (Bewertungs-Gating). Diese Vorlage ist deshalb bewusst neutral.

## Kennzahlen je Übergang

| Übergang | Kennzahl | Formel |
|---|---|---|
| Einladung → Start der Umfrage | Rücklaufquote (Besuche) | Besuche 01 ÷ versendete Einladungen |
| Start → Absenden | Abschlussquote | Besuche 02 ÷ Besuche 01 |
| Umfrage → Bewertungsklick | Bewertungsquote | Besuche 03 ÷ Besuche 02 |
| Gesamt | Weiterempfehlungswert (NPS) | Anteil 9 und 10 minus Anteil 0 bis 6 aus Frage 1 (Auswertung im Umfrage-Dienst) |

Erfassung über den Umfrage-Dienst oder die Zähler des Hostings. Die Seiten selbst setzen kein Tracking. Die Antworten werden nicht in der URL weitergegeben.

## 10-Minuten-Anpassung in 5 Schritten

1. **config.js öffnen.** Name des Anbieters, Umfragetitel, Versprechen, Farbe, Kontaktmail, Bewertungslink eintragen.
2. **Fragen anpassen.** In 01 die Fragen 2 bis 4 durch eigene ersetzen. Die Skala (Frage 1) bleibt, wenn du den Vergleich brauchst. Bitte neutral formulieren, nicht suggestiv.
3. **Formular verbinden.** Siehe Abschnitt "Formular". Ohne Verbindung sendet das Formular nichts.
4. **Bewertungsportal wählen.** Den Link in config.js bei `bewertungsLink` setzen. Die Seite 03 zeigt für alle denselben Text.
5. **Dankestext prüfen.** 02 ist die Stelle für den Kontakt bei kritischen Rückmeldungen. Er bleibt auch dann sichtbar, wenn die Antworten schlecht ausfallen.

Danach `rechtliches.html` mit geprüften Texten füllen. Dann die Go-live-Checkliste durchgehen.

## Formular

Die Seite `01-umfrage.html` enthält das Formular mit dem Kommentar `<!-- HIER Formular-Dienst/Endpunkt eintragen -->`.

- **Ohne Verbindung (Demo):** Das Formular prüft die Pflichtfragen und leitet zur Dankseite weiter. Es speichert und sendet nichts.
- **Mit Umfrage-Dienst:** Beim `<form>` das Attribut `action="<Endpunkt des Dienstes>"` und `method="post"` setzen. Das Skript lässt dann das normale Absenden zu. Der Dienst leitet nach dem Absenden auf `02-dank.html` weiter (dort im Dienst einstellen).
- **Mit `mailto:`:** Nur für einen Test. Antworten landen dann in einer Mail, das ist nicht anonym. Für den Livegang nicht empfohlen.

Pflichten für jeden Dienst: Auftragsverarbeitung, Datenschutzerklärung (Name des Dienstes, Zweck, Speicherdauer). Die Umfrage ist anonym: Keine Namens- oder Kontaktabfrage in 01 hinzufügen, es sei denn, die Datenschutzerklärung deckt es ab.

Hinweis: Die Seite speichert nichts im Browser. Keine Cookies, keine URL-Parameter mit Antworten.

## Countdown

Diese Vorlage zeigt keinen Countdown. Eine Frist ist für eine Umfrage nicht nötig. Falls du eine Frist brauchst, nur mit echtem Datum im Feld `frist` in config.js, und nur, wenn die Frist stimmt.

## Go-live-Checkliste

- [ ] Impressum, Datenschutz und AGB (falls zutreffend) in `rechtliches.html` (juristisch geprüft)
- [ ] Datenschutz nennt den Umfrage-Dienst, das Hosting und den Hinweis auf das externe Bewertungsportal
- [ ] Bewertungsaufruf (03) ist für alle gleich. Keine Filterung nach Antwort.
- [ ] Keine Gutscheine oder Vorteile für gute Bewertungen
- [ ] Einladungsmails aus MAILS.md mit echten Links und Abmeldelink versehen
- [ ] Am Handy getestet (iOS und Android), Umfrage einmal komplett durchgeklickt
- [ ] Ohne Internet-Schriften und ohne externe Skripte (Entwicklertools, Netzwerk-Tab)
- [ ] noindex auf 02, 03 und `rechtliches.html` prüfen

## Anpass-Prompt für eine KI

```text
Du passt eine statische Kundenumfrage an (HTML, CSS, JS, ohne Framework, ohne CDN, ohne externe Schriften).
Ändere NUR:
1. config.js: Werte für anbieter, produktname, versprechen, farbe (Kontrast mind. 4,5:1 zu Weiß), kontaktMail, bewertungsLink, frist (nur echtes Datum oder leer), anzahlTage.
2. Fragen in 01 (Fragen 2 bis 4) und Dankestext in 02. Behalte die Dateinamen, die data-Attribute und die name-Attribute bei.
Regeln: Deutsch, du-Form. Neutrale, nicht suggestive Fragen. Keine Gutscheine für gute Bewertungen. Der Bewertungsaufruf gilt für alle gleich. Keine externen Ressourcen. Keine Keys oder Zugangsdaten schreiben.
Gib am Ende eine Liste der geänderten Stellen aus.
```

## Hinweis

Keine Rechtsberatung. Diese Vorlage ersetzt weder Datenschutz- noch Impressum-Prüfung durch eine Fachperson.
