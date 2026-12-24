/*
  config.js – EINZIGE Datei, die du für deinen VSL-Funnel (Video-Sales-Letter) anpassen musst.
  Alle Seiten lesen diese Werte aus. Texte in [eckigen Klammern] sind Platzhalter.
  Beispieltexte sind ausgedacht. Vorlage / Demo: Es wird nichts bestellt und nichts gesendet.
*/
window.FUNNEL = {

  // --- Deine Angaben ---------------------------------------------------------
  anbieter: "[Dein Name oder Firmenname]",           // erscheint im Footer und in Rechtstexten
  logoText: "KI-Kurs",                                 // kurzer Text im Kopf, z. B. dein Kürzel
  produktname: "KI-Werkstatt für Selbstständige",     // Beispiel: Name deines digitalen Produkts
  versprechen: "In einem kurzen Video zeige ich dir, wie du mit KI-Hilfe eine klare Angebotsseite für dein eigenes Angebot schreibst. Ohne Technik-Vorwissen.",
  preisText: "XX € inkl. MwSt.",                      // Gesamtpreis mit Hinweis auf Mehrwertsteuer
  zahlungsart: "[Einmalzahlung oder Abo: bitte angeben]",
  kontaktMail: "[kontakt@deine-domain.de]",

  // Zahlungslink deines Zahlungsdienstes. Solange [Platzhalter] steht, zeigt die Seite
  // einen Hinweis und leitet nicht weiter. Anbieter bewusst nicht genannt.
  zahlungslink: "[Zahlungslink hier]",

  // Optional: eigene Akzentfarbe als Hex-Wert, z. B. "#f59e0b". Leer = Standardfarbe.
  farbe: "",

  // --- Angebot ---------------------------------------------------------------
  angebotsTitel: "Deine Angebotsseite in einer Woche",
  angebotsText: "Du bekommst Schritt-für-Schritt-Anleitungen, Textbausteine und eine Checkliste. Du arbeitest in deinem eigenen Tempo.",
  // Stichpunkte, die auf der Bestellseite als Liste erscheinen (beliebig viele, mindestens drei).
  vorteile: [
    "Eine fertige Gliederung für deine Angebotsseite",
    "Prompt-Vorlagen, die du mit deinen Daten füllst",
    "Checkliste für Rechtliches und Datenschutz, vor dem Veröffentlichen",
    "Lebenslanger Zugriff auf die Materialien (Beispiel, bitte prüfen)"
  ]
};
// Hinweis: Eine Garantie nennst du nur, wenn es sie wirklich gibt. Dann Text in 02-bestellung.html ergänzen.
