/*
 * config.js: der EINZIGE Ort für deine Angaben.
 * Ändere nur die Werte in Anführungszeichen. Alle Seiten lesen diese Werte aus.
 * Leer lassen ('') = der Platzhalter aus der Seite bleibt sichtbar.
 * Die Beispielwerte sind ausgedacht (lokales Angebot). Ersetze sie.
 */
window.FUNNEL = {
  // Name des Betriebs (Fuß, Bestätigung, Impressum-Verweis).
  anbieter: '[Dein Betrieb]',

  // Leistung, für die Termine gebucht werden (Überschriften, Mails).
  produktname: 'Erstberatung vor Ort',

  // Ein Satz: Was bekommt der Besuch konkret?
  versprechen: 'Ein kostenloses 30-Minuten-Gespräch in unserem Studio in [Ort]. Du erfährst, welche Leistung zu dir passt, und gehst ohne Verpflichtung.',

  // Akzentfarbe als Hex-Wert. Weißer Text auf dieser Farbe muss mindestens Kontrast 4,5:1 haben.
  farbe: '',

  // Gutschein: Text und Bedingungen. Bedingungen immer vollständig nennen.
  gutscheinText: '10 € Rabatt auf die erste Behandlung',
  gutscheinBedingungen: 'Gültig bis zum Datum unten, einmal pro Person, nur gegen Vorlage des Gutscheins, nicht mit anderen Aktionen kombinierbar, keine Barauszahlung.',

  // Ende der Gutschein-Gültigkeit als ECHTES Datum (JJJJ-MM-TT). Leer = Platzhalter bleibt.
  gutscheinGueltigBis: '',

  // Anschrift, Telefon und Öffnungszeiten (nur Platzhalter, bewusst eintragen).
  adresse: '[Straße Hausnummer, PLZ Ort]',
  telefon: '[Telefonnummer]',
  oeffnungszeiten: '[Mo bis Fr 9 bis 18 Uhr]',

  // Kontakt-E-Mail für Rückfragen (Fuß).
  kontaktMail: '[deine-Mail@beispiel.de]',

  // Frist: nur mit echtem Datum (JJJJ-MM-TT), sonst leer. Wird für den Countdown genutzt.
  frist: '',

  // Anzahl der Tagesseiten (nicht benötigt, aus Kompatibilität mit funnel.js).
  anzahlTage: 1
};
