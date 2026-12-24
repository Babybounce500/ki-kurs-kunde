# E-Mail-Vorlagen: Challenge-Funnel (4 Mails)

Platzhalter in eckigen Klammern ersetzen. Vorname: `{{vorname}}`. Abmeldelink: `{{abmeldelink}}` (vom E-Mail-Dienst setzen lassen).
Pflicht: Jede Mail hat einen Abmeldehinweis. Versand nur an Personen, die eingewilligt und bestätigt haben (Double-Opt-in).

---

## Mail 1: Bestätigung (sofort nach Anmeldung)

**Zeitpunkt:** sofort nach dem Klick auf die Anmeldung, vor dem Start der Challenge.
**Betreff:** Bitte bestätige deine Anmeldung zur 3-Tage-Challenge
**Preheader:** Ein Klick, dann geht es los.

Hallo {{vorname}},

du hast dich für die 3-Tage-Challenge angemeldet. Bitte bestätige deine E-Mail-Adresse, damit wir dir die Challenge schicken dürfen:

[Bestätigen]({{bestaetigungslink}})

Falls du dich nicht angemeldet hast, ignoriere diese Mail einfach. Dann passiert nichts.

Viele Grüße
[Dein Name]

---
*Abmelden: {{abmeldelink}}*
*Impressum und Datenschutz: [Link zur Datenschutzerklärung]*

---

## Mail 2: Start (nach Bestätigung, Tag 1)

**Zeitpunkt:** direkt nach der Bestätigung.
**Betreff:** Dein Start: Tag 1 wartet auf dich
**Preheader:** Heute reichen 15 Minuten.

Hallo {{vorname}},

schön, dass du dabei bist. Tag 1 ist ab sofort freigeschaltet:

[Zu Tag 1]({{link_tag1}})

Heute richtest du ein KI-Werkzeug ein und stellst eine erste Frage. Mehr musst du heute nicht schaffen.

Bis morgen
[Dein Name]

---
*Abmelden: {{abmeldelink}}*

---

## Mail 3: Erinnerung an Tag 2 (nach 24 Stunden, nur wenn Tag 1 nicht abgehakt wurde)

**Zeitpunkt:** 24 Stunden nach Mail 2. Versand nur, wenn der Versanddienst das Signal "Tag 1 noch nicht erledigt" hat. Sonst Mail weglassen oder allgemein formulieren.
**Betreff:** Kurz nachschauen: Tag 2 ist bereit
**Preheader:** Eine Aufgabe, zehn Minuten.

Hallo {{vorname}},

Tag 2 wartet. Die Aufgabe dauert etwa zehn Minuten und nimmt eine Sache aus deinem Alltag in die Hand:

[Zu Tag 2]({{link_tag2}})

Wenn es heute nicht passt, ist das in Ordnung. Die Seiten bleiben erreichbar.

[Dein Name]

---
*Abmelden: {{abmeldelink}}*

---

## Mail 4: Abschluss und Angebot (nach Tag 3)

**Zeitpunkt:** am Tag nach Tag 3, mit echter Frist nur, wenn in config.js ein Datum steht.
**Betreff:** Die drei Tage sind vorbei. Und jetzt?
**Preheader:** Ein Blick auf das Vollprogramm.

Hallo {{vorname}},

die drei Tage sind vorbei. Wer sie durchgearbeitet hat, hat mehr geschafft als die meisten Menschen mit einem neuen Thema. Wenn nicht alles geklappt hat: kein Problem, du kannst jederzeit einsteigen.

Wenn du tiefer einsteigen möchtest, gibt es das Vollprogramm mit Begleitung:

[Zum Angebot]({{link_abschluss}})

Preis: [XX € inkl. MwSt.]. Ein Zusatz nur mit echter Frist: [Anmeldeschluss JJJJ-MM-TT, nur wenn zutreffend].

Du musst nichts entscheiden. Die Aufgaben bleiben dir erhalten.

[Dein Name]

---
*Abmelden: {{abmeldelink}}*

**Hinweis zur Umsetzung:** Keine Gewinn- oder Erfolgsversprechen in den Text aufnehmen. Keine erfundene Knappheit.
