/*
 * config.js: der EINZIGE Ort für deine Angaben.
 * Ändere nur die Werte in Anführungszeichen. Alle Seiten lesen diese Werte aus.
 * Leer lassen ('') = der Platzhalter aus der Seite bleibt sichtbar.
 * Die Beispielwerte sind ausgedacht (Kundenumfrage). Ersetze sie.
 */
window.FUNNEL = {
  // Wer befragt? Erscheint im Fuß und in den rechtlichen Hinweisen.
  anbieter: '[Dein Name oder Firmenname]',

  // Name der Umfrage (Überschriften, Mails).
  produktname: 'Kundenumfrage: Dein Feedback',

  // Ein Satz: Warum soll jemand mitmachen?
  versprechen: 'Vier kurze Fragen, etwa eine Minute. Deine Antworten helfen uns, besser zu werden.',

  // Akzentfarbe als Hex-Wert. Weißer Text auf dieser Farbe muss mindestens Kontrast 4,5:1 haben.
  farbe: '',

  // Kontakt für Rückmeldungen, auch kritische (Fuß und Dankseite).
  kontaktMail: '[deine-Mail@beispiel.de]',

  // Link zu einem Bewertungsportal. Gilt für ALLE Teilnehmenden gleich (keine Auswahl nach Antwort).
  bewertungsLink: '[Link zu deinem Bewertungsportal]',

  // Anzahl der Schritte für Zähler (nicht benötigt, aus Kompatibilität mit funnel.js).
  anzahlTage: 1,

  // Frist: nur mit echtem Datum (JJJJ-MM-TT), sonst leer. Wird für den Countdown genutzt.
  frist: ''
};
