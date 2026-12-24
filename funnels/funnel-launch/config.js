/*
  config.js – EINZIGE Datei, die du für deinen Launch-Funnel anpassen musst.
  Alle Seiten lesen diese Werte aus. Texte in [eckigen Klammern] sind Platzhalter.
  Beispieltexte sind ausgedacht. Vorlage / Demo: Es wird nichts gesendet und nichts bestellt.
*/
window.FUNNEL = {

  // --- Deine Angaben ---------------------------------------------------------
  anbieter: "[Dein Name oder Firmenname]",          // erscheint im Footer und in Rechtstexten
  logoText: "KI-Kurs",                                // kurzer Text im Kopf, z. B. dein Kürzel
  produktname: "Dein KI-Alltag: der Kurs",           // Beispiel: Name deines Kurses oder Produkts
  versprechen: "Ein Kurs mit Wochenplan, in dem du KI-Werkzeuge Schritt für Schritt in deinen Alltag einbaust. Ohne Vorwissen.",
  preisText: "XX € inkl. MwSt.",                     // Gesamtpreis mit Hinweis auf Mehrwertsteuer
  zahlungsart: "[Einmalzahlung oder Ratenzahlung: bitte angeben]",
  kontaktMail: "[kontakt@deine-domain.de]",

  // --- Startdatum und echte Fristen -----------------------------------------
  // Format: "JJJJ-MM-TTThh:mm", z. B. "2027-02-01T19:00". Leer lassen = KEIN Countdown.
  // Nur ein echtes Datum eintragen. Ein erfundenes Datum ist irreführend.
  startDatum: "",
  // Echte Frist für einen Frühbucherpreis, gleiches Format. Leer = keine Frist-Anzeige.
  fristEnde: "",
  // Ehrlicher Vorteil der Warteliste, z. B. "Du bekommst die Unterlagen eine Woche vor allen anderen."
  // Nur schreiben, was du wirklich einhältst.
  wartelistenVorteil: "[Ehrlichen Vorteil der Warteliste nennen, oder diesen Satz streichen]",

  // Zahlungslink deines Zahlungsdienstes. Solange [Platzhalter] steht, zeigt die Seite
  // einen Hinweis und leitet nicht weiter. Anbieter bewusst nicht genannt.
  zahlungslink: "[Zahlungslink hier]",

  // Optional: eigene Akzentfarbe als Hex-Wert, z. B. "#4338ca". Leer = Standardfarbe.
  farbe: "",

  // --- Angebot ---------------------------------------------------------------
  angebotsTitel: "Vier Wochen, ein Plan, eine KI-Routine",
  angebotsText: "Du arbeitest wöchentlich an einem Modul, mit Anleitung, Vorlagen und einer Checkliste. Der Kurs ersetzt keine persönliche Beratung.",
  // Stichpunkte für die Launch- und Bestellseite (mindestens drei, ehrlich formuliert).
  vorteile: [
    "Vier Module, je ca. 60 Minuten Lernzeit (Beispiel, bitte prüfen)",
    "Vorlagen und Prompts für deinen Arbeitsalltag",
    "Wöchentliche Checkliste mit kleinen, realistischen Zielen",
    "Gruppen-Austausch per [Plattform, bitte angeben]"
  ]
};
