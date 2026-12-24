/*
  config.js: DIE EINE Stelle, an der du den Erstgespräch-Funnel anpasst.
  Leere Werte ("") lassen den Platzhalter im HTML stehen.
  Keine Schlüssel, Passwörter oder Zugangsdaten hier speichern.
*/
window.FUNNEL = {
  // Name oder Firmenname, erscheint im Logo und im Footer
  anbieter: "[Dein Name / Firma]",

  // Name des Erstgesprächs (Überschrift auf der Landingpage)
  angebotTitel: "Erstgespräch: Klarheit, bevor du investierst",

  // Ein Satz: was bekommt die Person in diesem Gespräch?
  versprechen: "In 30 Minuten klären wir, wo du stehst, was als Nächstes passt und ob wir zusammenarbeiten sollten.",

  // Dauer des Gesprächs (Anzeige)
  dauerText: "30 Minuten",

  // Akzentfarbe (Hex). Leer lassen = Standardfarbe aus funnel.css.
  // Weißer Text auf dieser Farbe muss mindestens 4.5:1 Kontrast haben.
  farbe: "",

  // Richtwert für das Budget aus Frage 4. Wird im Fragebogen angezeigt.
  // Den echten Wert bewusst setzen. Die Ausschluss-Antwort ist nur ein Hinweis, keine Diagnose.
  mindestbudgetText: "XX €",

  // Kontakt-Adresse für Rückfragen
  kontaktMail: "[deine-adresse@beispiel.de]",

  // Kostenloser Leitfaden für Personen, die nicht passen (Link oder Platzhalter)
  leitfadenLink: "#leitfaden-platzhalter"
};
