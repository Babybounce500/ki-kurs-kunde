/*
  config.js: DIE EINE Stelle, an der du den Tripwire-Funnel anpasst.
  Leere Werte ("") lassen den Platzhalter im HTML stehen.
  Keine Zahlungs-Zugangsdaten, Schlüssel oder Passwörter hier speichern. Nur die fertigen Links eintragen.
*/
window.FUNNEL = {
  // Name oder Firmenname, erscheint im Logo und im Footer
  anbieter: "[Dein Name / Firma]",

  // Name des Einstiegsprodukts (Überschrift und Bestellübersicht)
  produktname: "KI-Startpaket: Vorlagen für deinen Alltag",

  // Ein Satz: welchen konkreten Nutzen bekommt die Person?
  versprechen: "Zehn fertige Vorlagen, die du heute in deinem Alltag einsetzen kannst.",

  // Akzentfarbe (Hex). Leer lassen = Standardgelb aus funnel.css.
  // Schwarzer Text auf dieser Farbe muss mindestens 4.5:1 Kontrast haben.
  farbe: "",

  // Preis als Anzeige-Text (inkl. MwSt. angeben)
  preisText: "XX €",

  // Zahlungslink für das Einstiegsprodukt. Nur https-Adressen werden aktiv.
  zahlungsLink: "[Zahlungslink hier]",

  // Zusatzangebot auf Seite 03 (One-Time-Offer), Name und Preis
  zusatzProdukt: "Begleitung: 4 Wochen Fragen und Feedback",
  zusatzPreisText: "XX €",

  // Zahlungslink für das Zusatzangebot. Rückkehr-Adresse beim Anbieter: 04-danke.html?zusatz=ja
  zusatzZahlungsLink: "[Zusatz-Zahlungslink hier]",

  // Zugang zum Produkt (z. B. Seite mit den Dateien). Wird auf der Danke-Seite angeboten.
  zugangsLink: "#zugang-platzhalter",

  // Echtes Ende eines zeitlich begrenzten Angebots (Format 2027-02-01T23:59:00+01:00). Leer = kein Countdown.
  // Nur eintragen, wenn die Frist wirklich stimmt. Keine erfundene Knappheit.
  fristEnde: "",

  // Kontakt-Adresse für Rückfragen
  kontaktMail: "[deine-adresse@beispiel.de]"
};
