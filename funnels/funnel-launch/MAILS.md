# E-Mail-Vorlagen: Launch-Funnel

Vier Mails. Platzhalter in [eckigen Klammern] ersetzen. Die Du-Form gilt durchgehend.
Jede Mail braucht einen Abmeldelink. Keine Mail ohne Double-Opt-in-Bestätigung.
Mail 4 entfällt, wenn du keine echte Frist hast.

---

## Mail 1: Bestätigung der Warteliste

**Zeitpunkt:** Sofort nach der Eintragung. Ohne Klick auf den Bestätigungslink kommt keine weitere Mail.

**Betreff:** Bitte bestätige deine Anmeldung zur Warteliste

**Preheader:** Ein Klick, dann bist du dabei.

**Text:**

Hallo [Vorname],

danke, dass du auf die Warteliste für [Produktname] möchtest. Bitte bestätige deine E-Mail-Adresse:

[Bestätigungslink]

Falls du dich nicht angemeldet hast, ignoriere diese Mail einfach.

Viele Grüße
[Dein Name]

[Abmeldelink-Platzhalter: Hier den Abmeldelink deines Mailversands einfügen]

---

## Mail 2: Teaser (ca. 5 Tage vor dem Start)

**Zeitpunkt:** Fünf Tage vor dem Starttermin. Nur, wenn es ein echtes `startDatum` gibt.

**Betreff:** In fünf Tagen geht es los: was dich erwartet

**Preheader:** Ein Einblick in Inhalt und Ablauf.

**Text:**

Hallo [Vorname],

in fünf Tagen startet [Produktname]. Hier ein kleiner Einblick, was dich erwartet:

- [Modul 1 oder erster Inhalt in einem Satz]
- [Modul 2]
- [Wie der Ablauf aussieht, z. B. eine Lektion pro Woche]

Der Starttermin ist [Datum und Uhrzeit aus config.js]. Die Details findest du hier: [Link zur Launch-Seite]

Wenn du Fragen hast, antworte einfach auf diese Mail.

Viele Grüße
[Dein Name]

[Abmeldelink-Platzhalter]

---

## Mail 3: Start (am Starttag)

**Zeitpunkt:** Am Starttag, am besten am Vormittag.

**Betreff:** Heute startet [Produktname]

**Preheader:** Hier ist dein Zugang zur Bestellseite.

**Text:**

Hallo [Vorname],

heute ist es so weit. [Produktname] ist ab jetzt verfügbar.

Hier geht es zur Bestellseite: [Link zur Bestellseite]

Was dich erwartet: [ein Satz aus dem Angebotstext]. Der Preis ist [XX € inkl. MwSt.]. Die Zahlungsart steht auf der Seite.

Du hast Fragen? Schreib an [Kontakt-Mail].

Viele Grüße
[Dein Name]

[Abmeldelink-Platzhalter]

---

## Mail 4: Erinnerung vor Ende einer echten Frist

**Zeitpunkt:** Einen Tag vor dem Ende der Frühbucher-Frist (`fristEnde`). Nur mit echter Frist. Ohne Frist diese Mail weglassen.

**Betreff:** Morgen endet der Frühbucher-Preis

**Preheader:** Die letzte Erinnerung. Danach gilt der reguläre Preis.

**Text:**

Hallo [Vorname],

der Frühbucher-Preis für [Produktname] endet am [Datum und Uhrzeit aus config.js]. Danach gilt der reguläre Preis [Regelpreis, bitte angeben].

Hier geht es zur Bestellseite: [Link zur Bestellseite]

Wenn es für dich gerade nicht passt, ist das in Ordnung. Du bekommst dann keine weitere Erinnerung von mir.

Viele Grüße
[Dein Name]

[Abmeldelink-Platzhalter]

---

## Hinweise zu den Mails

- **Keine erfundene Frist und keine erfundenen Plätze.** Nur echte Angaben.
- **Keine Versprechen:** Keine Heil-, Einkommens- oder Ergebnisgarantien.
- **Frühbucher-Frist:** Diese Frist muss auf der Seite und in der Mail gleich sein und nach dem Ende tatsächlich gelten.
- **Abmeldung:** Jede Mail hat einen funktionierenden Abmeldelink. Bei Abmeldung keine weiteren Mails senden.
