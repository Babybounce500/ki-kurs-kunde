/*
  config.js – EINZIGE Datei, die du für deinen Quiz-Funnel anpassen musst.
  Alle Seiten lesen diese Werte aus. Texte in [eckigen Klammern] sind Platzhalter:
  Solange sie stehen, ist sichtbar, dass noch etwas fehlt. Beispieltexte sind ausgedacht.
  Vorlage / Demo: Es wird nichts gesendet und nichts gespeichert.
*/
window.FUNNEL = {

  // --- Deine Angaben ---------------------------------------------------------
  anbieter: "[Dein Name oder Firmenname]",          // erscheint im Footer
  logoText: "KI-Kurs",                                // kurzer Text im Kopf, z. B. dein Kürzel
  produktname: "KI-Einstieg in 5 Tagen",             // Beispiel: Name deines Angebots
  versprechen: "Beantworte 6 kurze Fragen und erfahre in wenigen Minuten, welcher KI-Einstieg zu deinem Alltag passt.",
  preisText: "XX € inkl. MwSt.",                     // Preisangabe mit Hinweis auf Mehrwertsteuer
  kontaktMail: "[kontakt@deine-domain.de]",          // für den Hilfe-Hinweis auf der Danke-Seite

  // Link zu deiner Angebotsseite. Solange [Platzhalter] steht, bleibt der Button ohne Ziel.
  angebotLink: "[Link zum Angebot]",

  // Optional: eigene Akzentfarbe als Hex-Wert, z. B. "#0f766e". Leer = Standardfarbe.
  // Achtung: Weißer Text auf dem Button braucht mindestens 4,5:1 Kontrast.
  farbe: "",

  // --- Quiz: Fragen -----------------------------------------------------------
  // Jede Antwort gibt Punkte für einen Ergebnistyp (a, b oder c).
  // Die Schlüssel a, b, c müssen zu "ergebnisse" weiter unten passen.
  // Gleichstand: der Typ, der zuerst in "ergebnisse" steht, gewinnt.
  quiz: {
    fragen: [
      {
        frage: "Wie viel Zeit planst du pro Woche für Neues ein?",
        antworten: [
          { text: "Höchstens eine Stunde", punkte: { a: 2 } },
          { text: "Zwei bis drei Stunden", punkte: { b: 2 } },
          { text: "Mehr als drei Stunden", punkte: { c: 2 } }
        ]
      },
      {
        frage: "Was bremst dich im Alltag am meisten?",
        antworten: [
          { text: "Ich weiß nicht, wo ich anfangen soll", punkte: { a: 2 } },
          { text: "Mir fehlt ein fester Plan", punkte: { b: 2 } },
          { text: "Ich habe Ideen, aber keine Zeit zum Umsetzen", punkte: { c: 2 } }
        ]
      },
      {
        frage: "Wie vertraut bist du mit KI-Werkzeugen?",
        antworten: [
          { text: "Ich habe sie noch kaum ausprobiert", punkte: { a: 2 } },
          { text: "Ich nutze sie gelegentlich", punkte: { b: 2 } },
          { text: "Ich nutze sie regelmäßig", punkte: { c: 2 } }
        ]
      },
      {
        frage: "Was wäre für dich nach 4 Wochen ein guter Stand?",
        antworten: [
          { text: "Ich habe ein erstes Ergebnis, das ich zeigen kann", punkte: { a: 2 } },
          { text: "Ich habe eine feste Routine", punkte: { b: 2 } },
          { text: "Ich habe ein Projekt fertig umgesetzt", punkte: { c: 2 } }
        ]
      },
      {
        frage: "Wie lernst du am liebsten?",
        antworten: [
          { text: "Kurz, praktisch, mit einem sofort nutzbaren Ergebnis", punkte: { a: 2 } },
          { text: "Schritt für Schritt, mit Vorlagen und Checklisten", punkte: { b: 2 } },
          { text: "Im Austausch mit anderen, mit Rückmeldung", punkte: { c: 2 } }
        ]
      },
      {
        frage: "Wie viel Budget möchtest du in den Einstieg investieren?",
        antworten: [
          { text: "Eher wenig, ich teste erst", punkte: { a: 2 } },
          { text: "Ein mittlerer Betrag, wenn der Nutzen klar ist", punkte: { b: 2 } },
          { text: "Ich investiere gezielt in Begleitung", punkte: { c: 2 } }
        ]
      }
    ]
  },

  // --- Quiz: Ergebnisse -------------------------------------------------------
  // Diese Texte stehen auf 03-ergebnis.html. "angebotText" bitte mit echtem Inhalt füllen.
  ergebnisse: {
    a: {
      titel: "Der Schnellstarter",
      text: "Du willst etwas Greifbares, ohne viel Vorlauf. Ein kurzer, praktischer Einstieg passt zu dir: wenige Minuten am Tag, ein erstes Ergebnis nach dem ersten Tag.",
      angebotName: "[Dein Angebot] – Kurzkurs für den Einstieg",
      angebotText: "Ein kompakter Kurs mit 5 kurzen Lektionen und Vorlagen. Preis: XX €. Du bestimmst das Tempo selbst."
    },
    b: {
      titel: "Der Strukturierer",
      text: "Du brauchst einen klaren Plan und Routinen, damit aus Ideen Gewohnheiten werden. Dir hilft ein Wochenplan mit festen Zeiten und Checklisten.",
      angebotName: "[Dein Angebot] – Wochenplan mit Begleitung",
      angebotText: "Vier Wochen mit Plan, Vorlagen und wöchentlichem Check-in. Preis: XX €."
    },
    c: {
      titel: "Der Umsetzer",
      text: "Du hast die Ideen und willst sie umsetzen. Am meisten bringt dir ein Projekt mit Rückmeldung von außen, damit du nicht allein an Hürden hängst.",
      angebotName: "[Dein Angebot] – Projektwerkstatt in der Gruppe",
      angebotText: "Gemeinsam an einem eigenen Projekt arbeiten, mit Feedback-Runden. Preis: XX €."
    }
  }
};
