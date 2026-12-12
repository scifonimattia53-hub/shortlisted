import type { Guide } from './types';

export const deGuides: Guide[] = [
  {
    id: 'ats-guide',
    locale: 'de',
    slug: 'ats-lebenslauf-leitfaden',
    title: 'ATS-kompatibler Lebenslauf: Wie Bewerbermanagementsysteme wirklich arbeiten',
    metaDescription: 'Erfahren Sie, wie Bewerbermanagementsysteme (ATS) Lebensläufe im DACH-Raum auslesen, welche Layout-Fehler Probleme verursachen und wie ein sauberer Word-Lebenslauf aussieht.',
    quickAnswer: 'Ein Bewerbermanagementsystem (ATS) ist eine Recruiting-Datenbank, die Ihren Lebenslauf in durchsuchbare Felder zerlegt – es lehnt Bewerber in der Regel nicht automatisch per KI ab. Schwierigkeiten entstehen vor allem dann, wenn mehrspaltige Design-Vorlagen, Textfelder oder Grafiken die Textreihenfolge beim Auslesen durcheinanderbringen.',
    updatedAt: '2026-12-12',
    readingTime: '7 Min. Lesezeit',
    sections: [
      {
        heading: 'Was passiert technisch, wenn Sie Ihren Lebenslauf hochladen?',
        paragraphs: [
          'Viele mittelständische Unternehmen und Konzerne in Deutschland, Österreich und der Schweiz nutzen Systeme wie SAP SuccessFactors, Workday, Personio oder Softgarden. Beim Hochladen extrahiert ein sogenannter CV-Parser Kontaktdaten, Stationen, Zeiträume, Abschlüsse und Fachkenntnisse in strukturierte Datenbankfelder.',
          'Recruiter filtern anschließend nach Jobtiteln, Fachbegriffen, Sprachkenntnissen oder Standort. Wenn Ihr Lebenslauf auf verschachtelten Tabellen, Balkendiagrammen für Skills oder Textboxen basiert, erkennt der Parser wichtige Begriffe oft nicht zuverlässig.'
        ]
      },
      {
        heading: 'Klassischer Design-Lebenslauf vs. einspaltiger ATS-Lebenslauf im Vergleich',
        paragraphs: [
          'Ein klar aufgebauter einspaltiger Lebenslauf verbindet die im deutschsprachigen Raum geschätzte Übersichtlichkeit mit sauberer technischer Lesbarkeit.'
        ],
        table: {
          headers: ['Merkmal', 'Mehrspaltige Design-Vorlage', 'Einspaltiger Word-Lebenslauf (ATS)'],
          rows: [
            ['Seitenaufbau', 'Zwei Spalten, Textboxen, grafische Elemente', 'Klarer Lesefluss von oben nach unten'],
            ['Dateiformat', 'Grafiklastiges PDF', 'Sauberes .docx-Dokument (oder textbasiertes PDF)'],
            ['Kenntnisse', 'Punkte- oder Balkenbewertungen (nicht auslesbar)', 'Klare Textbegriffe mit Sprachniveau (z. B. C1)'],
            ['Kontaktdaten', 'In der Kopfzeile platziert', 'Direkt oben im Haupttextbereich'],
            ['Überschriften', 'Kreative Titel („Über mich“, „Stationen“)', 'Standardtitel („Berufserfahrung“, „Ausbildung“, „Kenntnisse“)']
          ]
        }
      },
      {
        heading: 'Welche Regeln sorgen für ein fehlerfreies Auslesen im DACH-Raum?',
        paragraphs: [
          'Verzichten Sie auf versteckte Tricks wie weiße Schrift im Hintergrund – moderne Systeme erkennen oder ignorieren solche Manipulationen. Setzen Sie stattdessen auf klare Struktur:'
        ],
        bullets: [
          'Verwenden Sie eindeutige Überschriften: Kurzprofil, Berufserfahrung, Ausbildung, Kenntnisse und Zertifikate.',
          'Schreiben Sie Zeiträume einheitlich im Format MM/JJJJ – MM/JJJJ oder Monat JJJJ – Monat JJJJ.',
          'Nennen Sie Fachbegriffe sowohl ausgeschrieben als auch als gängige Abkürzung (z. B. „Enterprise Resource Planning (ERP)“).',
          'Platzieren Sie Name, E-Mail, Telefonnummer und Wohnort im normalen Textkörper statt in der Word-Kopfzeile.'
        ]
      }
    ],
    faqs: [
      { question: 'Sortiert ein ATS Bewerbungen in Deutschland automatisch aus?', answer: 'In den meisten Unternehmen treffen weiterhin Personaler die Auswahl. Ein unsauber ausgelesener Lebenslauf führt jedoch dazu, dass Ihr Profil bei Stichwortsuchen in der Datenbank nicht erscheint.' },
      { question: 'Gehört ein Bewerbungsfoto in einen ATS-kompatiblen Lebenslauf?', answer: 'In Deutschland ist ein professionelles Foto weiterhin üblich, rechtlich aber keine Pflicht. Wenn Sie eines einfügen, platzieren Sie es sauber ohne komplexe Tabellenkonstruktionen; für Bewerbungen in den USA oder Großbritannien lassen Sie es weg.' },
      { question: 'Ist .docx oder PDF besser?', answer: 'Sofern das Bewerbungsportal kein reines PDF verlangt, ist eine saubere .docx-Datei besonders zuverlässig für Parser. Bei PDFs sollten Sie prüfen, ob sich der gesamte Text in der richtigen Reihenfolge markieren lässt.' }
    ]
  },
  {
    id: 'ai-tailoring-guide',
    locale: 'de',
    slug: 'lebenslauf-stellenanzeige-anpassen-ki',
    title: 'Lebenslauf mit KI an eine Stellenanzeige anpassen – praxisnah und ohne Floskeln',
    metaDescription: 'Ein strukturierter 4-Schritte-Ablauf, um Ihren Lebenslauf mithilfe von KI-Prompts ehrlich auf eine Stellenanzeige abzustimmen – ohne leere Worthülsen.',
    quickAnswer: 'Lassen Sie Ihren Lebenslauf niemals komplett von einer KI neu schreiben. Nutzen Sie KI-Prompts stattdessen zuerst zur Analyse der wichtigsten Anforderungen aus der Stellenanzeige, gleichen Sie diese mit Ihren tatsächlichen Erfahrungen ab und formulieren Sie gezielte Stichpunkte in klarem, natürlichem Deutsch.',
    updatedAt: '2026-12-12',
    readingTime: '6 Min. Lesezeit',
    sections: [
      {
        heading: 'Warum fallen ungeprüfte KI-Lebensläufe negativ auf?',
        paragraphs: [
          'Wer einfach Lebenslauf und Stellenanzeige kopiert und „Optimiere meinen Lebenslauf“ eingibt, erhält fast immer austauschbare Formulierungen („ergebnisorientierter Teamplayer mit ausgeprägter Hands-on-Mentalität“) oder erfundene Aufgaben.',
          'Recruiter lesen solche Texte täglich und erkennen Schablonen sofort. KI ist ein hervorragendes Analyse-Werkzeug für den Abgleich zweier Texte – die inhaltliche Verantwortung bleibt bei Ihnen.'
        ]
      },
      {
        heading: 'Wie funktioniert die Anpassung in 4 klaren Schritten?',
        paragraphs: [
          'Arbeiten Sie mit einem ausführlichen Master-Lebenslauf und gehen Sie bei wichtigen Bewerbungen systematisch vor:'
        ],
        bullets: [
          'Schritt 1 – Anforderungen extrahieren: Lassen Sie die KI die 8 bis 10 wichtigsten Fachbegriffe, Aufgaben und Qualifikationen aus der Anzeige herausfiltern.',
          'Schritt 2 – Lücken-Abgleich: Prüfen Sie gemeinsam mit der KI, welche dieser Punkte Sie bereits beherrschen, aber im Lebenslauf anders benannt haben.',
          'Schritt 3 – Stichpunkte präzisieren: Formulieren Sie 2 bis 3 bestehende Tätigkeitsbeschreibungen so um, dass die relevanten Begriffe aus der Anzeige wahrheitsgemäß vorkommen.',
          'Schritt 4 – Realitätscheck: Lesen Sie jeden Punkt laut vor. Alles, was Sie im Vorstellungsgespräch nicht konkret belegen können, wird gestrichen.'
        ]
      },
      {
        heading: 'Unterschied zwischen vagem Prompt und strukturiertem Prompt',
        paragraphs: [
          'Klare Leitplanken im Prompt verhindern Übertreibungen und sparen Zeit bei der Nachbearbeitung.'
        ],
        table: {
          headers: ['Kriterium', 'Vager Standard-Prompt', 'Strukturierter Fakten-Prompt'],
          rows: [
            ['Faktentreue', 'Erfindet leicht fehlende Kenntnisse', 'Nutzt ausschließlich Inhalte aus Ihrem Master-CV'],
            ['Sprachstil', 'Überladene Werbefloskeln', 'Sachlich, präzise und branchenüblich'],
            ['Passung zur Stelle', 'Oberflächlich', 'Übernimmt exakte Fachbegriffe der Ausschreibung'],
            ['Sicherheit im Gespräch', 'Risiko bei detaillierten Rückfragen', 'Jede Aussage basiert auf eigener Praxiserfahrung']
          ]
        }
      }
    ],
    faqs: [
      { question: 'Erkennen Personaler, ob KI bei der Formulierung geholfen hat?', answer: 'Wenn typische KI-Floskeln unkorrigiert stehen bleiben, fällt das sofort auf. Wenn Sie KI nur zur Strukturierung nutzen und anschließend im eigenen Stil glätten, wirkt das Dokument schlicht klar und gut gegliedert.' },
      { question: 'Muss ich für jede Bewerbung einen eigenen Lebenslauf erstellen?', answer: 'Investieren Sie die volle Anpassung in Stellen, die sehr gut zu Ihrem Profil passen. Bei sehr ähnlichen Positionen genügt meist eine gezielte Anpassung von Kurzprofil und Schwerpunkten.' },
      { question: 'Garantiert ein angepasster Lebenslauf eine Einladung zum Gespräch?', answer: 'Nein. Einladungen hängen auch von Budget, internen Besetzungen und Mitbewerbern ab. Eine präzise Anpassung stellt jedoch sicher, dass Ihre relevanten Erfahrungen sofort sichtbar sind.' }
    ]
  }
];
