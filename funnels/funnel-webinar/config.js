/*
  config.js: DIE EINE Stelle, an der du den Webinar-Funnel anpasst.
  Leere Werte ("") lassen den Platzhalter im HTML stehen. Countdown und .ics-Datei gibt es nur mit echtem Datum.
  Keine Schlüssel, Passwörter oder Zugangsdaten hier speichern.
*/
window.FUNNEL = {
  // Name oder Firmenname, erscheint im Logo und im Footer
  anbieter: "[Dein Name / Firma]",

  // Titel des Webinars (Überschrift auf der Anmeldeseite)
  webinarTitel: "KI im Alltag: 3 Abläufe, die du heute ersetzen kannst",

  // Ein Satz: welchen Nutzen bekommt die Person in 60 Minuten?
  versprechen: "Eine Stunde, drei konkrete Abläufe und eine Liste, mit der du sofort loslegst.",

  // Akzentfarbe (Hex). Leer lassen = Standardfarbe aus funnel.css.
  // Weißer Text auf dieser Farbe muss mindestens 4.5:1 Kontrast haben.
  farbe: "",

  // Anzeige-Text für Datum und Uhrzeit (so, wie du es lesen willst)
  terminAnzeige: "[Wochentag, Datum, Uhrzeit eintragen]",

  // Echte Startzeit MIT Zeitzone, z. B. "2027-01-20T19:00:00+01:00" (Winterzeit Deutschland; im Sommer +02:00). Ohne Zeitzone wird die Zeit des Besuchers genommen. Leer = keine .ics-Datei, kein Countdown.
  // Beispiel: "2027-01-20T19:00:00+01:00"
  terminStart: "",

  // Dauer in Minuten, für die Kalenderdatei
  terminDauerMin: 60,

  // Titel und Beschreibung im Kalendereintrag
  terminTitel: "Webinar: KI im Alltag",
  terminBeschreibung: "Live-Webinar. Den Zugangslink bekommst du per Mail.",

  // Echtes Ende des Angebots (Format wie oben, mit Zeitzone, z. B. "2027-02-01T23:59:00+01:00"). Leer = kein Countdown.
  // Nur eintragen, wenn die Frist wirklich stimmt. Keine erfundene Knappheit.
  fristEnde: "",

  // Preis als Anzeige-Text (inkl. MwSt. angeben)
  preisText: "XX €",

  // Link zur Bezahlseite deines Zahlungsanbieters. Nur https-Adressen werden aktiv.
  // Platzhalter bleibt "[Zahlungslink hier]", bis du einen echten Link einträgst.
  zahlungsLink: "[Zahlungslink hier]",

  // Kontakt-Adresse für Rückfragen
  kontaktMail: "[deine-adresse@beispiel.de]"
};
