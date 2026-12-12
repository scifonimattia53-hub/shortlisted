import type { Guide } from './types';

export const itGuides: Guide[] = [
  {
    id: 'ats-guide',
    locale: 'it',
    slug: 'cv-compatibile-ats-guida-pratica',
    title: 'CV compatibile con gli ATS: come funzionano davvero i software di selezione',
    metaDescription: "Scopri come i sistemi ATS leggono il CV in Italia e all'estero senza falsi miti, quali errori grafici bloccano il parsing e come impaginare un CV efficace in Word.",
    quickAnswer: 'Un ATS (Applicant Tracking System) è un database gestionale che estrae i dati del tuo CV in campi ricercabili dai recruiter: nella maggior parte dei casi non esiste un "robot che scarta automaticamente il 75% dei candidati". I problemi nascono quando colonne multiple, tabelle o grafiche complessi confondono la lettura del testo e rendono invisibili le tue competenze nelle ricerche.',
    updatedAt: '2026-12-12',
    readingTime: '7 min di lettura',
    sections: [
      {
        heading: 'Cosa succede davvero quando invii il CV su un portale aziendale?',
        paragraphs: [
          'In Italia e in Europa sempre più aziende medium-large, società di consulenza e agenzie per il lavoro utilizzano piattaforme ATS (come Workday, Greenhouse, Taleo, InRecruiting o Altamira) per raccogliere e ordinare centinaia di candidature per ogni posizione.',
          'Quando carichi il file, il software di parsing scompone il documento in sezioni: anagrafica, esperienze lavorative, titoli di studio, lingue e parole chiave. Se il tuo CV usa caselle di testo flottanti, barre grafiche per le competenze o intestazioni complesse, il sistema può mescolare le date o saltare intere righe.'
        ]
      },
      {
        heading: 'Meglio il formato Europass o un CV moderno a colonna singola?',
        paragraphs: [
          "Il modello Europass tradizionale è spesso molto lungo, dispersivo e ricco di tabelle annidate che alcuni parser leggono male. Un CV in Word a colonna singola pulita mantiene l'ordine naturale di lettura dall'alto verso il basso ed è molto più rapido da scorrere anche per un selezionatore umano."
        ],
        table: {
          headers: ['Elemento', 'CV grafico / Europass pesante', 'CV Word a colonna singola ATS'],
          rows: [
            ['Struttura pagina', 'Colonne affiancate, tabelle o icone', "Flusso lineare dall'alto verso il basso"],
            ['Formato file', 'PDF esportato come immagine o grafica', 'File .docx nativo pulito (o PDF testuale)'],
            ['Competenze', 'Barre percentuali o stelline (illeggibili)', 'Elenco testuale chiaro diviso per area'],
            ['Dati di contatto', "Inseriti nell'intestazione (header) di Word", 'Scritti direttamente nel corpo della prima pagina'],
            ['Titoli sezioni', 'Nomi creativi ("Chi sono", "Il mio percorso")', 'Titoli standard ("Esperienza", "Competenze", "Formazione")']
          ]
        }
      },
      {
        heading: 'Quali accorgimenti pratici migliorano subito la leggibilità del CV?',
        paragraphs: [
          'Non servono trucchi nascosti (come il testo bianco invisibile, che i sistemi moderni segnalano o ignorano). Bastano ordine strutturale e coerenza terminologica:'
        ],
        bullets: [
          'Usa titoli di sezione riconoscibili: Profilo, Esperienza lavorativa, Competenze, Formazione, Certificazioni.',
          "Scrivi le date in modo uniforme (es. Marzo 2023 - Presente) vicino al ruolo e all'azienda.",
          "Inserisci sia l'acronimo sia il termine esteso delle competenze chiave (es. \"Controllo di Gestione\" o \"Search Engine Optimization (SEO)\").",
          "Evita di inserire numero di telefono ed email nell'intestazione superiore di Word: mettili subito sotto il tuo nome nel corpo del documento."
        ]
      }
    ],
    faqs: [
      { question: 'In Italia le aziende usano davvero gli ATS?', answer: 'Sì, soprattutto aziende strutturate, multinazionali, società di selezione e portali career dedicati. Anche dove il CV viene letto solo da una persona, una struttura pulita riduce il tempo di lettura a pochi secondi.' },
      { question: 'Conviene inviare il CV in formato Word (.docx) o PDF?', answer: 'Se il portale non richiede esplicitamente solo il PDF, il formato .docx è il più sicuro per i parser ATS. Se preferisci il PDF, verifica sempre che il testo sia selezionabile e copiabile in ordine corretto.' },
      { question: 'Devo mettere la foto sul CV in Italia?', answer: "In Italia la foto è ancora diffusa ma non obbligatoria per legge; se la inserisci, usa un'immagine sobria senza elementi grafici che spostino le colonne del testo. Per candidature verso USA o Regno Unito va invece sempre rimossa." }
    ]
  },
  {
    id: 'ai-tailoring-guide',
    locale: 'it',
    slug: 'adattare-cv-annuncio-lavoro-ai',
    title: "Come adattare il CV a un annuncio di lavoro con l'AI senza inventare competenze",
    metaDescription: "Metodo pratico in 4 passi per usare l'intelligenza artificiale per allineare il tuo CV a un annuncio reale senza frasi fatte o informazioni inventate.",
    quickAnswer: "Per adattare il CV con l'AI in modo credibile non chiedere mai \"riscrivi il mio CV per questo annuncio\". Usa invece l'AI per estrarre i 8-10 requisiti concreti dell'offerta, confrontarli con le tue esperienze reali e riformulare solo i punti pertinenti con linguaggio naturale e risultati verificabili.",
    updatedAt: '2026-12-12',
    readingTime: '6 min di lettura',
    sections: [
      {
        heading: "Perché i CV riscritti interamente dall'AI vengono scartati?",
        paragraphs: [
          "Chi copia un annuncio e chiede all'AI di generare un nuovo CV ottiene quasi sempre testi pieni di aggettivi generici (\"professionista dinamico orientato ai risultati\") e competenze mai possedute davvero. I selezionatori riconoscono immediatamente questo stile artificiale e al primo colloquio telefonico emergono subito le incoerenze.",
          "L'AI è utilissima come strumento di analisi e confronto tra il tuo storico reale e ciò che cerca l'azienda, ma ogni riga finale deve restare fedele a ciò che sai fare."
        ]
      },
      {
        heading: 'Qual è il flusso in 4 passi per adattare il CV in 15 minuti?',
        paragraphs: [
          'Parti da un CV Master completo con tutte le tue esperienze e segui questa sequenza ordinata:'
        ],
        bullets: [
          "Passo 1 - Estrai i requisiti chiave: chiedi all'AI di individuare strumenti, responsabilità ricorrenti e parole chiave esatte presenti nell'annuncio.",
          "Passo 2 - Confronta con il tuo CV Master: chiedi quali esperienze reali hai già svolto ma descritto con parole diverse rispetto all'annuncio.",
          'Passo 3 - Riscrivi 3-4 bullet point mirati: imponi al prompt di usare solo dati presenti nel tuo CV, vietando aggettivi enfatici o competenze non dimostrabili.',
          'Passo 4 - Revisione ad alta voce: rileggi ogni punto e chiediti se sapresti raccontarlo con un esempio concreto in 30 secondi al colloquio.'
        ]
      },
      {
        heading: "Che differenza c'è tra un prompt generico e uno strutturato?",
        paragraphs: [
          'La qualità del risultato dipende interamente dai vincoli che dai al modello AI.'
        ],
        table: {
          headers: ['Aspetto', 'Prompt generico ("Ottimizza il CV")', 'Prompt vincolato ai fatti'],
          rows: [
            ['Aderenza alla realtà', 'Tende ad aggiungere skill non possedute', 'Usa solo esperienze e numeri del tuo CV Master'],
            ['Tono di voce', 'Formule ripetitive e poco naturali', 'Linguaggio professionale sobrio e diretto'],
            ['Allineamento annuncio', 'Vago e standardizzato', 'Riprende la terminologia esatta del ruolo'],
            ['Sicurezza al colloquio', 'Rischio di domande su temi non padroneggiati', 'Ogni riga corrisponde a un caso reale vissuto']
          ]
        }
      }
    ],
    faqs: [
      { question: "I recruiter si accorgono se ho usato l'AI per migliorare il CV?", answer: "Se lasci frasi standard piene di superlativi sì. Se invece usi l'AI per ordinare le idee e poi rivedi il testo con il tuo tono naturale, il risultato appare semplicemente chiaro e ben scritto." },
      { question: 'Devo personalizzare il CV per ogni singola candidatura?', answer: "Concentra la personalizzazione completa sulle offerte più in linea con il tuo profilo. Per annunci molto simili tra loro basta spesso aggiornare il profilo iniziale e l'ordine dei punti chiave." },
      { question: 'Adattare il CV garantisce di ottenere il colloquio?', answer: 'Nessun metodo può garantire colloqui o assunzioni, perché entrano in gioco tempistiche aziendali, budget e numero di candidati. Un CV ben allineato aumenta però la chiarezza con cui viene valutato il tuo profilo.' }
    ]
  }
];
