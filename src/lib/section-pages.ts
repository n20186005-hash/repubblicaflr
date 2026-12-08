import type { getNearbyRating } from './nearby-ratings';
import { enrichNearbyPage, getNearbyPage, nearbySlugs } from './nearby';
import type { Lang } from '../i18n/ui';

export interface SectionLink {
  title: string;
  href: string;
  summary: string;
}

export interface SectionBlock {
  title: string;
  body: string[];
  bullets?: string[];
  steps?: string[];
  table?: { label: string; value: string }[];
  links?: { label: string; href: string }[];
  note?: string;
}

export interface SectionFaq {
  q: string;
  a: string;
}

export interface SectionPageData {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  headline: string;
  lead: string;
  updatedLabel: string;
  mapLabel: string;
  mapHref: string;
  attractionName?: string;
  rating?: ReturnType<typeof getNearbyRating>;
  image?: { src: string; alt: string; source: string };
  breadcrumbs: { label: string; href: string }[];
  facts: { label: string; value: string }[];
  sections: SectionBlock[];
  childLinks?: SectionLink[];
  relatedLinks?: SectionLink[];
  faq?: SectionFaq[];
  sources: { label: string; href: string }[];
}

const mapsHref = 'https://maps.app.goo.gl/9ppZiqiEpGnTebRTA';
const ztlHref = 'https://www.feelflorence.it/it/dalla-redazione/come-muoversi-auto-firenze-la-ztl';
const feelFlorencePlaceHref = 'https://www.feelflorence.it/it/punti-di-interesse/piazza-della-repubblica';
const visitTuscanyPlaceHref = 'https://www.visittuscany.com/it/attrazioni/piazza-della-repubblica-a-firenze/';
const autolineeHref = 'https://www.at-bus.it/it/linee-e-orari/firenze-urbano/c2';
const tramviaHref = 'https://www.gestramvia.it/';
const florenceAirportHref = 'https://www.aeroporto.firenze.it/';
const pisaAirportHref = 'https://www.pisa-airport.com/en/';
const comuneHref = 'https://www.comune.fi.it/';
const palazzoStrozziHref = 'https://www.palazzostrozzi.org/';
const accessibilityComuneHref = 'https://www.comune.fi.it/';
const orsanmicheleOfficialHref = 'https://bargellomusei.it/en/museum/orsanmichele/';
const duomoOfficialHref = 'https://duomo.firenze.it/en/home';
const duomoTicketsHref = 'https://tickets.duomo.firenze.it/en/products/tickets/3006';
const piazzaSignoriaFeelHref = 'https://www.feelflorence.it/en/node/11533';
const ponteVecchioFeelHref = 'https://www.feelflorence.it/en/points-interest/ponte-vecchio';
const porcellinoFeelHref = 'https://www.feelflorence.it/en/market-porcellino-florence';
const porcellinoOfficialHref = 'https://www.mercatodelporcellino.it/';
const shoppingFeelHref = 'https://www.feelflorence.it/en/experiences-itineraries/shopping-florence';

function pathFor(lang: Lang, slug: string): string {
  return lang === 'it' ? `/${slug}/` : `/en/${slug}/`;
}

function homeLabel(lang: Lang): string {
  return lang === 'it' ? 'Home' : 'Home';
}

function pageLabel(lang: Lang, label: string): { label: string; href: string } {
  return { label, href: lang === 'it' ? '/' : '/en/' };
}

const itPages: Record<string, SectionPageData> = {
  'come-arrivare': {
    slug: 'come-arrivare',
    title: 'Come arrivare a Piazza della Repubblica Firenze: mappa e indicazioni',
    description:
      'Mappa, indirizzo, coordinate e indicazioni per raggiungere Piazza della Repubblica a Firenze da stazione, Duomo, tramvia e aeroporti.',
    eyebrow: 'Mappa e trasporti',
    headline: 'Come arrivare a Piazza della Repubblica',
    lead:
      'Questa pagina raccoglie il punto mappa corretto, l’indirizzo ufficiale e le scelte più pratiche per arrivare alla piazza a piedi, con i mezzi o con un ultimo tratto dal parcheggio.',
    updatedLabel: 'Aggiornato con strategia SEO del 2 novembre 2026',
    mapLabel: 'Apri la mappa',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Come arrivare', href: pathFor('it', 'come-arrivare') }
    ],
    facts: [
      { label: 'Indirizzo', value: 'Piazza della Repubblica, 50123 Firenze FI' },
      { label: 'Coordinate', value: '43.7714263, 11.254019' },
      { label: 'Plus code', value: 'Q7C3+HJ, Firenze' }
    ],
    sections: [
      {
        title: 'Usa il punto giusto sulla mappa',
        body: [
          'Per il navigatore e per Google Maps conviene usare sempre “Piazza della Repubblica, 50123 Firenze” oppure il link mappa diretto di questa guida. La query generica “Piazza della Repubblica” può restituire altre città italiane.',
          'La piazza è nel cuore del centro storico: gli ultimi minuti quasi sempre si fanno a piedi, anche quando si arriva in tramvia, taxi o autobus.'
        ]
      },
      {
        title: 'Arrivare a piedi nel centro',
        body: [
          'I due percorsi più semplici da leggere sono quello da Santa Maria Novella e quello dal Duomo. Entrambi seguono assi pedonali molto naturali e permettono di usare come riferimento via Roma, via degli Strozzi e la facciata monumentale dell’Arcone.',
          'Se vuoi una spiegazione più precisa, le pagine dedicate qui sotto separano il tragitto dalla stazione e quello dal Duomo.'
        ]
      },
      {
        title: 'Mezzi pubblici e ultimo tratto',
        body: [
          'Per arrivare il più vicino possibile senza auto, la soluzione pratica è controllare prima la situazione aggiornata di autobus urbani, tramvia e deviazioni, poi completare il percorso a piedi nel centro storico.',
          'La piazza non va trattata come un capolinea veicolare: è meglio pensare a un punto di arrivo pedonale nel reticolo centrale di Firenze.'
        ],
        bullets: [
          'Autobus urbani: verificare linee e deviazioni su Autolinee Toscane.',
          'Tramvia: utile per avvicinarsi al centro e continuare a piedi.',
          'Taxi o drop-off: confermare sempre il punto di discesa consentito fuori dalle limitazioni del centro.'
        ]
      },
      {
        title: 'Auto, ZTL e accesso finale',
        body: [
          'Chi arriva in auto deve separare due decisioni: dove fermarsi legalmente e come completare l’ultimo tratto. Entrare direttamente verso la piazza senza controllare la ZTL è la scelta meno prudente.',
          'Per questo la guida tiene una pagina distinta su parcheggi e ZTL: lì trovi i principi da verificare prima di impostare il navigatore.'
        ],
        note:
          'Le distanze a piedi riportate nelle pagine correlate sono stime editoriali utili all’orientamento, non tempi di navigazione in tempo reale.'
      }
    ],
    childLinks: [
      {
        title: 'Da Santa Maria Novella',
        href: pathFor('it', 'come-arrivare/da-santa-maria-novella'),
        summary: 'Percorso a piedi dalla stazione, con uscita, assi pedonali e nota bagagli.'
      },
      {
        title: 'Dal Duomo',
        href: pathFor('it', 'come-arrivare/dal-duomo'),
        summary: 'Il collegamento più breve dal complesso del Duomo verso via Roma e la piazza.'
      },
      {
        title: 'Parcheggi e ZTL',
        href: pathFor('it', 'parcheggi-ztl'),
        summary: 'Cosa controllare prima di arrivare in auto nel centro di Firenze.'
      },
      {
        title: 'Da Piazza della Signoria',
        href: pathFor('it', 'come-arrivare/da-piazza-della-signoria'),
        summary: 'Rientro a piedi dal cuore civico verso la piazza passando da Orsanmichele.'
      },
      {
        title: 'Dall’aeroporto di Firenze',
        href: pathFor('it', 'come-arrivare/dall-aeroporto-di-firenze'),
        summary: 'L’arrivo più semplice dall’aeroporto cittadino prima dell’ultimo tratto verso il centro.'
      },
      {
        title: 'Dall’aeroporto di Pisa',
        href: pathFor('it', 'come-arrivare/dall-aeroporto-di-pisa'),
        summary: 'Il trasferimento più lungo da organizzare prima di raggiungere il centro di Firenze.'
      },
      {
        title: 'Accessibilità',
        href: pathFor('it', 'accessibilita'),
        summary: 'Superfici, pause e percorso più facile per ruote, passeggini o mobilità ridotta.'
      },
      {
        title: 'Giostra bambini',
        href: pathFor('it', 'giostra-bambini'),
        summary: 'Come usare la giostra come pausa famigliare dentro una visita al centro.'
      }
    ],
    relatedLinks: [
      {
        title: 'Dintorni a piedi',
        href: pathFor('it', 'dintorni'),
        summary: 'Dove continuare la visita una volta arrivati in piazza.'
      },
      {
        title: 'Itinerari consigliati',
        href: pathFor('it', 'itinerari'),
        summary: '30 minuti, mezza giornata e passeggiata serale dal centro della piazza.'
      }
    ],
    faq: [
      {
        q: 'Qual è l’indirizzo corretto per il navigatore?',
        a: 'Il riferimento più chiaro è “Piazza della Repubblica, 50123 Firenze FI, Italia”, con coordinate 43.7714263, 11.254019.'
      },
      {
        q: 'Si arriva direttamente in auto davanti alla piazza?',
        a: 'Non è l’impostazione più prudente: il centro storico è soggetto a limitazioni e di solito conviene separare parcheggio consentito e ultimo tratto a piedi.'
      },
      {
        q: 'Da dove parte il tragitto più semplice a piedi?',
        a: 'Per molti visitatori il percorso più leggibile parte da Santa Maria Novella; chi è già in centro può arrivare molto rapidamente dal Duomo seguendo via Roma.'
      }
    ],
    sources: [
      { label: 'Google Maps · punto mappa', href: mapsHref },
      { label: 'Autolinee Toscane', href: autolineeHref },
      { label: 'Tramvia di Firenze', href: tramviaHref },
      { label: 'FeelFlorence · scheda piazza', href: feelFlorencePlaceHref },
      { label: 'Aeroporto di Firenze', href: florenceAirportHref }
    ]
  },
  'come-arrivare/da-santa-maria-novella': {
    slug: 'come-arrivare/da-santa-maria-novella',
    title: 'Da Santa Maria Novella a Piazza della Repubblica: percorso a piedi',
    description:
      'Come andare da Firenze Santa Maria Novella a Piazza della Repubblica: tragitto a piedi, riferimenti lungo il percorso e consigli pratici con bagagli.',
    eyebrow: 'Dalla stazione',
    headline: 'Da Santa Maria Novella a Piazza della Repubblica',
    lead:
      'Per chi arriva in treno, questo è il percorso più naturale verso la piazza: uscita dalla stazione, asse del centro storico e ultimi metri nel tratto più frequentato dai pedoni.',
    updatedLabel: 'Percorso editoriale verificato il 2 novembre 2026',
    mapLabel: 'Apri il punto arrivo',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Come arrivare', href: pathFor('it', 'come-arrivare') },
      { label: 'Da Santa Maria Novella', href: pathFor('it', 'come-arrivare/da-santa-maria-novella') }
    ],
    facts: [
      { label: 'Distanza indicativa', value: 'circa 800 m' },
      { label: 'Tempo a piedi', value: '10-15 minuti' },
      { label: 'Ideale per', value: 'arrivi in treno e primi orientamenti in centro' }
    ],
    sections: [
      {
        title: 'Il tragitto più facile da leggere',
        body: [
          'Dal piazzale di Santa Maria Novella conviene impostare subito una camminata verso il Duomo e il cuore del centro. L’idea non è cercare strade secondarie, ma seguire l’asse più intuitivo per chi visita Firenze per la prima volta.',
          'Quando si entra nella maglia più centrale, via Roma aiuta a riconoscere l’avvicinamento alla piazza. L’Arcone e l’apertura improvvisa dello spazio sono i segnali visivi finali.'
        ],
        bullets: [
          'Uscire dalla stazione e prendere subito la direzione del centro storico.',
          'Usare il Duomo come riferimento intermedio se preferisci un punto noto.',
          'Riconoscere l’ultimo tratto su via Roma e l’apertura della piazza.'
        ]
      },
      {
        title: 'Con valigia, passeggino o pioggia',
        body: [
          'Il percorso resta semplice, ma il comfort cambia molto con bagagli voluminosi, pioggia o grandi flussi turistici. In questi casi è più importante scegliere un tragitto lineare che il percorso teoricamente più corto.',
          'Se il giorno dell’arrivo trovi lavori, deviazioni o pioggia intensa, può avere più senso usare un mezzo urbano per avvicinarsi e fare a piedi solo l’ultimo tratto.'
        ]
      },
      {
        title: 'Cosa fare appena arrivi in piazza',
        body: [
          'Una volta arrivato, puoi decidere subito se fermarti per una lettura storica della piazza oppure se usare il luogo come snodo per Duomo, Palazzo Strozzi o Piazza della Signoria.',
          'Se il tuo obiettivo è una visita rapida, conviene già tenere aperta la pagina sugli itinerari o quella dei dintorni.'
        ]
      }
    ],
    relatedLinks: [
      {
        title: 'Mappa generale e altri accessi',
        href: pathFor('it', 'come-arrivare'),
        summary: 'Panoramica completa di mappe, mezzi e arrivi dal centro.'
      },
      {
        title: 'Itinerari dalla piazza',
        href: pathFor('it', 'itinerari'),
        summary: 'Come trasformare l’arrivo dalla stazione in una passeggiata di 30 minuti o mezza giornata.'
      }
    ],
    faq: [
      {
        q: 'È un percorso adatto al primo arrivo a Firenze?',
        a: 'Sì: è uno dei tragitti più intuitivi perché segue il naturale asse turistico tra stazione, Duomo e centro.'
      },
      {
        q: 'Serve passare dal Duomo?',
        a: 'Non è obbligatorio, ma usarlo come riferimento intermedio aiuta molto chi non conosce ancora il centro storico.'
      }
    ],
    sources: [
      { label: 'Google Maps · arrivo in piazza', href: mapsHref },
      { label: 'Autolinee Toscane', href: autolineeHref },
      { label: 'FeelFlorence · centro storico', href: feelFlorencePlaceHref }
    ]
  },
  'come-arrivare/dal-duomo': {
    slug: 'come-arrivare/dal-duomo',
    title: 'Dal Duomo a Piazza della Repubblica: strada più semplice a piedi',
    description:
      'Indicazioni dal Duomo di Firenze a Piazza della Repubblica: via Roma, tempi a piedi e come usare la piazza come prosecuzione naturale della visita.',
    eyebrow: 'Dal centro monumentale',
    headline: 'Dal Duomo a Piazza della Repubblica',
    lead:
      'Dal complesso del Duomo la piazza si raggiunge in pochi minuti: è una prosecuzione naturale della visita e uno dei collegamenti pedonali più semplici del centro.',
    updatedLabel: 'Percorso editoriale verificato il 2 novembre 2026',
    mapLabel: 'Apri la mappa della piazza',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Come arrivare', href: pathFor('it', 'come-arrivare') },
      { label: 'Dal Duomo', href: pathFor('it', 'come-arrivare/dal-duomo') }
    ],
    facts: [
      { label: 'Distanza indicativa', value: 'circa 400 m' },
      { label: 'Tempo a piedi', value: '5-7 minuti' },
      { label: 'Riferimento chiave', value: 'via Roma verso sud-ovest' }
    ],
    sections: [
      {
        title: 'Il collegamento più diretto',
        body: [
          'Se sei già in Piazza del Duomo, il tragitto più leggibile è seguire via Roma verso sud-ovest. La direzione è naturale, quasi senza bisogno di cambiare logica di visita.',
          'Per molti visitatori Piazza della Repubblica funziona come pausa successiva dopo il Duomo: più aperta, più adatta a orientarsi e più vicina ai caffè storici.'
        ]
      },
      {
        title: 'Quando usare questo percorso',
        body: [
          'È il collegamento ideale per chi vuole allungare la visita del Duomo senza entrare subito in un altro museo. In pochi minuti si passa da un nodo monumentale molto denso a uno spazio che invita a sedersi, leggere la storia o scegliere la tappa successiva.',
          'Funziona bene anche come passaggio verso Palazzo Strozzi o verso Piazza della Signoria.'
        ]
      },
      {
        title: 'Come proseguire dalla piazza',
        body: [
          'Arrivato in Piazza della Repubblica puoi decidere tre direzioni molto diverse: approfondire la storia urbana, fermarti nei caffè storici oppure continuare a piedi verso i dintorni principali.',
          'Se hai poco tempo, conviene aprire il percorso da 30 minuti. Se vuoi una mezza giornata, la piazza è un ottimo punto di snodo.'
        ]
      }
    ],
    relatedLinks: [
      {
        title: 'Dintorni della piazza',
        href: pathFor('it', 'dintorni'),
        summary: 'Le principali tappe raggiungibili a piedi dopo il Duomo.'
      },
      {
        title: 'Itinerari consigliati',
        href: pathFor('it', 'itinerari'),
        summary: 'Percorsi rapidi o di mezza giornata a partire da questo collegamento.'
      }
    ],
    faq: [
      {
        q: 'È più semplice arrivare dal Duomo o dalla stazione?',
        a: 'Dal Duomo il percorso è più breve; dalla stazione è più utile come primo orientamento in città.'
      },
      {
        q: 'Serve una mappa per questo tratto?',
        a: 'Di solito basta usare via Roma come riferimento, ma tenere aperto il punto mappa corretto resta utile nelle giornate molto affollate.'
      }
    ],
    sources: [
      { label: 'Google Maps · punto piazza', href: mapsHref },
      { label: 'FeelFlorence · scheda piazza', href: feelFlorencePlaceHref }
    ]
  },
  'parcheggi-ztl': {
    slug: 'parcheggi-ztl',
    title: 'Parcheggi e ZTL per Piazza della Repubblica Firenze',
    description:
      'Come gestire ZTL, parcheggio e ultimo tratto a piedi per visitare Piazza della Repubblica a Firenze senza impostare male il navigatore.',
    eyebrow: 'Accesso in auto',
    headline: 'Parcheggi e ZTL',
    lead:
      'Per arrivare bene a Piazza della Repubblica in auto non bisogna puntare la piazza come destinazione finale veicolare, ma separare il problema del parcheggio da quello dell’ultimo tratto a piedi.',
    updatedLabel: 'Linee guida editoriali aggiornate il 2 novembre 2026',
    mapLabel: 'Apri il punto della piazza',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Parcheggi e ZTL', href: pathFor('it', 'parcheggi-ztl') }
    ],
    facts: [
      { label: 'Tema chiave', value: 'non entrare senza verificare la ZTL' },
      { label: 'Strategia', value: 'parcheggio consentito + ultimo tratto a piedi' },
      { label: 'Fonte da controllare', value: 'FeelFlorence / Comune di Firenze' }
    ],
    sections: [
      {
        title: 'Perché la piazza non è un buon punto auto',
        body: [
          'Piazza della Repubblica si trova nel tessuto più delicato del centro storico. Per questo, usare il punto mappa come se fosse un parcheggio o un ingresso veicolare può portare a una scelta sbagliata.',
          'La decisione corretta è verificare prima regole, varchi e accessi, poi scegliere un parcheggio o un punto di discesa compatibile con la situazione del giorno.'
        ]
      },
      {
        title: 'Come ragionare sul parcheggio',
        body: [
          'In pratica conviene cercare soluzioni ai margini del centro storico o nodi di interscambio che permettano di finire il percorso con mezzi pubblici o a piedi.',
          'Questa guida non garantisce un singolo parcheggio come “migliore”, perché disponibilità, lavori, eventi e traffico cambiano più rapidamente dei contenuti editoriali.'
        ],
        bullets: [
          'Controlla prima le restrizioni ZTL del giorno.',
          'Valuta se ti conviene fermarti fuori dal nucleo storico.',
          'Conferma sempre il tragitto pedonale finale verso la piazza.'
        ]
      },
      {
        title: 'Quando evitare del tutto l’auto in centro',
        body: [
          'Se arrivi in una giornata con traffico intenso, pioggia, eventi o poco tempo, spesso conviene fermarti prima e passare a treno, tramvia o autobus urbano.',
          'Per una visita breve del centro, l’auto raramente è la soluzione più efficiente fino a Piazza della Repubblica.'
        ]
      }
    ],
    relatedLinks: [
      {
        title: 'Come arrivare',
        href: pathFor('it', 'come-arrivare'),
        summary: 'Panoramica completa su mappa, stazione, Duomo e trasporti pubblici.'
      },
      {
        title: 'Itinerari a piedi',
        href: pathFor('it', 'itinerari'),
        summary: 'Una volta lasciata l’auto, come organizzare la visita nel centro storico.'
      }
    ],
    faq: [
      {
        q: 'Conviene impostare direttamente Piazza della Repubblica sul navigatore?',
        a: 'Solo come punto finale pedonale. Prima di guidare nel centro devi verificare ZTL, parcheggio consentito e ultimo tratto.'
      },
      {
        q: 'La guida consiglia un parcheggio specifico?',
        a: 'No: disponibilità e accessi cambiano. La scelta migliore dipende dal giorno, dall’orario e dal lato della città da cui arrivi.'
      }
    ],
    sources: [
      { label: 'FeelFlorence · ZTL e auto a Firenze', href: ztlHref },
      { label: 'Comune di Firenze', href: comuneHref },
      { label: 'Google Maps · punto piazza', href: mapsHref }
    ]
  },
  storia: {
    slug: 'storia',
    title: 'Storia di Piazza della Repubblica a Firenze: foro romano, mercato e Risanamento',
    description:
      'La storia di Piazza della Repubblica a Firenze: dal foro romano al Mercato Vecchio, fino alle trasformazioni ottocentesche del Risanamento.',
    eyebrow: 'Storia urbana',
    headline: 'La storia di Piazza della Repubblica',
    lead:
      'Il valore della piazza non sta solo nella posizione centrale: qui si sovrappongono il foro romano di Florentia, il Mercato Vecchio, il ghetto ebraico e la grande trasformazione ottocentesca del centro.',
    updatedLabel: 'Sintesi storica aggiornata il 2 novembre 2026',
    mapLabel: 'Vedi la piazza attuale',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Storia', href: pathFor('it', 'storia') }
    ],
    facts: [
      { label: 'Strato romano', value: 'foro e assi della Florentia antica' },
      { label: 'Strato medievale', value: 'Mercato Vecchio e quartieri storici' },
      { label: 'Strato ottocentesco', value: 'Risanamento e nuova piazza monumentale' }
    ],
    sections: [
      {
        title: 'Dal foro romano al cuore civico',
        body: [
          'L’area di Piazza della Repubblica corrisponde al centro della Florentia romana. Per questo è uno dei luoghi migliori dove spiegare a un visitatore come l’impianto antico continui a influenzare il centro storico di Firenze.',
          'Anche quando il paesaggio urbano è cambiato, la funzione centrale del luogo è rimasta riconoscibile.'
        ]
      },
      {
        title: 'Mercato Vecchio e quartieri cancellati',
        body: [
          'Per secoli questa zona è stata occupata dal Mercato Vecchio e da tessuti abitativi fittissimi, con una vita urbana molto diversa dall’attuale piazza aperta.',
          'Quando si racconta la piazza, è importante ricordare che l’immagine elegante di oggi nasce anche da demolizioni e sostituzioni, non solo da una semplice “riqualificazione”.'
        ]
      },
      {
        title: 'Il Risanamento ottocentesco',
        body: [
          'Nel XIX secolo Firenze capitale e il clima del Risanamento portarono a demolizioni, nuove facciate, portici e all’assetto scenografico che ancora oggi definisce Piazza della Repubblica.',
          'L’Arcone e la Colonna dell’Abbondanza aiutano a leggere il passaggio tra memoria del centro antico e nuova rappresentazione urbana.'
        ]
      },
      {
        title: 'Perché i caffè storici contano nella storia della piazza',
        body: [
          'I caffè storici non sono solo una comodità per il visitatore: fanno parte della storia culturale della piazza, tra letteratura, sociabilità e modernità urbana.',
          'Per questo vale la pena leggerli come parte del racconto storico, non come semplici attività commerciali.'
        ]
      }
    ],
    childLinks: [
      {
        title: 'Foro romano',
        href: pathFor('it', 'storia/foro-romano'),
        summary: 'Gli assi della Florentia antica e perché la piazza coincide con il centro romano.'
      },
      {
        title: 'Mercato Vecchio',
        href: pathFor('it', 'storia/mercato-vecchio'),
        summary: 'La piazza prima della piazza: mercato, botteghe e tessuto medievale.'
      },
      {
        title: 'Ghetto ebraico',
        href: pathFor('it', 'storia/ghetto-ebraico'),
        summary: 'Una pagina prudente sul quartiere scomparso e sulle conseguenze urbane della sua demolizione.'
      },
      {
        title: 'Risanamento ottocentesco',
        href: pathFor('it', 'storia/risanamento-ottocento'),
        summary: 'Demolizioni, capitale, nuove facciate e nascita della piazza moderna.'
      },
      {
        title: 'Arcone',
        href: pathFor('it', 'storia/arcone-vincenzo-micheli'),
        summary: 'Come leggere l’Arcone, il suo autore e il messaggio urbano che mette in scena.'
      },
      {
        title: 'Colonna dell’Abbondanza',
        href: pathFor('it', 'storia/colonna-abbondanza'),
        summary: 'Il segno materiale della continuità del centro civico e commerciale.'
      },
      {
        title: 'Caffè letterari',
        href: pathFor('it', 'storia/caffe-letterari-futurismo'),
        summary: 'La piazza come luogo di scrittori, artisti e modernità fiorentina.'
      }
    ],
    faq: [
      {
        q: 'Perché Piazza della Repubblica è così diversa da altre piazze medievali di Firenze?',
        a: 'Perché l’assetto attuale è in gran parte frutto delle trasformazioni ottocentesche del Risanamento, che hanno sostituito un tessuto più fitto e antico.'
      },
      {
        q: 'La piazza coincide davvero con il centro romano?',
        a: 'Sì, il luogo è legato al foro della Florentia romana ed è uno dei punti chiave per spiegare la continuità urbana del centro di Firenze.'
      }
    ],
    sources: [
      { label: 'FeelFlorence · scheda piazza', href: feelFlorencePlaceHref },
      { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref },
      { label: 'Comune di Firenze', href: comuneHref }
    ]
  },
  'caffe-storici': {
    slug: 'caffe-storici',
    title: 'Caffè storici di Piazza della Repubblica: confronto per la visita',
    description:
      'Guida ai caffè storici di Piazza della Repubblica a Firenze: Gilli, Paszkowski e Giubbe Rosse nel contesto culturale e pratico della visita.',
    eyebrow: 'Cultura dei caffè',
    headline: 'I caffè storici di Piazza della Repubblica',
    lead:
      'Gilli, Paszkowski e Giubbe Rosse sono parte integrante dell’identità della piazza. Questa pagina li confronta in modo neutrale, senza sponsorizzazioni, per aiutarti a capire quale contesto storico e quale momento della giornata si adattano meglio alla tua visita.',
    updatedLabel: 'Confronto editoriale aggiornato il 2 novembre 2026',
    mapLabel: 'Apri la piazza sulla mappa',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Caffè storici', href: pathFor('it', 'caffe-storici') }
    ],
    facts: [
      { label: 'Distanza dal centro piazza', value: 'circa 1 minuto a piedi' },
      { label: 'Luoghi chiave', value: 'Gilli, Paszkowski, Giubbe Rosse' },
      { label: 'Uso migliore', value: 'pausa culturale, colazione, pomeriggio o sera' }
    ],
    sections: [
      {
        title: 'Tre nomi da leggere con criteri diversi',
        body: [
          'Caffè Gilli è il riferimento più immediato per chi cerca una continuità tra piazza, pasticceria e rituale del caffè storico. Paszkowski tende a interessare di più chi pensa alla piazza come luogo di soggiorno più lungo, incontro o atmosfera serale. Giubbe Rosse parla soprattutto a chi arriva per curiosità letteraria e storia culturale.',
          'Non esiste una risposta universale su quale sia “il migliore”: dipende da quando passi in piazza e da cosa cerchi nella sosta.'
        ],
        bullets: [
          'Gilli: forte richiamo storico e pasticceria.',
          'Paszkowski: atmosfera da sosta più distesa e piazza vissuta.',
          'Giubbe Rosse: memoria letteraria e identità culturale.'
        ]
      },
      {
        title: 'Come scegliere il momento giusto',
        body: [
          'La mattina il confronto ha più a che fare con colazione, rapidità della sosta e voglia di osservare la piazza con meno rumore. Nel pomeriggio conta di più il desiderio di fermarsi. La sera incide l’atmosfera della piazza illuminata.',
          'Per una visita molto breve, conviene decidere prima se vuoi davvero sederti oppure limitarti a leggere la piazza dall’esterno e proseguire verso i dintorni.'
        ]
      },
      {
        title: 'Cosa verificare prima di scegliere',
        body: [
          'Orari, disponibilità tavoli, menu, prenotazioni e servizio possono cambiare: per una scelta concreta conviene controllare sempre i canali diretti del locale prima di partire.',
          'Le valutazioni sui tempi a piedi e sull’uso migliore sono giudizi editoriali di orientamento, non comunicazioni ufficiali delle attività.'
        ],
        note:
          'Le attività citate sono incluse per posizione, rilevanza culturale e utilità al visitatore. La guida non vende tavoli e non riceve sponsorizzazioni dichiarate per queste citazioni.'
      }
    ],
    relatedLinks: [
      {
        title: 'Ristoranti vicino alla piazza',
        href: pathFor('it', 'ristoranti-vicino'),
        summary: 'Altri posti nominati in zona, letti per fascia d’uso e momento della giornata.'
      },
      {
        title: 'Gilli',
        href: pathFor('it', 'caffe-storici/gilli'),
        summary: 'La scheda dedicata al caffè storico più immediato per colazione e pasticceria.'
      },
      {
        title: 'Paszkowski',
        href: pathFor('it', 'caffe-storici/paszkowski'),
        summary: 'Quando scegliere una pausa più distesa e più serale in piazza.'
      },
      {
        title: 'Giubbe Rosse',
        href: pathFor('it', 'caffe-storici/giubbe-rosse'),
        summary: 'La lettura più letteraria e culturale tra i caffè storici della piazza.'
      },
      {
        title: 'Colazione in piazza',
        href: pathFor('it', 'colazione-in-piazza'),
        summary: 'Per capire se fermarti la mattina o proseguire subito verso i dintorni.'
      },
      {
        title: 'Aperitivo in piazza',
        href: pathFor('it', 'aperitivo-in-piazza'),
        summary: 'La versione del tardo pomeriggio, più adatta a chi vuole rallentare il ritmo.'
      },
      {
        title: 'Street food vicino',
        href: pathFor('it', 'street-food-vicino'),
        summary: 'Una pausa più rapida e meno formale senza perdere la logica della passeggiata.'
      },
      {
        title: 'Storia della piazza',
        href: pathFor('it', 'storia'),
        summary: 'Per capire perché i caffè storici sono parte del racconto urbano e non solo una pausa.'
      }
    ],
    faq: [
      {
        q: 'Questa guida raccomanda un caffè specifico?',
        a: 'No: confronta i luoghi in modo indipendente e neutrale. La scelta cambia in base a colazione, pausa pomeridiana, interesse storico e tempo disponibile.'
      },
      {
        q: 'I caffè storici sono utili anche senza sedersi?',
        a: 'Sì: anche osservati dall’esterno aiutano a leggere l’identità culturale della piazza e il suo legame con la Firenze moderna.'
      }
    ],
    sources: [
      { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref },
      { label: 'Google Maps · piazza', href: mapsHref },
      { label: 'FeelFlorence · scheda piazza', href: feelFlorencePlaceHref }
    ]
  },
  'ristoranti-vicino': {
    slug: 'ristoranti-vicino',
    title: 'Ristoranti vicino a Piazza della Repubblica Firenze: dove fermarsi',
    description:
      'Guida indipendente ai ristoranti e caffè vicini a Piazza della Repubblica: opzioni per colazione, pausa pomeridiana, aperitivo e cena.',
    eyebrow: 'Mangiare e bere',
    headline: 'Ristoranti vicino a Piazza della Repubblica',
    lead:
      'Questa pagina serve a prendere decisioni pratiche: quali nomi trovi direttamente sulla piazza o a pochi passi, per quale momento della giornata sono più adatti e cosa conviene verificare prima di prenotare o fermarsi.',
    updatedLabel: 'Selezione editoriale aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza sulla mappa',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Ristoranti vicino', href: pathFor('it', 'ristoranti-vicino') }
    ],
    facts: [
      { label: 'Distanza tipica', value: '1-5 minuti a piedi dal centro piazza' },
      { label: 'Momenti principali', value: 'colazione, pranzo, aperitivo, cena' },
      { label: 'Metodo guida', value: 'citazioni neutrali senza sponsorizzazioni' }
    ],
    sections: [
      {
        title: 'Cinque nomi da conoscere subito',
        body: [
          'Sulla piazza o appena ai margini si incontrano soprattutto Caffè Gilli, Caffè Concerto Paszkowski, Caffè Giubbe Rosse, Irene Firenze e Fiorino D’Oro. I primi tre aiutano anche a leggere la storia culturale del luogo; Irene parla di una sosta più ricercata; Fiorino D’Oro è utile a chi vuole restare molto vicino alla piazza con una logica più semplice e immediata.',
          'La distanza “1 minuto” va letta come stima editoriale dal centro della piazza: ingressi reali, tavoli esterni e flussi pedonali possono cambiare il tragitto effettivo.'
        ],
        bullets: [
          'Colazione o dolce storico: Gilli.',
          'Pausa lunga, incontro o atmosfera musicale/storica: Paszkowski.',
          'Curiosità letteraria e caffè storico: Giubbe Rosse.',
          'Occasione più curata: Irene Firenze.',
          'Pasto semplice restando vicinissimo alla piazza: Fiorino D’Oro.'
        ]
      },
      {
        title: 'Come scegliere in base al momento della giornata',
        body: [
          'La scelta più utile non è solo tra nomi, ma tra esigenze: colazione rapida, sosta culturale, pranzo tra visite, aperitivo o cena senza allontanarsi dal centro storico.',
          'Se la piazza è solo uno snodo prima del Duomo o di Piazza della Signoria, conviene privilegiare tempi certi e posizione. Se invece la piazza è parte dell’esperienza, la componente storica del locale pesa di più.'
        ]
      },
      {
        title: 'Cosa verificare prima di prenotare',
        body: [
          'Menu, prezzi, orari, eventuale prenotazione, servizio al tavolo e disponibilità reale vanno controllati sui canali diretti delle attività prima della visita.',
          'Le categorie “adatto a colazione”, “meglio per aperitivo” o “più interessante per la storia” sono giudizi editoriali di orientamento, costruiti per aiutare il visitatore a decidere e non per sostituire le informazioni del locale.'
        ]
      }
    ],
    relatedLinks: [
      {
        title: 'Caffè storici',
        href: pathFor('it', 'caffe-storici'),
        summary: 'Confronto dedicato ai tre nomi storici più rappresentativi della piazza.'
      },
      {
        title: 'Itinerari',
        href: pathFor('it', 'itinerari'),
        summary: 'Come inserire una pausa caffè o un pasto breve dentro una visita del centro.'
      }
    ],
    faq: [
      {
        q: 'La guida collabora con i locali citati?',
        a: 'No: i nomi sono inclusi per orientare il visitatore in modo indipendente, sulla base di posizione, rilevanza culturale e utilità pratica.'
      },
      {
        q: 'Le distanze sono tempi di navigazione in tempo reale?',
        a: 'No: sono stime editoriali a piedi dal centro della piazza e possono cambiare per ingresso scelto, folla o deviazioni.'
      }
    ],
    sources: [
      { label: 'Google Maps · piazza', href: mapsHref },
      { label: 'Visit Tuscany · contesto della piazza', href: visitTuscanyPlaceHref },
      { label: 'FeelFlorence · scheda piazza', href: feelFlorencePlaceHref }
    ]
  },
  dintorni: {
    slug: 'dintorni',
    title: 'Dintorni di Piazza della Repubblica Firenze: cosa vedere a piedi',
    description:
      'Guida ai dintorni di Piazza della Repubblica: Duomo, Piazza della Signoria, Palazzo Strozzi, Porcellino e Ponte Vecchio con tempi indicativi a piedi.',
    eyebrow: 'Proseguire la visita',
    headline: 'I dintorni di Piazza della Repubblica',
    lead:
      'Piazza della Repubblica è soprattutto un punto di partenza. In pochi minuti a piedi collega grandi monumenti, musei, shopping storico e scorci urbani che danno senso a una visita nel centro di Firenze.',
    updatedLabel: 'Panoramica a piedi aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza sulla mappa',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Dintorni', href: pathFor('it', 'dintorni') }
    ],
    facts: [
      { label: 'Raggio utile', value: '2-10 minuti a piedi' },
      { label: 'Luoghi chiave', value: 'Duomo, Signoria, Strozzi, Porcellino, Ponte Vecchio' },
      { label: 'Uso migliore', value: 'scegliere la tappa successiva senza perdere orientamento' }
    ],
    sections: [
      {
        title: 'Il quadrante più immediato',
        body: [
          'Dal centro della piazza il primo anello di visita comprende Piazza del Duomo, Piazza della Signoria, Orsanmichele, Palazzo Strozzi e il Mercato del Porcellino. Sono luoghi abbastanza vicini da poter essere combinati senza trasformare la giornata in una corsa.',
          'La piazza funziona bene come snodo perché permette di riposizionarsi rapidamente prima di scegliere la direzione successiva.'
        ]
      },
      {
        title: 'Quale direzione scegliere',
        body: [
          'Se vuoi architettura monumentale, il Duomo resta la scelta più diretta. Se ti interessa la storia civica e la scultura pubblica, la direzione naturale è Piazza della Signoria. Per mostre temporanee e palazzo rinascimentale, Palazzo Strozzi ha un ruolo specifico. Per un proseguimento più iconico verso l’Arno, la linea continua fino a Ponte Vecchio.',
          'Mercato del Porcellino e vie dello shopping storico sono utili soprattutto quando vuoi aggiungere una tappa breve tra una visita e l’altra.'
        ]
      },
      {
        title: 'Quando servono verifiche aggiuntive',
        body: [
          'Palazzo Strozzi richiede sempre un controllo sul programma espositivo e sugli orari del giorno. Orsanmichele e altri luoghi con accesso regolato meritano un controllo dedicato prima di impostare una visita puntuale.',
          'I tempi a piedi qui descritti sono stime orientative per la scelta del percorso, non sostituiscono gli orari ufficiali né la disponibilità di ingresso.'
        ]
      }
    ],
    relatedLinks: [
      {
        title: 'Orsanmichele',
        href: pathFor('it', 'dintorni/orsanmichele'),
        summary: 'Il vicino più sottovalutato per capire corporazioni, scultura e città medievale.'
      },
      {
        title: 'Duomo',
        href: pathFor('it', 'dintorni/duomo'),
        summary: 'Come collegare la piazza al complesso monumentale più visitato di Firenze.'
      },
      {
        title: 'Piazza della Signoria',
        href: pathFor('it', 'dintorni/piazza-della-signoria'),
        summary: 'Il naturale proseguimento civico tra Palazzo Vecchio e Loggia dei Lanzi.'
      },
      {
        title: 'Palazzo Strozzi',
        href: pathFor('it', 'dintorni/palazzo-strozzi'),
        summary: 'Mostre, palazzo rinascimentale e pioggia: quando questa tappa ha più senso.'
      },
      {
        title: 'Mercato del Porcellino',
        href: pathFor('it', 'dintorni/mercato-del-porcellino'),
        summary: 'La connessione più chiara tra la piazza attuale e la memoria del vecchio mercato.'
      },
      {
        title: 'Ponte Vecchio',
        href: pathFor('it', 'dintorni/ponte-vecchio'),
        summary: 'La prosecuzione verso l’Arno, le botteghe e una chiusura di passeggiata molto riconoscibile.'
      },
      {
        title: 'Vie dello shopping storico',
        href: pathFor('it', 'dintorni/vie-shopping-storiche'),
        summary: 'Via dei Calzaiuoli e Via Tornabuoni come deviazione più leggera, commerciale e urbana.'
      },
      {
        title: 'Itinerari',
        href: pathFor('it', 'itinerari'),
        summary: 'Tre modi semplici per combinare piazza e dintorni in una visita coerente.'
      },
      {
        title: 'Come arrivare',
        href: pathFor('it', 'come-arrivare'),
        summary: 'Prima scegli come entrare in centro, poi usa questa pagina per continuare a piedi.'
      }
    ],
    faq: [
      {
        q: 'Qual è il monumento più vicino dopo la piazza?',
        a: 'Dipende dalla direzione scelta, ma Duomo, Signoria e Palazzo Strozzi rientrano tutti in un raggio pedonale molto breve.'
      },
      {
        q: 'Si può arrivare a Ponte Vecchio partendo da qui?',
        a: 'Sì: è una prosecuzione naturale della passeggiata nel centro storico, utile soprattutto se vuoi chiudere la visita con la direttrice verso l’Arno.'
      }
    ],
    sources: [
      { label: 'FeelFlorence · scheda piazza', href: feelFlorencePlaceHref },
      { label: 'Palazzo Strozzi', href: palazzoStrozziHref },
      { label: 'Google Maps · piazza', href: mapsHref }
    ]
  },
  itinerari: {
    slug: 'itinerari',
    title: 'Itinerari da Piazza della Repubblica Firenze: 30 minuti, mezza giornata e sera',
    description:
      'Itinerari a piedi da Piazza della Repubblica a Firenze: visita rapida, mezza giornata culturale e passeggiata serale con soste consigliate.',
    eyebrow: 'Percorsi pronti',
    headline: 'Itinerari da Piazza della Repubblica',
    lead:
      'Quando la piazza diventa il tuo punto di partenza, la domanda vera non è solo “cosa vedere”, ma quanto tempo hai e che tipo di esperienza vuoi costruire nel centro storico.',
    updatedLabel: 'Itinerari aggiornati il 2 novembre 2026',
    mapLabel: 'Apri la piazza sulla mappa',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Itinerari', href: pathFor('it', 'itinerari') }
    ],
    facts: [
      { label: 'Durate', value: '30 minuti, mezza giornata, sera' },
      { label: 'Punto di avvio', value: 'centro di Piazza della Repubblica' },
      { label: 'Ideale per', value: 'visitatori con tempo limitato o prima volta a Firenze' }
    ],
    sections: [
      {
        title: 'Itinerario da 30 minuti',
        body: [
          'Questo percorso serve a leggere il luogo senza correre: Arcone, Colonna dell’Abbondanza, breve osservazione dei caffè storici e orientamento verso le strade del centro.',
          'È la scelta giusta quando hai appena lasciato la stazione, aspetti una prenotazione oppure vuoi una pausa breve tra Duomo e Signoria.'
        ],
        bullets: [
          '0-10 minuti: centro piazza, Arcone e lettura dell’assetto urbano.',
          '10-20 minuti: lato dei caffè storici e atmosfera della piazza.',
          '20-30 minuti: scelta del proseguimento verso Duomo, Signoria o Palazzo Strozzi.'
        ]
      },
      {
        title: 'Mezza giornata culturale',
        body: [
          'La mezza giornata funziona bene se usi la piazza come snodo: arrivo, lettura storica, caffè o pausa, poi prosecuzione verso uno o due luoghi vicini davvero coerenti.',
          'Un esempio semplice: piazza, Duomo, ritorno verso il quadrante di Signoria oppure Palazzo Strozzi, con una sosta nel mezzo.'
        ]
      },
      {
        title: 'Passeggiata serale o fotografica',
        body: [
          'La sera la piazza cambia carattere: luci, facciate e flusso delle persone rendono più interessante un percorso lento, magari con breve sosta e poi camminata verso via degli Strozzi o Ponte Vecchio.',
          'Per la fotografia conviene privilegiare dettagli architettonici e sequenze di passaggio, più che una sola immagine frontale.'
        ],
        note:
          'Gli itinerari sono costruiti come schemi pratici di visita. Orari di musei, mostre, locali e trasporti vanno sempre verificati nei canali ufficiali prima della partenza.'
      }
    ],
    childLinks: [
      {
        title: '30 minuti',
        href: pathFor('it', 'itinerari/30-minuti'),
        summary: 'Per chi ha pochissimo tempo ma vuole comunque leggere bene la piazza.'
      },
      {
        title: 'Mezza giornata',
        href: pathFor('it', 'itinerari/mezza-giornata'),
        summary: 'Il formato più equilibrato per collegare piazza, una sosta e due tappe forti.'
      },
      {
        title: 'Un giorno',
        href: pathFor('it', 'itinerari/un-giorno'),
        summary: 'Come usare Piazza della Repubblica come snodo dentro una giornata intera nel centro.'
      },
      {
        title: 'Con bambini',
        href: pathFor('it', 'itinerari/con-bambini'),
        summary: 'Passeggiata più morbida, soste facili e aspettative realistiche per una visita in famiglia.'
      },
      {
        title: 'Pioggia',
        href: pathFor('it', 'itinerari/pioggia'),
        summary: 'Come salvare la visita quando il meteo rovina una passeggiata tutta all’aperto.'
      },
      {
        title: 'Fotografia e sera',
        href: pathFor('it', 'itinerari/fotografia-e-sera'),
        summary: 'La versione più lenta e visiva della visita, con chiusura verso Signoria o Ponte Vecchio.'
      }
    ],
    relatedLinks: [
      {
        title: 'Come arrivare',
        href: pathFor('it', 'come-arrivare'),
        summary: 'Scegli prima il modo migliore per entrare in centro e iniziare l’itinerario.'
      },
      {
        title: 'Dintorni',
        href: pathFor('it', 'dintorni'),
        summary: 'Tutte le tappe che puoi combinare dentro questi percorsi.'
      },
      {
        title: 'Caffè storici',
        href: pathFor('it', 'caffe-storici'),
        summary: 'Per trasformare la pausa in parte del racconto della visita.'
      }
    ],
    faq: [
      {
        q: 'La piazza basta per una visita rapida?',
        a: 'Sì: in 30 minuti puoi leggere gli elementi principali e decidere se fermarti o proseguire verso altri luoghi vicini.'
      },
      {
        q: 'Quale itinerario conviene a chi arriva per la prima volta?',
        a: 'In genere la mezza giornata è il formato più equilibrato: permette di capire la piazza e collegarla ad almeno due altre tappe del centro.'
      }
    ],
    sources: [
      { label: 'Google Maps · piazza', href: mapsHref },
      { label: 'FeelFlorence · scheda piazza', href: feelFlorencePlaceHref },
      { label: 'Palazzo Strozzi', href: palazzoStrozziHref }
    ]
  },
  'itinerari/30-minuti': {
    slug: 'itinerari/30-minuti',
    title: 'Itinerario di 30 minuti da Piazza della Repubblica Firenze',
    description:
      'Un itinerario breve di 30 minuti da Piazza della Repubblica: Arcone, Colonna dell’Abbondanza, caffè storici e scelta della direzione successiva.',
    eyebrow: 'Tempo limitato',
    headline: '30 minuti da usare bene',
    lead:
      'Se hai solo mezz’ora, Piazza della Repubblica funziona meglio come luogo da leggere con calma e da usare per scegliere la prossima direzione, invece di tentare troppe tappe nello stesso tempo.',
    updatedLabel: 'Itinerario aggiornato il 2 novembre 2026',
    mapLabel: 'Apri la piazza',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Itinerari', href: pathFor('it', 'itinerari') },
      { label: '30 minuti', href: pathFor('it', 'itinerari/30-minuti') }
    ],
    facts: [
      { label: 'Durata', value: 'circa 30 minuti' },
      { label: 'Ideale per', value: 'attesa breve, prima visita, cambio di direzione' },
      { label: 'Focus', value: 'capire la piazza senza correre' }
    ],
    sections: [
      {
        title: 'Primi 10 minuti: leggere il centro della piazza',
        body: [
          'La cosa migliore da fare all’inizio è non muoversi troppo. Parti dal centro dello spazio, guarda come si aprono le direttrici e usa Arcone e Colonna dell’Abbondanza per capire il doppio registro della piazza: continuità urbana e scenografia moderna.',
          'Questa lettura vale più di una corsa verso troppi punti secondari.'
        ]
      },
      {
        title: 'Secondi 10 minuti: lato dei caffè storici',
        body: [
          'Nel secondo tratto ha senso spostarsi verso il lato dei caffè storici, anche senza obbligarsi a una sosta lunga. È il modo più semplice per collegare la piazza alla sua dimensione culturale e non solo monumentale.',
          'Se vuoi fermarti, scegli una pausa breve; se no, usa il passaggio come lettura dell’atmosfera.'
        ]
      },
      {
        title: 'Ultimi 10 minuti: decidere il dopo',
        body: [
          'Gli ultimi minuti servono a scegliere bene la prossima mossa. Duomo, Signoria e Palazzo Strozzi sono tutte opzioni possibili, ma in una visita così breve conviene sceglierne una soltanto come prosecuzione.',
          'La piazza qui lavora soprattutto come snodo intelligente, non come tappa da consumare in fretta.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Storia della piazza', href: pathFor('it', 'storia'), summary: 'Se vuoi dare più peso alla lettura storica del luogo.' },
      { title: 'Dintorni', href: pathFor('it', 'dintorni'), summary: 'Per scegliere una sola direzione efficace dopo la sosta breve.' }
    ],
    faq: [
      { q: 'In 30 minuti conviene uscire subito dalla piazza?', a: 'Non sempre. Spesso il modo migliore di usare il tempo è leggere bene la piazza e poi scegliere con precisione una sola direzione successiva.' },
      { q: 'Vale la pena sedersi in un caffè con così poco tempo?', a: 'Solo se vuoi davvero una pausa breve. Altrimenti può bastare osservare il lato dei caffè come parte dell’identità della piazza.' }
    ],
    sources: [
      { label: 'Google Maps · piazza', href: mapsHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref }
    ]
  },
  'itinerari/mezza-giornata': {
    slug: 'itinerari/mezza-giornata',
    title: 'Mezza giornata da Piazza della Repubblica: itinerario a piedi nel centro',
    description:
      'Un itinerario di mezza giornata da Piazza della Repubblica: lettura della piazza, pausa, Duomo o Signoria e una seconda tappa coerente.',
    eyebrow: 'Formato consigliato',
    headline: 'La mezza giornata più equilibrata',
    lead:
      'Per molti visitatori la mezza giornata è il formato migliore: c’è abbastanza tempo per capire Piazza della Repubblica, fare una sosta sensata e aggiungere due tappe che stiano davvero bene insieme.',
    updatedLabel: 'Itinerario aggiornato il 2 novembre 2026',
    mapLabel: 'Apri la piazza',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Itinerari', href: pathFor('it', 'itinerari') },
      { label: 'Mezza giornata', href: pathFor('it', 'itinerari/mezza-giornata') }
    ],
    facts: [
      { label: 'Durata', value: 'circa 3-4 ore' },
      { label: 'Ideale per', value: 'prima visita nel centro di Firenze' },
      { label: 'Struttura', value: 'piazza + pausa + 2 tappe coerenti' }
    ],
    sections: [
      {
        title: 'Partenza: la piazza come punto di orientamento',
        body: [
          'Comincia con una lettura calma della piazza e non con una corsa verso il monumento più famoso. In questo modo la visita acquista struttura fin dall’inizio e Piazza della Repubblica smette di essere solo passaggio.',
          'Dieci o quindici minuti ben usati qui rendono più leggibile tutto il resto del centro.'
        ]
      },
      {
        title: 'Prima coppia possibile: Duomo e ritorno verso Signoria',
        body: [
          'La combinazione più classica è Duomo come grande polo monumentale e poi un ritorno verso il quadrante civico di Signoria. In mezzo, una sosta in piazza o nei dintorni tiene insieme il percorso.',
          'Funziona bene se vuoi una Firenze molto riconoscibile già alla prima visita.'
        ]
      },
      {
        title: 'Seconda coppia possibile: Palazzo Strozzi o Orsanmichele',
        body: [
          'Se vuoi una mezza giornata meno ovvia, puoi costruire il percorso su una coppia diversa: Orsanmichele per la densità storico-artistica, oppure Palazzo Strozzi se c’è una mostra o se il tempo è instabile.',
          'La regola migliore è semplice: due tappe forti bastano. La mezza giornata peggiora quando si cerca di infilarne quattro.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Duomo', href: pathFor('it', 'dintorni/duomo'), summary: 'Il grande classico da abbinare alla piazza in una mezza giornata.' },
      { title: 'Piazza della Signoria', href: pathFor('it', 'dintorni/piazza-della-signoria'), summary: 'La controparte civica più naturale dopo la piazza.' }
    ],
    faq: [
      { q: 'Qual è la mezza giornata più semplice per una prima volta a Firenze?', a: 'Di solito la combinazione Piazza della Repubblica, Duomo e quadrante di Signoria è la più intuitiva e completa.' },
      { q: 'Ha senso aggiungere anche Ponte Vecchio?', a: 'Solo se il ritmo è molto leggero. Nella maggior parte dei casi è meglio non sovraccaricare la mezza giornata.' }
    ],
    sources: [
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref },
      { label: 'Opera di Santa Maria del Fiore', href: duomoOfficialHref },
      { label: 'Palazzo Strozzi', href: palazzoStrozziHref }
    ]
  },
  'itinerari/un-giorno': {
    slug: 'itinerari/un-giorno',
    title: 'Un giorno nel centro di Firenze partendo da Piazza della Repubblica',
    description:
      'Come costruire una giornata intera nel centro di Firenze usando Piazza della Repubblica come snodo tra Duomo, Signoria, pausa e tratto verso l’Arno.',
    eyebrow: 'Giornata intera',
    headline: 'Un giorno con la piazza come base',
    lead:
      'In una giornata intera Piazza della Repubblica è utile non perché basti da sola, ma perché tiene insieme bene i ritmi: orientamento iniziale, pausa centrale e ripartenza verso i grandi poli del centro.',
    updatedLabel: 'Itinerario aggiornato il 2 novembre 2026',
    mapLabel: 'Apri la piazza',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Itinerari', href: pathFor('it', 'itinerari') },
      { label: 'Un giorno', href: pathFor('it', 'itinerari/un-giorno') }
    ],
    facts: [
      { label: 'Durata', value: 'una giornata nel centro' },
      { label: 'Ideale per', value: 'visitatori che vogliono una struttura chiara' },
      { label: 'Metodo', value: '3 blocchi di visita, non una lunga corsa continua' }
    ],
    sections: [
      {
        title: 'Mattina: partire ordinando le priorità',
        body: [
          'La mattina conviene usare la piazza come primo punto di assetto e poi andare verso il polo che richiede più energia o più organizzazione, di solito il Duomo oppure una visita prenotata.',
          'Partire così evita di sprecare la giornata in piccoli spostamenti senza logica.'
        ]
      },
      {
        title: 'Centro giornata: pausa e riequilibrio',
        body: [
          'Nel mezzo della giornata Piazza della Repubblica torna utile come punto di ritorno o di passaggio. È il posto giusto per una pausa, per ricalibrare il programma e per decidere se dare più peso a musei, architettura o passeggiata.',
          'Questa pausa centrale rende la giornata più sostenibile.'
        ]
      },
      {
        title: 'Pomeriggio e sera: chiudere con Signoria o Arno',
        body: [
          'Nel terzo blocco conviene chiudere la visita con un asse chiaro: Piazza della Signoria se vuoi una conclusione civica e scultorea, oppure Ponte Vecchio se preferisci finire verso l’Arno.',
          'Il segreto non è “vedere tutto”, ma dare alla giornata un finale leggibile.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Ponte Vecchio', href: pathFor('it', 'dintorni/ponte-vecchio'), summary: 'Ottima chiusura per il terzo blocco della giornata.' },
      { title: 'Pioggia', href: pathFor('it', 'itinerari/pioggia'), summary: 'La versione adattata della giornata quando il meteo cambia.' }
    ],
    faq: [
      { q: 'In una giornata intera conviene tornare più volte in piazza?', a: 'Sì, spesso ha senso usarla come punto di riequilibrio invece di costruire un percorso troppo rigido e lineare.' },
      { q: 'Si può vedere bene il centro in un solo giorno?', a: 'Sì, se scegli pochi blocchi forti e accetti che la qualità dell’esperienza conta più del numero di tappe spuntate.' }
    ],
    sources: [
      { label: 'Google Maps · piazza', href: mapsHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref },
      { label: 'FeelFlorence · Ponte Vecchio', href: ponteVecchioFeelHref }
    ]
  },
  'itinerari/con-bambini': {
    slug: 'itinerari/con-bambini',
    title: 'Piazza della Repubblica con bambini: itinerario breve e sostenibile',
    description:
      'Come visitare Piazza della Repubblica con bambini: passeggiata breve, giostra, pause, tratti facili e aspettative realistiche nel centro di Firenze.',
    eyebrow: 'Famiglie',
    headline: 'Con bambini senza forzare troppo',
    lead:
      'Con bambini, Piazza della Repubblica funziona bene perché offre uno spazio più leggibile di molte altre aree del centro e permette di costruire una visita corta, elastica e con pause naturali.',
    updatedLabel: 'Itinerario aggiornato il 2 novembre 2026',
    mapLabel: 'Apri la piazza',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Itinerari', href: pathFor('it', 'itinerari') },
      { label: 'Con bambini', href: pathFor('it', 'itinerari/con-bambini') }
    ],
    facts: [
      { label: 'Durata consigliata', value: '45-90 minuti, modulabili' },
      { label: 'Ideale per', value: 'famiglie con ritmo lento e pause frequenti' },
      { label: 'Chiave', value: 'meglio poco ma sereno' }
    ],
    sections: [
      {
        title: 'Perché la piazza funziona bene con i bambini',
        body: [
          'Rispetto a spazi più compressi, Piazza della Repubblica ha una leggibilità immediata che aiuta anche chi si muove con bimbi piccoli. Il movimento è meno nervoso, la sosta è più naturale e si può cambiare piano senza sentirsi “bloccati” in una visita lunga.',
          'Per questo è un buon punto di partenza per famiglie.'
        ]
      },
      {
        title: 'Giostra, pausa e una sola estensione',
        body: [
          'La logica migliore è semplice: piazza, eventuale giostra o osservazione della giostra, pausa breve e al massimo una sola estensione vicina.',
          'Provare a fare piazza, Duomo, Signoria e ponte nello stesso giro con bambini spesso peggiora l’esperienza per tutti.'
        ]
      },
      {
        title: 'Cosa controllare prima',
        body: [
          'Con bambini contano molto più del normale il meteo, l’affollamento, i servizi vicini e la possibilità di fermarsi rapidamente. La visita va pensata come adattabile, non come percorso da eseguire rigidamente.',
          'Se il centro è troppo pieno o il tempo peggiora, fermarsi di meno ma meglio è quasi sempre la scelta giusta.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Pioggia', href: pathFor('it', 'itinerari/pioggia'), summary: 'Se il tempo cambia durante una visita con bambini.' },
      { title: 'Caffè storici', href: pathFor('it', 'caffe-storici'), summary: 'Per scegliere una sosta che abbia senso anche per gli adulti senza allungare troppo il giro.' }
    ],
    faq: [
      { q: 'Piazza della Repubblica è una buona area del centro per famiglie?', a: 'Sì, soprattutto come spazio di orientamento e sosta breve, senza pretendere un itinerario troppo fitto.' },
      { q: 'Conviene puntare subito al Duomo con bambini?', a: 'Solo se la giornata lo permette. Spesso è meglio partire dalla piazza, capire l’energia del gruppo e decidere dopo se allungare il giro.' }
    ],
    sources: [
      { label: 'Google Maps · piazza', href: mapsHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref }
    ]
  },
  'itinerari/pioggia': {
    slug: 'itinerari/pioggia',
    title: 'Cosa fare a Piazza della Repubblica con la pioggia',
    description:
      'Un itinerario per i giorni di pioggia da Piazza della Repubblica: caffè storici, Palazzo Strozzi, soste corte e alternative realistiche nel centro di Firenze.',
    eyebrow: 'Meteo incerto',
    headline: 'Quando piove, cambia il ritmo',
    lead:
      'Con la pioggia Piazza della Repubblica resta utile, ma va usata in modo diverso: meno cammino continuo, più soste sensate e una selezione più severa delle tappe davvero compatibili con il meteo.',
    updatedLabel: 'Itinerario aggiornato il 2 novembre 2026',
    mapLabel: 'Apri la piazza',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Itinerari', href: pathFor('it', 'itinerari') },
      { label: 'Pioggia', href: pathFor('it', 'itinerari/pioggia') }
    ],
    facts: [
      { label: 'Scenario', value: 'pioggia o tempo instabile' },
      { label: 'Ideale per', value: 'salvare la visita senza stressarla troppo' },
      { label: 'Regola', value: 'meno tappe, più riparo e decisioni rapide' }
    ],
    sections: [
      {
        title: 'La piazza come nodo, non come lunga sosta all’aperto',
        body: [
          'Quando piove, Piazza della Repubblica non va forzata come spazio dove restare a lungo. Funziona meglio come nodo da cui prendere decisioni rapide e passare a un riparo sensato.',
          'Questo cambia la logica della visita più di quanto sembri.'
        ]
      },
      {
        title: 'Due scelte che funzionano davvero',
        body: [
          'La prima scelta è usare i caffè storici come pausa con significato culturale, non solo come rifugio. La seconda è spostarsi verso Palazzo Strozzi o un’altra tappa al coperto che abbia senso reale quel giorno.',
          'La combinazione fra queste due opzioni è spesso più efficace di una lunga camminata bagnata tra monumenti.'
        ]
      },
      {
        title: 'Cosa evitare',
        body: [
          'Con il maltempo, la cosa meno utile è cercare di mantenere lo stesso programma pensato per il sole. Meglio tagliare una o due tappe, accorciare le distanze e scegliere un finale più semplice.',
          'Una visita più corta ma ancora piacevole vale molto più di un itinerario completo vissuto male.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Palazzo Strozzi', href: pathFor('it', 'dintorni/palazzo-strozzi'), summary: 'La tappa più naturale quando vuoi inserire qualcosa al coperto.' },
      { title: 'Caffè storici', href: pathFor('it', 'caffe-storici'), summary: 'Per trasformare una pausa obbligata in parte della visita.' }
    ],
    faq: [
      { q: 'Con la pioggia vale ancora la pena passare da Piazza della Repubblica?', a: 'Sì, ma più come snodo pratico e culturale che come luogo dove restare a lungo all’aperto.' },
      { q: 'Qual è l’errore più comune nei giorni di pioggia?', a: 'Provare a seguire lo stesso itinerario del bel tempo invece di semplificare e scegliere ripari intelligenti.' }
    ],
    sources: [
      { label: 'Palazzo Strozzi', href: palazzoStrozziHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref },
      { label: 'Google Maps · piazza', href: mapsHref }
    ]
  },
  'itinerari/fotografia-e-sera': {
    slug: 'itinerari/fotografia-e-sera',
    title: 'Piazza della Repubblica la sera: fotografia e passeggiata',
    description:
      'Come vivere Piazza della Repubblica la sera: dettagli architettonici, luce, passeggiata lenta e proseguimento verso Signoria o Ponte Vecchio.',
    eyebrow: 'Sera e immagini',
    headline: 'Fotografia e passeggiata serale',
    lead:
      'La sera Piazza della Repubblica cambia tono: meno lettura didattica, più atmosfera, facciate, luce e passaggi. È il momento migliore per una visita lenta e visiva, senza troppe tappe.',
    updatedLabel: 'Itinerario aggiornato il 2 novembre 2026',
    mapLabel: 'Apri la piazza',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Itinerari', href: pathFor('it', 'itinerari') },
      { label: 'Fotografia e sera', href: pathFor('it', 'itinerari/fotografia-e-sera') }
    ],
    facts: [
      { label: 'Momento ideale', value: 'tardo pomeriggio e sera' },
      { label: 'Ideale per', value: 'foto, atmosfera, passeggiata lenta' },
      { label: 'Finale consigliato', value: 'Signoria o Ponte Vecchio' }
    ],
    sections: [
      {
        title: 'Cosa fotografare davvero',
        body: [
          'Più che inseguire una sola immagine frontale, la piazza rende bene nei dettagli e nei passaggi: Arcone mentre si entra, luci dei portici, movimento delle persone e rapporto fra spazio aperto e facciate.',
          'Questa è una fotografia più narrativa e meno rigida.'
        ]
      },
      {
        title: 'Come costruire la passeggiata serale',
        body: [
          'La sequenza migliore è spesso molto semplice: un primo tempo in piazza, una sosta breve se serve, poi una prosecuzione chiara. Signoria funziona se vuoi chiudere sulla scultura e sul vuoto monumentale; Ponte Vecchio se vuoi andare verso l’acqua e le luci del fiume.',
          'La sera ha senso scegliere una sola chiusura.'
        ]
      },
      {
        title: 'Quando fermarsi e quando continuare',
        body: [
          'Se la piazza è particolarmente viva, può già bastare restare lì più a lungo e non inseguire altro. Se invece vuoi dare una forma più completa alla camminata, la prosecuzione verso Signoria o Arno resta la scelta più naturale.',
          'L’importante è non trasformare il giro serale in una lista troppo tecnica di check fotografici.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Ponte Vecchio', href: pathFor('it', 'dintorni/ponte-vecchio'), summary: 'La chiusura più iconica se vuoi allungare la passeggiata serale.' },
      { title: 'Piazza della Signoria', href: pathFor('it', 'dintorni/piazza-della-signoria'), summary: 'La versione più scultorea e civica della chiusura serale.' }
    ],
    faq: [
      { q: 'La sera conviene restare in piazza o continuare a camminare?', a: 'Dipende dall’atmosfera del momento, ma di solito basta scegliere una sola prosecuzione chiara invece di allungare troppo il giro.' },
      { q: 'Questa pagina è utile anche a chi non fotografa?', a: 'Sì, perché il taglio fotografico coincide con una visita più lenta e attenta all’atmosfera, utile anche senza macchina fotografica.' }
    ],
    sources: [
      { label: 'Google Maps · piazza', href: mapsHref },
      { label: 'FeelFlorence · Ponte Vecchio', href: ponteVecchioFeelHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref }
    ]
  },
  'storia/foro-romano': {
    slug: 'storia/foro-romano',
    title: 'Foro romano e Florentia: il centro antico sotto Piazza della Repubblica',
    description:
      'Come leggere il foro romano di Florentia sotto l’attuale Piazza della Repubblica e perché questo punto resta il cuore urbano di Firenze.',
    eyebrow: 'Storia romana',
    headline: 'Il foro romano sotto la piazza',
    lead:
      'Piazza della Repubblica è il luogo più utile per spiegare che il centro di Firenze non nasce in modo casuale: qui si concentravano il foro della Florentia romana e gli assi ordinatori della città antica.',
    updatedLabel: 'Scheda storica aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza attuale',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Storia', href: pathFor('it', 'storia') },
      { label: 'Foro romano', href: pathFor('it', 'storia/foro-romano') }
    ],
    facts: [
      { label: 'Tema chiave', value: 'centro della Florentia romana' },
      { label: 'Lettura utile', value: 'cardo, decumano e persistenza urbana' },
      { label: 'Perché conta', value: 'spiega la centralità della piazza anche oggi' }
    ],
    sections: [
      {
        title: 'Perché qui si parla di foro',
        body: [
          'Quando si dice che Piazza della Repubblica occupa il centro della Florentia romana, non si sta aggiungendo un dettaglio erudito: si sta spiegando perché questo punto continua a essere uno snodo naturale del centro storico.',
          'La piazza odierna non conserva la forma del foro in modo visibile e integro, ma ne eredita la posizione strutturale nella città.'
        ]
      },
      {
        title: 'Cardo, decumano e orientamento',
        body: [
          'Per un visitatore, i concetti di cardo e decumano servono soprattutto a capire l’ordine della città. Anche dopo secoli di trasformazioni, la logica degli assi principali continua a influenzare i percorsi più naturali nel cuore di Firenze.',
          'Per questo la piazza funziona così bene come punto da cui partire verso Duomo, Signoria e strade commerciali.'
        ]
      },
      {
        title: 'Come usare questa informazione durante la visita',
        body: [
          'Il modo migliore di usare il tema romano non è cercare di “vedere il foro” come un monumento isolato, ma leggere la piazza come una continuità urbana profondissima.',
          'In pratica: fermati al centro della piazza, osserva le direttrici che si aprono intorno e usa questa consapevolezza per leggere il resto del centro storico.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Storia della piazza', href: pathFor('it', 'storia'), summary: 'Il quadro completo che collega Roma, mercato medievale e Risanamento.' },
      { title: 'Mercato Vecchio', href: pathFor('it', 'storia/mercato-vecchio'), summary: 'La fase successiva che ha occupato e trasformato lo stesso cuore urbano.' }
    ],
    faq: [
      { q: 'Si vedono ancora resti del foro romano nella piazza?', a: 'La piazza non presenta il foro come un sito archeologico a cielo aperto facilmente leggibile; il valore principale è nella posizione urbana che continua a corrispondere al centro antico.' },
      { q: 'Perché questo tema è utile a un turista?', a: 'Perché aiuta a orientarsi e a capire che la centralità della piazza non è solo moderna, ma affonda nell’impianto originario della città.' }
    ],
    sources: [
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref },
      { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref },
      { label: 'Comune di Firenze', href: comuneHref }
    ]
  },
  'storia/mercato-vecchio': {
    slug: 'storia/mercato-vecchio',
    title: 'Mercato Vecchio di Firenze: la piazza prima di Piazza della Repubblica',
    description:
      'Storia del Mercato Vecchio nell’area di Piazza della Repubblica: mercato, botteghe, densità urbana e scomparsa nel XIX secolo.',
    eyebrow: 'Storia medievale',
    headline: 'Il Mercato Vecchio prima della piazza',
    lead:
      'Prima dell’attuale piazza aperta, qui esisteva un tessuto fitto di strade, botteghe e attività mercantili. Capire il Mercato Vecchio significa capire quanto l’immagine moderna del luogo sia il risultato di una sostituzione radicale.',
    updatedLabel: 'Scheda storica aggiornata il 2 novembre 2026',
    mapLabel: 'Vedi l’area oggi',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Storia', href: pathFor('it', 'storia') },
      { label: 'Mercato Vecchio', href: pathFor('it', 'storia/mercato-vecchio') }
    ],
    facts: [
      { label: 'Tema chiave', value: 'mercato e quartieri scomparsi' },
      { label: 'Contrasto', value: 'densità medievale contro piazza ottocentesca aperta' },
      { label: 'Utilità', value: 'spiega la perdita di un intero paesaggio urbano' }
    ],
    sections: [
      {
        title: 'Un centro pieno, non una piazza vuota',
        body: [
          'L’area del Mercato Vecchio era un luogo denso, complesso, irregolare e profondamente urbano. Botteghe, passaggi, funzioni commerciali e vita quotidiana occupavano uno spazio che oggi il visitatore percepisce invece come ampio e scenografico.',
          'Questo contrasto è il primo dato da tenere a mente quando si osserva la piazza attuale.'
        ]
      },
      {
        title: 'Perché la memoria del mercato conta ancora',
        body: [
          'Il Mercato Vecchio non è solo un antecedente topografico: è una chiave per capire la continuità commerciale del centro di Firenze. Anche oggi molte direttrici di passaggio e di sosta continuano a risuonare con questa lunga storia mercantile.',
          'Allo stesso tempo, la sua scomparsa ricorda che la piazza moderna nasce da una perdita reale di tessuto urbano storico.'
        ]
      },
      {
        title: 'Come collegarlo alla visita di oggi',
        body: [
          'Il visitatore può usare questa storia in due modi: guardando la piazza con occhi meno “naturali”, cioè come spazio costruito, e collegando poi il tema del mercato al vicino Porcellino e alle strade commerciali circostanti.',
          'È un modo molto concreto per trasformare una semplice sosta fotografica in una lettura della città.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Mercato del Porcellino', href: pathFor('it', 'dintorni/mercato-del-porcellino'), summary: 'Il luogo più vicino per continuare il tema dei mercati storici fiorentini.' },
      { title: 'Risanamento ottocentesco', href: pathFor('it', 'storia/risanamento-ottocento'), summary: 'La fase che porta alla scomparsa del Mercato Vecchio e alla nuova piazza.' }
    ],
    faq: [
      { q: 'Il Mercato Vecchio coincide con il Mercato del Porcellino?', a: 'No. Sono luoghi e fasi diverse, anche se possono essere letti insieme per capire la lunga storia commerciale del centro di Firenze.' },
      { q: 'Perché questa pagina è utile prima di visitare la piazza?', a: 'Perché aiuta a vedere la piazza attuale come il risultato di una trasformazione e non come uno spazio sempre esistito in questa forma.' }
    ],
    sources: [
      { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref },
      { label: 'Mercato del Porcellino', href: porcellinoFeelHref }
    ]
  },
  'storia/ghetto-ebraico': {
    slug: 'storia/ghetto-ebraico',
    title: 'Il ghetto ebraico nell’area di Piazza della Repubblica: storia e cautela',
    description:
      'Una guida prudente alla storia del ghetto ebraico nell’area di Piazza della Repubblica e alle conseguenze della sua demolizione urbana.',
    eyebrow: 'Memoria urbana',
    headline: 'Il ghetto ebraico e la piazza di oggi',
    lead:
      'Raccontare il ghetto ebraico in quest’area richiede più cautela di altre pagine storiche: non basta dire che “qui c’era qualcosa prima”, bisogna riconoscere che la trasformazione urbana ha avuto anche un costo umano e memoriale.',
    updatedLabel: 'Scheda storica aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza di oggi',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Storia', href: pathFor('it', 'storia') },
      { label: 'Ghetto ebraico', href: pathFor('it', 'storia/ghetto-ebraico') }
    ],
    facts: [
      { label: 'Tema chiave', value: 'memoria di un quartiere scomparso' },
      { label: 'Attenzione richiesta', value: 'evitare semplificazioni o toni pittoreschi' },
      { label: 'Collegamento', value: 'demolizioni del Risanamento' }
    ],
    sections: [
      {
        title: 'Perché parlarne con prudenza',
        body: [
          'L’area della piazza moderna ingloba anche la memoria dell’antico ghetto ebraico. Non è un tema da trasformare in aneddoto turistico: riguarda una storia sociale, religiosa e urbana complessa, segnata poi da cancellazioni materiali.',
          'Per questo la pagina evita dettagli non ben contestualizzati e privilegia una lettura responsabile del cambiamento urbano.'
        ]
      },
      {
        title: 'Demolizione e perdita di leggibilità',
        body: [
          'Con le trasformazioni ottocentesche, quel tessuto è stato smantellato e oggi non è più leggibile in modo diretto nello spazio aperto della piazza. Proprio questa assenza rende ancora più importante ricordare che l’eleganza scenografica attuale ha una storia di rimozione alle spalle.',
          'La memoria del luogo richiede quindi un linguaggio preciso e non folkloristico.'
        ]
      },
      {
        title: 'Come inserirlo nella visita',
        body: [
          'Per chi visita la piazza, questo tema serve soprattutto a rallentare il giudizio: il centro di Firenze non è solo bellezza monumentale, ma anche sovrapposizione di comunità, usi e perdite.',
          'È una chiave utile se stai leggendo la piazza come storia urbana e non solo come sfondo fotografico.'
        ],
        note:
          'Questa pagina resta volutamente prudente: per approfondimenti specialistici conviene usare studi storici dedicati e istituzioni competenti sulla storia ebraica fiorentina.'
      }
    ],
    relatedLinks: [
      { title: 'Risanamento ottocentesco', href: pathFor('it', 'storia/risanamento-ottocento'), summary: 'Il contesto urbano che porta alla demolizione del vecchio tessuto.' },
      { title: 'Mercato Vecchio', href: pathFor('it', 'storia/mercato-vecchio'), summary: 'L’altro grande strato storico cancellato dalla nuova piazza.' }
    ],
    faq: [
      { q: 'Si vedono elementi del ghetto ebraico nell’attuale piazza?', a: 'Non in modo diretto e immediatamente leggibile: proprio questa scomparsa rende importante una lettura storica attenta del luogo.' },
      { q: 'Perché la guida usa un tono così prudente?', a: 'Perché il tema riguarda memorie di comunità e trasformazioni traumatiche, e non va ridotto a curiosità decorativa o narrativa semplificata.' }
    ],
    sources: [
      { label: 'Comune di Firenze', href: comuneHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref },
      { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref }
    ]
  },
  'storia/risanamento-ottocento': {
    slug: 'storia/risanamento-ottocento',
    title: 'Risanamento ottocentesco a Firenze: come nasce Piazza della Repubblica',
    description:
      'Le demolizioni, l’idea di Firenze capitale e il Risanamento ottocentesco che hanno dato forma all’attuale Piazza della Repubblica.',
    eyebrow: 'Ottocento',
    headline: 'Il Risanamento che crea la piazza moderna',
    lead:
      'L’attuale Piazza della Repubblica nasce dal clima politico e urbanistico dell’Ottocento, quando Firenze capitale e il Risanamento trasformano il vecchio centro in una scena urbana nuova, più ampia e rappresentativa.',
    updatedLabel: 'Scheda storica aggiornata il 2 novembre 2026',
    mapLabel: 'Guarda la piazza oggi',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Storia', href: pathFor('it', 'storia') },
      { label: 'Risanamento ottocentesco', href: pathFor('it', 'storia/risanamento-ottocento') }
    ],
    facts: [
      { label: 'Tema chiave', value: 'trasformazione urbana ottocentesca' },
      { label: 'Motore', value: 'rappresentazione della città moderna' },
      { label: 'Effetto', value: 'demolizione del vecchio tessuto e nuova monumentalità' }
    ],
    sections: [
      {
        title: 'Firenze capitale e nuova immagine urbana',
        body: [
          'Per capire la piazza attuale bisogna inserirla nel progetto di una Firenze che vuole rappresentarsi come città moderna. L’apertura degli spazi, la nuova monumentalità e l’ordine delle facciate rispondono a questa logica.',
          'Piazza della Repubblica è uno dei luoghi in cui questa aspirazione si vede più chiaramente.'
        ]
      },
      {
        title: 'Cosa viene sacrificato',
        body: [
          'Il Risanamento non produce solo “miglioramenti”: comporta la perdita di un tessuto storico complesso fatto di mercato, abitazioni, relazioni sociali e memoria urbana stratificata.',
          'Per questo la piazza moderna va letta insieme alla storia di ciò che ha sostituito.'
        ]
      },
      {
        title: 'Come leggere la piazza da questa prospettiva',
        body: [
          'Quando osservi i portici, le quinte architettoniche e l’Arcone, prova a vederli come parte di un progetto di rappresentazione pubblica della città.',
          'È una lettura utile anche per capire perché la piazza appare così diversa da altri spazi medievali fiorentini.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Mercato Vecchio', href: pathFor('it', 'storia/mercato-vecchio'), summary: 'Il tessuto che viene sostituito per fare spazio alla nuova piazza.' },
      { title: 'Arcone', href: pathFor('it', 'storia/arcone-vincenzo-micheli'), summary: 'Il simbolo più evidente della nuova scenografia urbana.' }
    ],
    faq: [
      { q: 'La piazza è quindi un prodotto dell’Ottocento?', a: 'Sì, nella sua immagine attuale è soprattutto il risultato delle trasformazioni ottocentesche, anche se insiste su un luogo centrale molto più antico.' },
      { q: 'Perché il termine Risanamento è importante?', a: 'Perché riassume il programma di demolizione e ricostruzione che ha ridefinito questa parte del centro di Firenze.' }
    ],
    sources: [
      { label: 'Comune di Firenze', href: comuneHref },
      { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref }
    ]
  },
  'storia/arcone-vincenzo-micheli': {
    slug: 'storia/arcone-vincenzo-micheli',
    title: 'L’Arcone di Piazza della Repubblica: Vincenzo Micheli e il messaggio urbano',
    description:
      'Come leggere l’Arcone di Piazza della Repubblica a Firenze, il ruolo di Vincenzo Micheli e il significato urbano della sua presenza.',
    eyebrow: 'Architettura simbolica',
    headline: 'L’Arcone e la scena della nuova piazza',
    lead:
      'L’Arcone è il segno più riconoscibile della piazza moderna. Non serve solo come sfondo fotografico: mette in scena l’idea di un nuovo centro urbano, ordinato, monumentale e consapevolmente rappresentativo.',
    updatedLabel: 'Scheda storica aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Storia', href: pathFor('it', 'storia') },
      { label: 'Arcone', href: pathFor('it', 'storia/arcone-vincenzo-micheli') }
    ],
    facts: [
      { label: 'Elemento chiave', value: 'facciata-simbolo della piazza moderna' },
      { label: 'Funzione', value: 'rappresentare il nuovo volto urbano' },
      { label: 'Utilità per la visita', value: 'punto migliore per capire la scenografia ottocentesca' }
    ],
    sections: [
      {
        title: 'Più di un fondale',
        body: [
          'Molti visitatori leggono l’Arcone come semplice sfondo elegante, ma il suo peso è molto più forte: serve a dichiarare la nuova natura della piazza, aperta, ordinata e monumentale.',
          'È un elemento che parla la lingua dell’Ottocento urbano più che quella della Firenze medievale.'
        ]
      },
      {
        title: 'Perché collegarlo a Vincenzo Micheli',
        body: [
          'Richiamare il nome dell’architetto aiuta a non trattare l’Arcone come un oggetto senza autore e senza progetto. Dietro la sua presenza c’è una precisa volontà di composizione urbana.',
          'Questa prospettiva è utile anche per leggere il rapporto fra l’Arcone e l’intero ridisegno della piazza.'
        ]
      },
      {
        title: 'Dove fermarsi a guardarlo',
        body: [
          'Il punto migliore non è solo la foto frontale: vale la pena guardare l’Arcone mentre si entra nella piazza, quando il passaggio da strada a spazio aperto fa percepire davvero il suo ruolo scenografico.',
          'Da qui si capisce bene anche perché la piazza funzioni come snodo e come palcoscenico urbano.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Risanamento ottocentesco', href: pathFor('it', 'storia/risanamento-ottocento'), summary: 'Il contesto urbano che rende l’Arcone così importante.' },
      { title: 'Colonna dell’Abbondanza', href: pathFor('it', 'storia/colonna-abbondanza'), summary: 'L’altro elemento materiale che aiuta a leggere la centralità della piazza.' }
    ],
    faq: [
      { q: 'L’Arcone è il monumento principale della piazza?', a: 'È sicuramente il segno architettonico più riconoscibile dell’attuale piazza e il più utile per capire la sua immagine ottocentesca.' },
      { q: 'Vale la pena fermarsi a osservarlo con calma?', a: 'Sì: è uno dei punti in cui il visitatore percepisce meglio il passaggio fra città medievale e scenografia urbana moderna.' }
    ],
    sources: [
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref },
      { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref },
      { label: 'Comune di Firenze', href: comuneHref }
    ]
  },
  'storia/colonna-abbondanza': {
    slug: 'storia/colonna-abbondanza',
    title: 'La Colonna dell’Abbondanza: il segno del centro di Firenze',
    description:
      'Storia e significato della Colonna dell’Abbondanza in Piazza della Repubblica, tra continuità del centro civico e memoria commerciale.',
    eyebrow: 'Segni della piazza',
    headline: 'La Colonna dell’Abbondanza',
    lead:
      'La Colonna dell’Abbondanza è uno degli elementi più piccoli ma più eloquenti della piazza: collega il centro attuale alla lunga storia civica e commerciale di questo luogo.',
    updatedLabel: 'Scheda storica aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Storia', href: pathFor('it', 'storia') },
      { label: 'Colonna dell’Abbondanza', href: pathFor('it', 'storia/colonna-abbondanza') }
    ],
    facts: [
      { label: 'Tema chiave', value: 'continuità del centro urbano' },
      { label: 'Lettura utile', value: 'segno materiale più che monumento spettacolare' },
      { label: 'Collegamento', value: 'memoria di mercato e centralità civica' }
    ],
    sections: [
      {
        title: 'Perché è importante anche se piccola',
        body: [
          'La colonna non colpisce come l’Arcone, ma proprio per questo aiuta a cambiare scala di lettura: invece di guardare solo la grande scenografia, il visitatore può soffermarsi su un segno materiale della lunga continuità del luogo.',
          'È una presenza che tiene insieme mercato, centro civico e identità urbana.'
        ]
      },
      {
        title: 'Una chiave per leggere la piazza',
        body: [
          'Osservare la Colonna dell’Abbondanza aiuta a capire che Piazza della Repubblica non è solo un prodotto ottocentesco: il suo centro continua a essere carico di memoria precedente.',
          'Per questo è un elemento molto utile nelle visite brevi, quando si vuole cogliere il senso del luogo senza entrare in spiegazioni troppo lunghe.'
        ]
      },
      {
        title: 'Come inserirla in una sosta rapida',
        body: [
          'Se hai solo pochi minuti, abbina la colonna all’osservazione dell’Arcone. Insieme mostrano bene i due registri della piazza: continuità del centro e rappresentazione della città moderna.',
          'È uno degli accostamenti più semplici e più efficaci per leggere la piazza sul posto.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Arcone', href: pathFor('it', 'storia/arcone-vincenzo-micheli'), summary: 'Il grande segno scenografico da leggere accanto alla colonna.' },
      { title: 'Foro romano', href: pathFor('it', 'storia/foro-romano'), summary: 'Il quadro lungo della centralità urbana che rende la colonna così significativa.' }
    ],
    faq: [
      { q: 'Vale la pena cercare la Colonna dell’Abbondanza durante una visita breve?', a: 'Sì, perché è uno dei modi più rapidi per collegare la piazza di oggi alla sua storia urbana più lunga.' },
      { q: 'È un monumento isolato oppure parte della lettura della piazza?', a: 'Ha senso soprattutto come parte della lettura complessiva della piazza, insieme ad Arcone e storia del luogo.' }
    ],
    sources: [
      { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref },
      { label: 'Comune di Firenze', href: comuneHref }
    ]
  },
  'storia/caffe-letterari-futurismo': {
    slug: 'storia/caffe-letterari-futurismo',
    title: 'Caffè letterari e futurismo in Piazza della Repubblica',
    description:
      'Perché i caffè storici di Piazza della Repubblica contano nella vita letteraria e culturale di Firenze tra Ottocento e Novecento.',
    eyebrow: 'Storia culturale',
    headline: 'I caffè letterari e la modernità della piazza',
    lead:
      'Piazza della Repubblica non è solo un crocevia turistico: per decenni i suoi caffè sono stati luoghi di scrittura, incontro e discussione pubblica. Questa pagina serve a leggere quella dimensione culturale senza trasformarla in folklore da cartolina.',
    updatedLabel: 'Scheda storica aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Storia', href: pathFor('it', 'storia') },
      { label: 'Caffè letterari', href: pathFor('it', 'storia/caffe-letterari-futurismo') }
    ],
    facts: [
      { label: 'Tema chiave', value: 'piazza come luogo di sociabilità culturale' },
      { label: 'Periodo utile', value: 'tra Otto e Novecento' },
      { label: 'Legame', value: 'caffè storici e immagine moderna della città' }
    ],
    sections: [
      {
        title: 'Perché i caffè contano storicamente',
        body: [
          'I caffè della piazza non vanno letti solo come luoghi dove fermarsi a bere qualcosa. Sono spazi di conversazione, visibilità pubblica e identità urbana, quindi parte della storia stessa della piazza.',
          'Questo è il motivo per cui compaiono sia nelle guide pratiche sia nelle pagine storiche del sito.'
        ]
      },
      {
        title: 'Letteratura, arte e immagine della modernità',
        body: [
          'Tra Ottocento e Novecento, la piazza e i suoi caffè diventano un ambiente adatto a nuove forme di sociabilità culturale. Il richiamo ai caffè letterari e al futurismo serve proprio a collocare la piazza dentro l’idea di una Firenze non solo monumentale, ma anche moderna e intellettuale.',
          'La pagina evita di ridurre questo tema a un elenco di nomi: interessa soprattutto il ruolo urbano del fenomeno.'
        ]
      },
      {
        title: 'Come usarlo nella visita',
        body: [
          'Se ti fermi in piazza o nei suoi caffè storici, prova a leggerli come estensione dello spazio pubblico. Non sono soltanto interni eleganti: sono parte del modo in cui la piazza è stata vissuta e raccontata.',
          'Questa chiave rende più ricca anche una sosta breve, soprattutto nel tardo pomeriggio o la sera.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Caffè storici', href: pathFor('it', 'caffe-storici'), summary: 'La guida pratica ai tre caffè più rappresentativi della piazza.' },
      { title: 'Storia della piazza', href: pathFor('it', 'storia'), summary: 'Il quadro generale in cui collocare la storia culturale dei caffè.' }
    ],
    faq: [
      { q: 'Questa pagina sostituisce la guida pratica ai caffè?', a: 'No. Qui il focus è storico-culturale; per scegliere dove fermarti è più utile la pagina pratica sui caffè storici.' },
      { q: 'Perché il tema del futurismo compare in una guida sulla piazza?', a: 'Perché serve a mostrare che la piazza ha avuto anche un ruolo nella modernità culturale di Firenze, non solo nella sua immagine monumentale.' }
    ],
    sources: [
      { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref },
      { label: 'Google Maps · piazza', href: mapsHref }
    ]
  },
  'dintorni/orsanmichele': {
    slug: 'dintorni/orsanmichele',
    title: 'Orsanmichele vicino a Piazza della Repubblica: perché vale la deviazione',
    description:
      'Guida a Orsanmichele partendo da Piazza della Repubblica: storia, museo, corporazioni, biglietti e quando inserirlo nella passeggiata.',
    eyebrow: 'Vicino alla piazza',
    headline: 'Orsanmichele',
    lead:
      'Orsanmichele è una delle deviazioni migliori da Piazza della Repubblica: vicinissima, densissima di significato e perfetta per collegare mercato, corporazioni, scultura e città medievale.',
    updatedLabel: 'Scheda dintorni aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza di partenza',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Dintorni', href: pathFor('it', 'dintorni') },
      { label: 'Orsanmichele', href: pathFor('it', 'dintorni/orsanmichele') }
    ],
    facts: [
      { label: 'Tempo a piedi', value: 'circa 2-4 minuti' },
      { label: 'Ideale per', value: 'storia medievale, scultura, visita breve ma densa' },
      { label: 'Da verificare', value: 'orari, accessi e biglietti del giorno' }
    ],
    sections: [
      {
        title: 'Perché è una tappa così forte',
        body: [
          'Orsanmichele concentra in poco spazio alcune delle cose più importanti per capire Firenze: funzione religiosa, storia delle arti e corporazioni, scultura monumentale e posizione strategica fra Duomo e Signoria.',
          'Per questo è una deviazione molto più ricca di quanto lasci intuire la brevissima distanza dalla piazza.'
        ]
      },
      {
        title: 'Quando conviene inserirlo',
        body: [
          'Ha più senso quando vuoi dare alla passeggiata un tono storico-artistico più deciso, oppure quando cerchi una tappa compatta tra Piazza della Repubblica e Piazza della Signoria.',
          'È anche una buona scelta nei giorni in cui vuoi alternare esterni urbani e un interno più concentrato.'
        ]
      },
      {
        title: 'Cosa controllare prima di andare',
        body: [
          'Orsanmichele è una tappa da verificare sempre in modo puntuale: biglietti, orari, eventuali chiusure temporanee o accessi regolati possono cambiare.',
          'Per una visita pratica, conviene controllare il sito ufficiale dei Musei del Bargello prima di partire.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Piazza della Signoria', href: pathFor('it', 'dintorni/piazza-della-signoria'), summary: 'Il naturale proseguimento civico dopo Orsanmichele.' },
      { title: 'Dintorni', href: pathFor('it', 'dintorni'), summary: 'La panoramica completa delle tappe vicine da combinare a piedi.' }
    ],
    faq: [
      { q: 'Orsanmichele è adatto anche a una visita breve?', a: 'Sì: proprio perché è molto vicino e molto denso, funziona bene anche come deviazione breve ma significativa.' },
      { q: 'Serve controllare i biglietti in anticipo?', a: 'Sì, è prudente farlo: orari e modalità di accesso possono cambiare.' }
    ],
    sources: [
      { label: 'Musei del Bargello · Orsanmichele', href: orsanmicheleOfficialHref },
      { label: 'FeelFlorence · Orsanmichele', href: 'https://www.feelflorence.it/es/node/67609' },
      { label: 'Google Maps · piazza', href: mapsHref }
    ]
  },
  'dintorni/duomo': {
    slug: 'dintorni/duomo',
    title: 'Dal centro di Piazza della Repubblica al Duomo di Firenze',
    description:
      'Come collegare Piazza della Repubblica al Duomo di Firenze: percorso, cosa aspettarsi, biglietti e differenza tra vista esterna e visita completa.',
    eyebrow: 'Grande classico vicino',
    headline: 'Il Duomo partendo dalla piazza',
    lead:
      'Il Duomo è la tappa più naturale per molti visitatori che partono da Piazza della Repubblica, ma non tutte le visite al Duomo sono uguali: c’è la lettura esterna del complesso e c’è la visita completa con prenotazioni e pass.',
    updatedLabel: 'Scheda dintorni aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza di partenza',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Dintorni', href: pathFor('it', 'dintorni') },
      { label: 'Duomo', href: pathFor('it', 'dintorni/duomo') }
    ],
    facts: [
      { label: 'Tempo a piedi', value: 'circa 4-6 minuti' },
      { label: 'Scenario', value: 'facciata, Battistero, Campanile, museo e cupola' },
      { label: 'Da verificare', value: 'pass, fasce orarie e accessi del giorno' }
    ],
    sections: [
      {
        title: 'Una tappa vicina ma non semplice',
        body: [
          'Dal punto di vista del percorso, il Duomo è facile e rapidissimo da raggiungere. Dal punto di vista della visita, però, è uno dei luoghi più complessi di Firenze, perché mette insieme diversi monumenti, code, biglietti e prenotazioni.',
          'Per questo conviene distinguere tra passaggio panoramico-esterno e visita strutturata del complesso.'
        ]
      },
      {
        title: 'Quando basta la lettura esterna',
        body: [
          'Se hai poco tempo, raggiungere il Duomo dalla piazza per vedere l’esterno del complesso può già dare molto: impatto architettonico, orientamento urbano e confronto immediato con la piazza stessa.',
          'È spesso la scelta più intelligente nelle mezze giornate dense.'
        ]
      },
      {
        title: 'Quando serve organizzarsi di più',
        body: [
          'Se vuoi salire, entrare in più spazi o costruire una visita completa, devi controllare pass, orari e regole aggiornate sul sito ufficiale del complesso.',
          'Questo vale soprattutto per cupola, campanile e percorsi a capacità limitata.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Come arrivare dal Duomo', href: pathFor('it', 'come-arrivare/dal-duomo'), summary: 'Il collegamento inverso, utile per leggere il rapporto tra i due luoghi.' },
      { title: 'Itinerari', href: pathFor('it', 'itinerari'), summary: 'I percorsi più adatti se vuoi combinare piazza e Duomo nella stessa visita.' }
    ],
    faq: [
      { q: 'Vale la pena andare al Duomo anche senza biglietti?', a: 'Sì: anche una lettura esterna del complesso vale il breve tragitto dalla piazza.' },
      { q: 'I biglietti del Duomo vanno controllati in anticipo?', a: 'Sì, soprattutto se punti a cupola, campanile o percorsi completi con fasce orarie.' }
    ],
    sources: [
      { label: 'Opera di Santa Maria del Fiore', href: duomoOfficialHref },
      { label: 'Biglietti ufficiali del Duomo', href: duomoTicketsHref },
      { label: 'Google Maps · piazza', href: mapsHref }
    ]
  },
  'dintorni/piazza-della-signoria': {
    slug: 'dintorni/piazza-della-signoria',
    title: 'Piazza della Signoria da Piazza della Repubblica: il proseguimento civico',
    description:
      'Come raggiungere Piazza della Signoria da Piazza della Repubblica e perché questo è il passaggio più naturale verso il cuore civico di Firenze.',
    eyebrow: 'Pochi minuti a piedi',
    headline: 'Piazza della Signoria',
    lead:
      'Se il Duomo rappresenta il grande polo monumentale, Piazza della Signoria è il proseguimento civico più naturale partendo da Piazza della Repubblica. È la tappa migliore quando vuoi dare alla passeggiata un tono storico-politico e scultoreo.',
    updatedLabel: 'Scheda dintorni aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza di partenza',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Dintorni', href: pathFor('it', 'dintorni') },
      { label: 'Piazza della Signoria', href: pathFor('it', 'dintorni/piazza-della-signoria') }
    ],
    facts: [
      { label: 'Tempo a piedi', value: 'circa 5-7 minuti' },
      { label: 'Ideale per', value: 'Palazzo Vecchio, Loggia dei Lanzi, scultura pubblica' },
      { label: 'Percorso utile', value: 'via Roma / area Orsanmichele verso il cuore civico' }
    ],
    sections: [
      {
        title: 'Perché è il passaggio più naturale',
        body: [
          'Da Piazza della Repubblica a Piazza della Signoria il passaggio è quasi narrativo: si parte da uno spazio di rappresentazione urbana moderna e si arriva al grande cuore civico della città.',
          'Per questo il collegamento funziona così bene anche nelle visite brevi.'
        ]
      },
      {
        title: 'Cosa trovi davvero arrivando',
        body: [
          'Piazza della Signoria non è una singola attrazione, ma un insieme molto compatto di cose forti: Palazzo Vecchio, Loggia dei Lanzi e un forte paesaggio di scultura pubblica.',
          'È una tappa che funziona bene sia da sola sia come anticamera per musei e palazzi.'
        ]
      },
      {
        title: 'Quando conviene sceglierla rispetto al Duomo',
        body: [
          'Se cerchi l’immagine simbolica religiosa e monumentale di Firenze, il Duomo resta la risposta più ovvia. Se invece vuoi storia civica, governo cittadino e scultura all’aperto, Signoria è spesso la scelta migliore.',
          'Molti visitatori stanno bene scegliendo una delle due come tappa principale e lasciando l’altra a un passaggio più rapido.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Orsanmichele', href: pathFor('it', 'dintorni/orsanmichele'), summary: 'La tappa intermedia più ricca tra la piazza e Signoria.' },
      { title: 'Ponte Vecchio', href: pathFor('it', 'dintorni/ponte-vecchio'), summary: 'Il proseguimento naturale se vuoi continuare verso l’Arno.' }
    ],
    faq: [
      { q: 'È meglio andare a Signoria o al Duomo partendo dalla piazza?', a: 'Dipende dall’interesse: Duomo per il polo monumentale religioso, Signoria per storia civica e scultura pubblica.' },
      { q: 'Serve prenotare qualcosa per godersi la piazza?', a: 'No per la piazza come spazio aperto; sì solo se vuoi entrare in sedi museali o torri con accessi regolati.' }
    ],
    sources: [
      { label: 'FeelFlorence · Piazza della Signoria', href: piazzaSignoriaFeelHref },
      { label: 'Palazzo Vecchio - FeelFlorence', href: 'https://www.feelflorence.it/en/points-interest/palazzo-vecchio-monumental-rooms' },
      { label: 'Google Maps · piazza', href: mapsHref }
    ]
  },
  'dintorni/palazzo-strozzi': {
    slug: 'dintorni/palazzo-strozzi',
    title: 'Palazzo Strozzi vicino a Piazza della Repubblica: quando inserirlo',
    description:
      'Guida a Palazzo Strozzi partendo da Piazza della Repubblica: mostre, prenotazioni, giorni di pioggia e ruolo del palazzo nella passeggiata nel centro.',
    eyebrow: 'Mostre e architettura',
    headline: 'Palazzo Strozzi',
    lead:
      'Palazzo Strozzi è una tappa molto diversa da Duomo e Signoria: meno “icona urbana” immediata, ma ottima quando vuoi inserire una mostra, una corte rinascimentale o un segmento al coperto nella visita del centro.',
    updatedLabel: 'Scheda dintorni aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza di partenza',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Dintorni', href: pathFor('it', 'dintorni') },
      { label: 'Palazzo Strozzi', href: pathFor('it', 'dintorni/palazzo-strozzi') }
    ],
    facts: [
      { label: 'Tempo a piedi', value: 'circa 3-5 minuti' },
      { label: 'Ideale per', value: 'mostre temporanee, pioggia, architettura rinascimentale' },
      { label: 'Da verificare', value: 'programma espositivo e prenotazioni' }
    ],
    sections: [
      {
        title: 'Perché sceglierlo',
        body: [
          'Palazzo Strozzi entra bene in itinerario quando vuoi una tappa culturale puntuale e organizzata, più che una semplice passeggiata urbana. È una scelta ottima nei giorni di pioggia o quando una mostra specifica giustifica lo spostamento.',
          'Dal centro di Piazza della Repubblica ci arrivi in pochissimo, quindi l’inserimento è facile.'
        ]
      },
      {
        title: 'Quando ha più senso di altre tappe',
        body: [
          'Ha più senso del Duomo o di Signoria quando il tuo obiettivo non è la cartolina di Firenze, ma una visita a mostra o un ambiente architettonico preciso.',
          'È anche una buona opzione per chi vuole alternare tratti all’aperto e un momento al chiuso senza allontanarsi dal centro.'
        ]
      },
      {
        title: 'Cosa controllare prima',
        body: [
          'Palazzo Strozzi cambia molto in base alla mostra in corso: contenuto, tempi di visita, disponibilità e interesse reale dipendono dal programma del momento.',
          'Per questo conviene sempre aprire il sito ufficiale e verificare se la tappa ti serve davvero quel giorno.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Itinerari', href: pathFor('it', 'itinerari'), summary: 'Per vedere quando Palazzo Strozzi entra bene in una mezza giornata o in un giorno di pioggia.' },
      { title: 'Dintorni', href: pathFor('it', 'dintorni'), summary: 'La panoramica completa per confrontarlo con le altre tappe vicine.' }
    ],
    faq: [
      { q: 'Palazzo Strozzi è adatto nei giorni di pioggia?', a: 'Sì, è una delle tappe più sensate da combinare con Piazza della Repubblica quando il tempo peggiora.' },
      { q: 'Serve sempre prenotare?', a: 'Dipende dalla mostra e dal periodo: conviene controllare direttamente il sito ufficiale.' }
    ],
    sources: [
      { label: 'Palazzo Strozzi', href: palazzoStrozziHref },
      { label: 'FeelFlorence · Palazzo Strozzi', href: 'https://www.feelflorence.it/en/node/12044' },
      { label: 'Google Maps · piazza', href: mapsHref }
    ]
  },
  'dintorni/mercato-del-porcellino': {
    slug: 'dintorni/mercato-del-porcellino',
    title: 'Mercato del Porcellino da Piazza della Repubblica: shopping e storia del mercato',
    description:
      'Guida al Mercato del Porcellino partendo da Piazza della Repubblica: perché è vicino, cosa racconta del commercio fiorentino e quando inserirlo.',
    eyebrow: 'Mercati vicini',
    headline: 'Il Mercato del Porcellino',
    lead:
      'Il Mercato del Porcellino è una tappa vicinissima che funziona bene quando vuoi collegare Piazza della Repubblica alla storia commerciale di Firenze, aggiungendo anche una parentesi di shopping e curiosità urbana.',
    updatedLabel: 'Scheda dintorni aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza di partenza',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Dintorni', href: pathFor('it', 'dintorni') },
      { label: 'Mercato del Porcellino', href: pathFor('it', 'dintorni/mercato-del-porcellino') }
    ],
    facts: [
      { label: 'Tempo a piedi', value: 'circa 3-5 minuti' },
      { label: 'Ideale per', value: 'storia dei mercati, acquisti, tappa breve' },
      { label: 'Collegamento utile', value: 'memoria del Mercato Vecchio e commercio cittadino' }
    ],
    sections: [
      {
        title: 'Perché non è solo una tappa turistica',
        body: [
          'Molti arrivano al Porcellino solo per il lato più popolare e fotografico, ma il luogo è utile anche perché rimette in gioco il tema del mercato nel centro di Firenze.',
          'Partendo da Piazza della Repubblica, questo collegamento è particolarmente interessante proprio per il rapporto con la memoria del Mercato Vecchio.'
        ]
      },
      {
        title: 'Quando inserirlo nella passeggiata',
        body: [
          'Funziona bene come tappa breve tra la piazza e Ponte Vecchio oppure come deviazione leggera quando vuoi alternare contenuto storico e un segmento più informale.',
          'È una scelta molto pratica se non vuoi appesantire troppo la visita con un altro museo o complesso monumentale.'
        ]
      },
      {
        title: 'Cosa aspettarsi davvero',
        body: [
          'Oggi il luogo ha una dimensione fortemente commerciale e turistica. Proprio per questo conviene leggerlo con doppio sguardo: da un lato la funzione attuale, dall’altro la lunga continuità dei mercati nel centro di Firenze.',
          'Questa chiave lo rende più interessante di una semplice sosta di passaggio.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Mercato Vecchio', href: pathFor('it', 'storia/mercato-vecchio'), summary: 'La pagina storica che spiega perché il Porcellino conta tanto accanto a Piazza della Repubblica.' },
      { title: 'Ponte Vecchio', href: pathFor('it', 'dintorni/ponte-vecchio'), summary: 'Il proseguimento più naturale se vuoi continuare verso l’Arno.' }
    ],
    faq: [
      { q: 'Il Porcellino è utile anche se non voglio fare shopping?', a: 'Sì, perché aiuta comunque a leggere la tradizione commerciale del centro e il rapporto con l’area di Piazza della Repubblica.' },
      { q: 'È una tappa lunga?', a: 'Di solito no: funziona molto bene anche come deviazione breve dentro una passeggiata più ampia.' }
    ],
    sources: [
      { label: 'FeelFlorence · Mercato del Porcellino', href: porcellinoFeelHref },
      { label: 'Mercato del Porcellino', href: porcellinoOfficialHref },
      { label: 'Google Maps · piazza', href: mapsHref }
    ]
  },
  'dintorni/ponte-vecchio': {
    slug: 'dintorni/ponte-vecchio',
    title: 'Da Piazza della Repubblica a Ponte Vecchio: passeggiata verso l’Arno',
    description:
      'Come proseguire da Piazza della Repubblica a Ponte Vecchio, quando conviene farlo e cosa aspettarsi tra storia, botteghe e scorci verso l’Arno.',
    eyebrow: 'Verso l’Arno',
    headline: 'Ponte Vecchio',
    lead:
      'Ponte Vecchio è la continuazione più riconoscibile per chi vuole allungare la passeggiata da Piazza della Repubblica fino al fiume. È una chiusura molto forte per itinerari brevi, serali o fotografici.',
    updatedLabel: 'Scheda dintorni aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza di partenza',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('it', homeLabel('it')),
      { label: 'Dintorni', href: pathFor('it', 'dintorni') },
      { label: 'Ponte Vecchio', href: pathFor('it', 'dintorni/ponte-vecchio') }
    ],
    facts: [
      { label: 'Tempo a piedi', value: 'circa 7-10 minuti' },
      { label: 'Ideale per', value: 'passeggiata serale, fotografia, chiusura verso l’Arno' },
      { label: 'Tema', value: 'ponte storico, botteghe e asse verso il fiume' }
    ],
    sections: [
      {
        title: 'Perché funziona così bene da qui',
        body: [
          'Partendo da Piazza della Repubblica, Ponte Vecchio arriva al momento giusto: dopo una piazza di sosta e orientamento, il visitatore può proseguire verso un segno iconico forte e molto riconoscibile.',
          'Il percorso è abbastanza breve da restare leggero, ma abbastanza ricco da dare la sensazione di un vero sviluppo della passeggiata.'
        ]
      },
      {
        title: 'Cosa aspettarsi oltre l’icona',
        body: [
          'Ponte Vecchio non è solo il ponte da vedere una volta: è anche un punto di transizione fra centro civico, direttrice commerciale e rapporto con l’Arno.',
          'Per questo vale la pena pensarci come segmento finale di un itinerario e non solo come destinazione fotografica.'
        ]
      },
      {
        title: 'Quando inserirlo',
        body: [
          'Funziona molto bene nel tardo pomeriggio e la sera, ma anche nelle visite rapide in cui vuoi concludere con un’immagine forte di Firenze.',
          'Se hai poco tempo, spesso è meglio sceglierlo come ultima tappa dopo Signoria o Porcellino, invece di provarlo a combinare con troppe altre soste.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Piazza della Signoria', href: pathFor('it', 'dintorni/piazza-della-signoria'), summary: 'La tappa civica che conduce bene verso il ponte.' },
      { title: 'Itinerari', href: pathFor('it', 'itinerari'), summary: 'I percorsi che usano Ponte Vecchio come chiusura naturale della passeggiata.' }
    ],
    faq: [
      { q: 'Ponte Vecchio è troppo lontano da Piazza della Repubblica per una visita breve?', a: 'No: resta raggiungibile a piedi in pochi minuti ed è una delle estensioni più facili e più gratificanti della visita.' },
      { q: 'Meglio andarci di giorno o la sera?', a: 'Dipende dal tono della visita, ma la sera e il tardo pomeriggio lo rendono spesso un finale molto efficace.' }
    ],
    sources: [
      { label: 'FeelFlorence · Ponte Vecchio', href: ponteVecchioFeelHref },
      { label: 'FeelFlorence · Florence and its river', href: 'https://www.feelflorence.it/en/experiences-itineraries/one-bridge-next-florence-and-its-river' },
      { label: 'Google Maps · piazza', href: mapsHref }
    ]
  },
  'come-arrivare/da-piazza-della-signoria': {
    slug: 'come-arrivare/da-piazza-della-signoria',
    title: 'Da Piazza della Signoria a Piazza della Repubblica: percorso a piedi',
    description: 'Come andare da Piazza della Signoria a Piazza della Repubblica a piedi, passando dall’area di Orsanmichele e leggendo il centro civico di Firenze.',
    eyebrow: 'Dal cuore civico',
    headline: 'Da Piazza della Signoria a Piazza della Repubblica',
    lead: 'Questo è uno dei collegamenti più naturali nel centro di Firenze: dal cuore civico e scultoreo di Signoria si torna verso una piazza più aperta, adatta a orientarsi, fermarsi o cambiare direzione.',
    updatedLabel: 'Percorso aggiornato il 2 novembre 2026',
    mapLabel: 'Apri il punto arrivo',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('it', homeLabel('it')), { label: 'Come arrivare', href: pathFor('it', 'come-arrivare') }, { label: 'Da Piazza della Signoria', href: pathFor('it', 'come-arrivare/da-piazza-della-signoria') }],
    facts: [{ label: 'Distanza indicativa', value: 'circa 450 m' }, { label: 'Tempo a piedi', value: '5-7 minuti' }, { label: 'Lettura utile', value: 'passaggio da centro civico a piazza di orientamento' }],
    sections: [
      { title: 'Il collegamento più semplice', body: ['Il tragitto più leggibile passa dall’area di Orsanmichele e riporta verso la parte più aperta del centro. È un percorso breve, molto intuitivo e pieno di continuità urbana.', 'Per questo funziona bene sia come ritorno dopo una visita intensa a Signoria sia come passaggio verso una sosta o un cambio di programma.'] },
      { title: 'Quando ha più senso tornare in piazza', body: ['Tornare in Piazza della Repubblica ha senso quando vuoi riequilibrare la visita dopo una zona molto densa di simboli civici e scultura pubblica.', 'È anche una scelta utile se vuoi decidere con più calma se proseguire verso Duomo, caffè storici o Palazzo Strozzi.'] },
      { title: 'Come usarlo nella visita', body: ['Pensa a questo tratto come a un rientro intelligente, non come a un semplice trasferimento. La piazza di arrivo cambia il tono della passeggiata e spesso rende la visita più sostenibile.', 'Se sei in un itinerario breve, questo collegamento è uno dei più facili da integrare senza appesantire il percorso.'] }
    ],
    relatedLinks: [{ title: 'Piazza della Signoria', href: pathFor('it', 'dintorni/piazza-della-signoria'), summary: 'La pagina dedicata alla tappa di partenza e alle sue logiche di visita.' }, { title: 'Dintorni', href: pathFor('it', 'dintorni'), summary: 'Per decidere dove andare dopo il rientro in piazza.' }],
    faq: [{ q: 'Questo percorso è adatto anche a una visita breve?', a: 'Sì, perché è molto corto e permette di collegare due dei nodi più utili del centro senza perdere ritmo.' }, { q: 'Conviene fermarsi di nuovo in piazza dopo Signoria?', a: 'Spesso sì: la piazza funziona bene come punto di riequilibrio e di scelta della tappa successiva.' }],
    sources: [{ label: 'FeelFlorence · Piazza della Signoria', href: piazzaSignoriaFeelHref }, { label: 'Google Maps · piazza', href: mapsHref }]
  },
  'come-arrivare/dall-aeroporto-di-firenze': {
    slug: 'come-arrivare/dall-aeroporto-di-firenze',
    title: 'Dall’aeroporto di Firenze a Piazza della Repubblica',
    description: 'Come arrivare dall’aeroporto di Firenze a Piazza della Repubblica: tramvia, taxi, ultimo tratto a piedi e cosa controllare prima.',
    eyebrow: 'Aeroporto cittadino',
    headline: 'Dall’aeroporto di Firenze',
    lead: 'Dal piccolo aeroporto di Firenze la parte più importante non è solo raggiungere il centro, ma capire bene dove termina il trasporto e dove inizia l’ultimo tratto pedonale verso Piazza della Repubblica.',
    updatedLabel: 'Percorso aggiornato il 2 novembre 2026',
    mapLabel: 'Apri il punto arrivo',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('it', homeLabel('it')), { label: 'Come arrivare', href: pathFor('it', 'come-arrivare') }, { label: 'Dall’aeroporto di Firenze', href: pathFor('it', 'come-arrivare/dall-aeroporto-di-firenze') }],
    facts: [{ label: 'Tema chiave', value: 'trasporto urbano + ultimo tratto a piedi' }, { label: 'Scelta tipica', value: 'tramvia o taxi' }, { label: 'Da controllare', value: 'orari, fermate e traffico del giorno' }],
    sections: [
      { title: 'Prima raggiungi il centro, poi la piazza', body: ['L’errore più comune è pensare a Piazza della Repubblica come destinazione diretta già dall’aeroporto. In pratica conviene prima puntare a un accesso comodo al centro e poi completare l’arrivo a piedi.', 'Questo vale sia per la tramvia sia per taxi o transfer.'] },
      { title: 'Quando scegliere tramvia o taxi', body: ['La tramvia è spesso la scelta più lineare per chi vuole un trasferimento urbano prevedibile. Il taxi può avere più senso con bagagli, orari scomodi o necessità di ridurre cambi e attese.', 'In entrambi i casi, gli ultimi minuti verso la piazza restano quasi sempre pedonali.'] },
      { title: 'Cosa controllare prima di partire', body: ['Orari reali, eventuali interruzioni, traffico, meteo e carico bagagli influenzano molto più del previsto la qualità del trasferimento.', 'Per una giornata semplice, è meglio decidere in anticipo se vuoi privilegiare costo, linearità o comfort.'] }
    ],
    relatedLinks: [{ title: 'Come arrivare', href: pathFor('it', 'come-arrivare'), summary: 'La panoramica generale su mappa, indirizzo e ultimi accessi al centro.' }, { title: 'Da Santa Maria Novella', href: pathFor('it', 'come-arrivare/da-santa-maria-novella'), summary: 'Utile se il tuo trasferimento ti porta prima nella zona della stazione.' }],
    faq: [{ q: 'Dall’aeroporto si arriva direttamente davanti alla piazza?', a: 'In genere no: la logica più realistica è arrivare nel centro e completare l’ultimo tratto a piedi.' }, { q: 'Qual è la scelta più semplice con bagagli?', a: 'Spesso taxi o transfer, ma dipende dall’orario e da quanto vuoi ridurre attese e cambi.' }],
    sources: [{ label: 'Aeroporto di Firenze', href: florenceAirportHref }, { label: 'Tramvia di Firenze', href: tramviaHref }, { label: 'Google Maps · piazza', href: mapsHref }]
  },
  'come-arrivare/dall-aeroporto-di-pisa': {
    slug: 'come-arrivare/dall-aeroporto-di-pisa',
    title: 'Dall’aeroporto di Pisa a Piazza della Repubblica Firenze',
    description: 'Come organizzare il trasferimento dall’aeroporto di Pisa a Firenze prima dell’ultimo arrivo a Piazza della Repubblica.',
    eyebrow: 'Trasferimento più lungo',
    headline: 'Dall’aeroporto di Pisa',
    lead: 'Arrivare a Piazza della Repubblica partendo da Pisa richiede due decisioni separate: prima il collegamento verso Firenze, poi il modo migliore per entrare nel centro storico e raggiungere la piazza.',
    updatedLabel: 'Percorso aggiornato il 2 novembre 2026',
    mapLabel: 'Apri il punto arrivo',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('it', homeLabel('it')), { label: 'Come arrivare', href: pathFor('it', 'come-arrivare') }, { label: 'Dall’aeroporto di Pisa', href: pathFor('it', 'come-arrivare/dall-aeroporto-di-pisa') }],
    facts: [{ label: 'Tema chiave', value: 'trasferimento interurbano + ultimo accesso al centro' }, { label: 'Punto di snodo tipico', value: 'zona Santa Maria Novella' }, { label: 'Da controllare', value: 'tempi, coincidenze e margine di ritardo' }],
    sections: [
      { title: 'La vera struttura del viaggio', body: ['Da Pisa non stai organizzando un semplice spostamento urbano, ma un trasferimento in due fasi. Prima devi arrivare bene a Firenze; solo dopo ha senso ragionare su Piazza della Repubblica.', 'Separare mentalmente queste due fasi rende tutto più chiaro.'] },
      { title: 'Perché Santa Maria Novella conta spesso', body: ['Molti itinerari da Pisa si ricompongono intorno all’area di Santa Maria Novella. Da lì, il percorso verso la piazza diventa molto più semplice da leggere anche per chi arriva con bagagli.', 'Per questo la guida da SMN resta spesso il miglior secondo passaggio.'] },
      { title: 'Come evitare stress inutili', body: ['Con arrivi da Pisa conta molto avere margine: coincidenze, ritardi e stanchezza del viaggio incidono più che in un normale spostamento cittadino.', 'Se la giornata è lunga, conviene privilegiare un accesso lineare al centro e rinunciare a combinazioni troppo tese.'] }
    ],
    relatedLinks: [{ title: 'Da Santa Maria Novella', href: pathFor('it', 'come-arrivare/da-santa-maria-novella'), summary: 'Il passaggio finale più utile se arrivi nella zona della stazione.' }, { title: 'Itinerari', href: pathFor('it', 'itinerari'), summary: 'Per scegliere un formato di visita realistico dopo un trasferimento lungo.' }],
    faq: [{ q: 'Ha senso puntare direttamente alla piazza da Pisa senza passare dalla stazione?', a: 'Di solito no: spesso è più semplice pensare prima al miglior arrivo a Firenze e solo dopo all’ultimo tratto nel centro.' }, { q: 'Questo trasferimento è adatto a una visita molto breve?', a: 'Solo se la logistica della giornata è davvero favorevole. In molti casi conviene restare su un programma essenziale.' }],
    sources: [{ label: 'Pisa Airport', href: pisaAirportHref }, { label: 'Aeroporto di Firenze', href: florenceAirportHref }, { label: 'Google Maps · piazza', href: mapsHref }]
  },
  accessibilita: {
    slug: 'accessibilita',
    title: 'Accessibilità a Piazza della Repubblica Firenze',
    description: 'Guida all’accessibilità di Piazza della Repubblica: superfici, ruote, passeggini, pause e come preparare una visita più semplice nel centro di Firenze.',
    eyebrow: 'Visita più semplice',
    headline: 'Accessibilità e percorso comodo',
    lead: 'Piazza della Repubblica può essere un buon punto del centro anche per visite con mobilità ridotta, ruote o passeggini, ma la comodità dipende molto da come prepari l’arrivo e da quanto vuoi comprimere il resto dell’itinerario.',
    updatedLabel: 'Scheda pratica aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('it', homeLabel('it')), { label: 'Accessibilità', href: pathFor('it', 'accessibilita') }],
    facts: [{ label: 'Tema chiave', value: 'spazio relativamente leggibile nel centro storico' }, { label: 'Ideale per', value: 'passeggini, ruote, soste brevi e pause' }, { label: 'Da valutare', value: 'superfici, folla e lunghezza totale del giro' }],
    sections: [
      { title: 'Perché la piazza aiuta', body: ['Rispetto a molte strade del centro più compresse, la piazza offre uno spazio più aperto e più facile da leggere. Questo aiuta non solo l’orientamento, ma anche la possibilità di fermarsi e ricalibrare il ritmo.', 'Per molte persone il vero vantaggio è proprio questa elasticità.'] },
      { title: 'Cosa può complicare la visita', body: ['Nel centro storico contano superfici, affollamento, deviazioni e lunghezza complessiva del percorso. Anche una piazza apparentemente semplice può diventare faticosa se la visita è costruita con troppe estensioni consecutive.', 'Per questo ha senso progettare un percorso più corto ma meglio leggibile.'] },
      { title: 'Come preparare una visita più comoda', body: ['La preparazione migliore consiste nel separare arrivo, sosta e al massimo una sola estensione vicina. In questo modo la piazza diventa una base pratica e non un passaggio obbligato dentro un giro troppo fitto.', 'Con ruote o mobilità ridotta, la regola più utile è lasciare margine e non rincorrere troppe tappe.'] }
    ],
    relatedLinks: [{ title: 'Come arrivare', href: pathFor('it', 'come-arrivare'), summary: 'Per scegliere l’accesso al centro più semplice prima della visita.' }, { title: 'Con bambini', href: pathFor('it', 'itinerari/con-bambini'), summary: 'Molte logiche di pausa e flessibilità sono utili anche per passeggini o ruote.' }],
    faq: [{ q: 'Piazza della Repubblica è più semplice di altre aree del centro?', a: 'Spesso sì, soprattutto come punto di orientamento e sosta, ma la comodità dipende anche dal resto del percorso che costruisci intorno.' }, { q: 'Conviene abbinarla a molte altre tappe nello stesso giro?', a: 'Di solito no: è meglio usarla come base e aggiungere solo un’estensione vicina davvero necessaria.' }],
    sources: [{ label: 'Comune di Firenze', href: accessibilityComuneHref }, { label: 'Google Maps · piazza', href: mapsHref }]
  },
  'giostra-bambini': {
    slug: 'giostra-bambini',
    title: 'La giostra di Piazza della Repubblica: come inserirla in visita',
    description: 'Guida alla giostra di Piazza della Repubblica: quando usarla come pausa con bambini, cosa aspettarsi e come non sbilanciare la visita.',
    eyebrow: 'Pausa famigliare',
    headline: 'La giostra senza farne tutta la visita',
    lead: 'La giostra è uno degli elementi più riconoscibili della piazza per chi visita Firenze con bambini, ma funziona meglio come pausa dentro la visita che come destinazione separata.',
    updatedLabel: 'Scheda pratica aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('it', homeLabel('it')), { label: 'Giostra bambini', href: pathFor('it', 'giostra-bambini') }],
    facts: [{ label: 'Ideale per', value: 'famiglie con bambini piccoli' }, { label: 'Uso migliore', value: 'pausa breve dentro un giro più corto' }, { label: 'Da controllare', value: 'orari reali, affollamento e meteo' }],
    sections: [
      { title: 'Perché piace così tanto', body: ['Dentro una piazza storica molto centrale, la giostra introduce un elemento leggero e immediato che i bambini riconoscono subito. Questo può abbassare la tensione di una visita altrimenti troppo adulta o troppo lunga.', 'Per molte famiglie, il valore è proprio questo riequilibrio.'] },
      { title: 'Come usarla bene', body: ['La giostra funziona al meglio come pausa breve tra arrivo, orientamento e una sola eventuale estensione vicina.', 'Se diventa il pretesto per aggiungere troppe altre tappe nella stessa uscita, perde il suo beneficio pratico.'] },
      { title: 'Cosa controllare prima', body: ['Con bambini contano sempre condizioni reali del momento: meteo, fila, energia del gruppo e tempi disponibili.', 'Più che pianificarla come tappa rigida, conviene tenerla come opzione positiva se la giornata lo permette.'] }
    ],
    relatedLinks: [{ title: 'Con bambini', href: pathFor('it', 'itinerari/con-bambini'), summary: 'La pagina più utile per costruire una visita famigliare completa ma sostenibile.' }, { title: 'Accessibilità', href: pathFor('it', 'accessibilita'), summary: 'Per chi si muove anche con passeggino e vuole un giro più semplice.' }],
    faq: [{ q: 'Vale la pena andare in piazza solo per la giostra?', a: 'Di solito no: funziona meglio come parte di una visita breve e flessibile al centro.' }, { q: 'Con bambini è meglio fermarsi qui o provare a vedere subito altri monumenti?', a: 'Spesso è meglio usare la giostra e la piazza per capire il ritmo del gruppo prima di decidere se allungare il percorso.' }],
    sources: [{ label: 'Google Maps · piazza', href: mapsHref }, { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref }]
  },
  'caffe-storici/gilli': {
    slug: 'caffe-storici/gilli',
    title: 'Caffè Gilli in Piazza della Repubblica: quando sceglierlo',
    description: 'Guida a Caffè Gilli in Piazza della Repubblica: storia, pasticceria, momento migliore della giornata e come inserirlo nella visita.',
    eyebrow: 'Scheda singolo caffè',
    headline: 'Caffè Gilli',
    lead: 'Gilli è spesso il nome che i visitatori associano più rapidamente alla piazza: ha senso soprattutto quando vuoi unire storia del luogo, pasticceria e una pausa che resti molto vicina al centro della visita.',
    updatedLabel: 'Scheda aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('it', homeLabel('it')), { label: 'Caffè storici', href: pathFor('it', 'caffe-storici') }, { label: 'Gilli', href: pathFor('it', 'caffe-storici/gilli') }],
    facts: [{ label: 'Uso migliore', value: 'colazione, dolce, pausa storica' }, { label: 'Posizione', value: 'direttamente sulla piazza' }, { label: 'Perché sceglierlo', value: 'continuità tra rito del caffè e scena urbana' }],
    sections: [
      { title: 'Quando ha più senso', body: ['Gilli ha molto senso al mattino o nel primo pomeriggio, quando vuoi una sosta che tenga insieme tradizione del caffè, dolci e lettura della piazza.', 'È meno una scelta “strategica” e più una scelta di atmosfera immediatamente riconoscibile.'] },
      { title: 'Cosa aspettarsi dalla sosta', body: ['Più che cercare un’esperienza astrattamente migliore delle altre, qui conviene capire se desideri proprio il tipo di continuità che Gilli offre fra piazza, vetrina, pasticceria e rituale.', 'Per molti visitatori è questo l’elemento decisivo.'] },
      { title: 'Cosa verificare sempre', body: ['Orari, posti disponibili, servizio, menu e prezzi vanno controllati direttamente sui canali del locale prima della visita.', 'La guida aiuta a orientarsi, ma non sostituisce informazioni e condizioni reali del giorno.'] }
    ],
    relatedLinks: [{ title: 'Caffè storici', href: pathFor('it', 'caffe-storici'), summary: 'Il confronto neutrale con Paszkowski e Giubbe Rosse.' }, { title: 'Colazione in piazza', href: pathFor('it', 'colazione-in-piazza'), summary: 'Per capire se Gilli è davvero la scelta giusta per il tuo momento della giornata.' }],
    faq: [{ q: 'Gilli è il caffè più adatto per la colazione?', a: 'Spesso sì, soprattutto se vuoi dare peso alla pasticceria e alla dimensione storica della sosta.' }, { q: 'Vale la pena anche senza sedersi a lungo?', a: 'Sì, se vuoi soprattutto leggere l’atmosfera della piazza attraverso uno dei suoi nomi più rappresentativi.' }],
    sources: [{ label: 'Google Maps · piazza', href: mapsHref }, { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref }]
  },
  'caffe-storici/paszkowski': {
    slug: 'caffe-storici/paszkowski',
    title: 'Paszkowski in Piazza della Repubblica: pausa più distesa e serale',
    description: 'Guida a Paszkowski in Piazza della Repubblica: atmosfera, momento migliore e come inserirlo in un giro più lento nel centro.',
    eyebrow: 'Scheda singolo caffè',
    headline: 'Paszkowski',
    lead: 'Paszkowski è il nome che ha più senso quando la pausa non deve essere solo rapida: funziona bene per chi cerca una sosta più distesa, un tardo pomeriggio in piazza o un tono un po’ più serale.',
    updatedLabel: 'Scheda aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('it', homeLabel('it')), { label: 'Caffè storici', href: pathFor('it', 'caffe-storici') }, { label: 'Paszkowski', href: pathFor('it', 'caffe-storici/paszkowski') }],
    facts: [{ label: 'Uso migliore', value: 'pausa lunga, tardo pomeriggio, atmosfera' }, { label: 'Posizione', value: 'sulla piazza' }, { label: 'Perché sceglierlo', value: 'ritmo più lento e più da soggiorno' }],
    sections: [
      { title: 'Quando è la scelta giusta', body: ['Paszkowski entra bene in visita quando non stai semplicemente attraversando la piazza, ma vuoi starci un po’ dentro. Il tardo pomeriggio è spesso il momento che gli rende più giustizia.', 'È meno una sosta tecnica e più una scelta di ritmo.'] },
      { title: 'Che tipo di pausa suggerisce', body: ['Qui la pausa ha senso se ti interessa sentire la piazza come soggiorno, non solo come nodo di passaggio. Questo lo rende particolarmente adatto a giri serali o più lenti.', 'Se hai pochissimo tempo, potresti preferire un’altra soluzione.'] },
      { title: 'Cosa controllare prima', body: ['Come per ogni caffè storico, condizioni reali, disponibilità e servizio vanno verificati direttamente.', 'La guida ti aiuta soprattutto a capire se Paszkowski è coerente con il tuo momento della giornata.'] }
    ],
    relatedLinks: [{ title: 'Aperitivo in piazza', href: pathFor('it', 'aperitivo-in-piazza'), summary: 'La pagina più utile se stai scegliendo una sosta nel tardo pomeriggio.' }, { title: 'Fotografia e sera', href: pathFor('it', 'itinerari/fotografia-e-sera'), summary: 'Per inserire Paszkowski dentro una passeggiata serale più lenta.' }],
    faq: [{ q: 'Paszkowski è più adatto la sera che al mattino?', a: 'Spesso sì, perché rende bene quando la visita rallenta e la piazza diventa più atmosfera che orientamento.' }, { q: 'Ha senso per una sosta rapida?', a: 'Può averlo, ma di solito il suo valore emerge meglio in pause meno affrettate.' }],
    sources: [{ label: 'Google Maps · piazza', href: mapsHref }, { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref }]
  },
  'caffe-storici/giubbe-rosse': {
    slug: 'caffe-storici/giubbe-rosse',
    title: 'Giubbe Rosse in Piazza della Repubblica: il lato letterario della piazza',
    description: 'Guida a Giubbe Rosse in Piazza della Repubblica: memoria letteraria, identità culturale e momento migliore per fermarsi.',
    eyebrow: 'Scheda singolo caffè',
    headline: 'Giubbe Rosse',
    lead: 'Giubbe Rosse interessa soprattutto chi vuole che la pausa in piazza abbia un sapore più culturale e letterario. Qui la scelta non è solo gastronomica o pratica, ma anche narrativa.',
    updatedLabel: 'Scheda aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('it', homeLabel('it')), { label: 'Caffè storici', href: pathFor('it', 'caffe-storici') }, { label: 'Giubbe Rosse', href: pathFor('it', 'caffe-storici/giubbe-rosse') }],
    facts: [{ label: 'Uso migliore', value: 'curiosità letteraria, pausa culturale' }, { label: 'Posizione', value: 'direttamente sulla piazza' }, { label: 'Perché sceglierlo', value: 'memoria di sociabilità e modernità culturale' }],
    sections: [
      { title: 'Quando sceglierlo davvero', body: ['Giubbe Rosse ha più senso quando il tuo interesse per la piazza non è solo pratico ma culturale. È la scelta giusta se vuoi sentire la continuità tra luogo, memoria letteraria e identità urbana.', 'Questa è la sua vera differenza rispetto agli altri due grandi nomi.'] },
      { title: 'Che tipo di sosta suggerisce', body: ['Qui la sosta diventa facilmente parte del racconto della piazza. Per questo funziona bene anche senza una lunga permanenza, se il tuo obiettivo è leggere il luogo con più profondità.', 'È meno una scelta di servizio e più una scelta di significato.'] },
      { title: 'Cosa verificare prima', body: ['Come sempre, orari, servizio e condizioni reali vanno confermati direttamente.', 'La pagina serve soprattutto a chiarire perché Giubbe Rosse parla a un certo tipo di visitatore più che a un altro.'] }
    ],
    relatedLinks: [{ title: 'Caffè letterari', href: pathFor('it', 'storia/caffe-letterari-futurismo'), summary: 'La cornice storica più utile per capire questo luogo.' }, { title: 'Caffè storici', href: pathFor('it', 'caffe-storici'), summary: 'Il confronto completo con Gilli e Paszkowski.' }],
    faq: [{ q: 'Giubbe Rosse è la scelta migliore per chi ama la storia culturale della piazza?', a: 'Spesso sì, perché è il nome che più chiaramente attiva la lettura letteraria e intellettuale del luogo.' }, { q: 'Serve fermarsi a lungo per apprezzarlo?', a: 'Non necessariamente: anche una sosta breve può bastare se il tuo interesse è soprattutto culturale.' }],
    sources: [{ label: 'Google Maps · piazza', href: mapsHref }, { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref }]
  },
  'colazione-in-piazza': {
    slug: 'colazione-in-piazza',
    title: 'Colazione in Piazza della Repubblica Firenze: quando fermarsi',
    description: 'Come scegliere una colazione in Piazza della Repubblica: pausa rapida o sosta storica, ritmo della visita e differenza tra fermarsi o proseguire.',
    eyebrow: 'Mattina in piazza',
    headline: 'Colazione in Piazza della Repubblica',
    lead: 'La colazione in piazza ha senso quando il mattino deve aprire bene la visita, non rallentarla troppo. La decisione più importante non è solo dove fermarti, ma se fermarti davvero in quel momento.',
    updatedLabel: 'Scheda pratica aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('it', homeLabel('it')), { label: 'Colazione in piazza', href: pathFor('it', 'colazione-in-piazza') }],
    facts: [{ label: 'Momento', value: 'mattina' }, { label: 'Scelta chiave', value: 'pausa breve o inizio più rituale' }, { label: 'Ideale per', value: 'chi vuole partire con calma senza perdere il centro' }],
    sections: [
      { title: 'Quando fermarsi conviene davvero', body: ['Ha senso fare colazione in piazza se la sosta ti aiuta a entrare nella visita con un ritmo giusto. Se invece hai già una mattina molto piena, potrebbe essere meglio spostare la pausa.', 'La scelta migliore dipende più dal ritmo che dal nome del locale.'] },
      { title: 'Sosta rapida o caffè storico', body: ['La differenza principale è tra una colazione funzionale e una colazione che vuoi sentire come parte del racconto della piazza.', 'Nel primo caso conviene essere veloci; nel secondo ha senso scegliere un luogo storico e concederti qualche minuto in più.'] },
      { title: 'Come non sbilanciare la mattina', body: ['Il rischio più comune è allungare troppo la pausa quando la giornata dovrebbe ancora costruirsi. La colazione migliore è quella che apre il percorso invece di mangiarselo.', 'Per questo, dopo la sosta, conviene scegliere subito una sola direzione chiara.'] }
    ],
    relatedLinks: [{ title: 'Gilli', href: pathFor('it', 'caffe-storici/gilli'), summary: 'La scelta più coerente se vuoi dare peso a pasticceria e rito della colazione.' }, { title: '30 minuti', href: pathFor('it', 'itinerari/30-minuti'), summary: 'Per capire quando il mattino va tenuto breve e leggibile.' }],
    faq: [{ q: 'Conviene fare colazione in piazza o prima di arrivare?', a: 'Dipende dal ritmo della mattina. In piazza ha senso se vuoi che la pausa faccia già parte della visita.' }, { q: 'La colazione qui è più pratica o più atmosferica?', a: 'Può essere entrambe, ma conviene decidere in anticipo quale delle due cose ti serve davvero.' }],
    sources: [{ label: 'Google Maps · piazza', href: mapsHref }, { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref }]
  },
  'aperitivo-in-piazza': {
    slug: 'aperitivo-in-piazza',
    title: 'Aperitivo in Piazza della Repubblica Firenze: quando ha senso',
    description: 'Come scegliere un aperitivo in Piazza della Repubblica: tardo pomeriggio, atmosfera, pausa prima della sera e rapporto con il resto della passeggiata.',
    eyebrow: 'Tardo pomeriggio',
    headline: 'Aperitivo in Piazza della Repubblica',
    lead: 'L’aperitivo in piazza ha senso quando la visita deve rallentare e cambiare tono. Non è la stessa cosa di una pausa qualsiasi: è una scelta di atmosfera, ritmo e chiusura della giornata.',
    updatedLabel: 'Scheda pratica aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('it', homeLabel('it')), { label: 'Aperitivo in piazza', href: pathFor('it', 'aperitivo-in-piazza') }],
    facts: [{ label: 'Momento', value: 'tardo pomeriggio e prima sera' }, { label: 'Ideale per', value: 'chi vuole rallentare la visita' }, { label: 'Scelta chiave', value: 'fermarsi davvero o usare la piazza come passaggio verso la sera' }],
    sections: [
      { title: 'Quando vale la pena fermarsi', body: ['L’aperitivo ha senso se la piazza è già diventata parte del tuo ritmo e non solo un luogo attraversato. Se sei ancora dentro una corsa fra tappe, spesso è meglio rimandare la sosta.', 'Qui conta il momento della giornata più del singolo locale.'] },
      { title: 'Che tipo di atmosfera cercare', body: ['Il tardo pomeriggio in piazza funziona quando vuoi osservare la trasformazione della luce, dei flussi e dell’atmosfera urbana.', 'È una scelta più vicina alla passeggiata serale che al semplice consumo di una bevanda.'] },
      { title: 'Come chiudere dopo', body: ['Dopo un aperitivo, di solito conviene fare poco ma bene: restare ancora in piazza, andare verso Signoria oppure allungare verso Ponte Vecchio.', 'Provare ad aggiungere troppe altre tappe spesso rovina proprio quello che l’aperitivo dovrebbe dare: un cambio di tono.'] }
    ],
    relatedLinks: [{ title: 'Paszkowski', href: pathFor('it', 'caffe-storici/paszkowski'), summary: 'La scheda più coerente se stai pensando a una pausa più lunga e più serale.' }, { title: 'Fotografia e sera', href: pathFor('it', 'itinerari/fotografia-e-sera'), summary: 'Per inserire l’aperitivo dentro una passeggiata più lenta verso la sera.' }],
    faq: [{ q: 'L’aperitivo in piazza è una buona idea per concludere la visita?', a: 'Spesso sì, soprattutto se vuoi cambiare ritmo e trasformare il centro in un’esperienza più atmosferica.' }, { q: 'Meglio fermarsi o continuare subito verso Ponte Vecchio?', a: 'Dipende dal momento: se la piazza sta già funzionando bene, fermarsi può essere la scelta più sensata.' }],
    sources: [{ label: 'Google Maps · piazza', href: mapsHref }, { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref }]
  },
  'street-food-vicino': {
    slug: 'street-food-vicino',
    title: 'Street food vicino a Piazza della Repubblica Firenze',
    description: 'Dove cercare street food vicino a Piazza della Repubblica: pausa rapida, percorso breve e come inserirla senza rompere la passeggiata nel centro.',
    eyebrow: 'Pausa veloce',
    headline: 'Street food vicino alla piazza',
    lead: 'Lo street food vicino a Piazza della Repubblica ha senso quando ti serve una pausa rapida, meno formale e più mobile, senza trasformare il centro in una lunga ricerca di tavoli o prenotazioni.',
    updatedLabel: 'Scheda pratica aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('it', homeLabel('it')), { label: 'Street food vicino', href: pathFor('it', 'street-food-vicino') }],
    facts: [{ label: 'Uso migliore', value: 'pranzo veloce o pausa informale' }, { label: 'Ideale per', value: 'visitatori in movimento' }, { label: 'Regola', value: 'restare su una deviazione breve' }],
    sections: [
      { title: 'Quando conviene davvero', body: ['Lo street food funziona quando la sosta deve essere rapida e il centro resta ancora il protagonista della giornata.', 'Se invece vuoi rallentare, osservare la piazza o trasformare la pausa in parte dell’esperienza, un caffè storico o un locale seduto hanno più senso.'] },
      { title: 'Come non perdere il ritmo', body: ['La pausa migliore è quella che richiede una deviazione breve e ti permette di rientrare facilmente nella passeggiata. In quest’area del centro è importante non trasformare la fame in una dispersione di percorso.', 'Per questo conta più la logica del giro che il nome di un singolo punto.'] },
      { title: 'Dove porta dopo', body: ['Dopo una pausa veloce, di solito conviene proseguire verso Porcellino, Signoria o Ponte Vecchio, cioè su direttrici che reggono bene anche un ritmo informale.', 'È una soluzione molto utile nei giri più brevi o nelle giornate cariche.'] }
    ],
    relatedLinks: [{ title: 'Ristoranti vicino', href: pathFor('it', 'ristoranti-vicino'), summary: 'Per capire quando una sosta seduta ha più senso di una pausa veloce.' }, { title: 'Mercato del Porcellino', href: pathFor('it', 'dintorni/mercato-del-porcellino'), summary: 'Il proseguimento più naturale se vuoi tenere il tono commerciale e informale della passeggiata.' }],
    faq: [{ q: 'Lo street food è una buona idea in questa zona?', a: 'Sì, se ti serve una pausa breve e funzionale che non rallenti troppo il resto della visita.' }, { q: 'Meglio street food o aperitivo?', a: 'Dipende dal momento della giornata: street food per continuare a muoverti, aperitivo per rallentare davvero.' }],
    sources: [{ label: 'Google Maps · piazza', href: mapsHref }, { label: 'Mercato del Porcellino', href: porcellinoOfficialHref }]
  },
  'dintorni/vie-shopping-storiche': {
    slug: 'dintorni/vie-shopping-storiche',
    title: 'Vie dello shopping storico vicino a Piazza della Repubblica',
    description: 'Via dei Calzaiuoli e Via Tornabuoni partendo da Piazza della Repubblica: shopping, passeggiata urbana e quando inserirle nella visita.',
    eyebrow: 'Passeggiata urbana',
    headline: 'Le vie dello shopping storico',
    lead: 'Le vie dello shopping vicino a Piazza della Repubblica non servono solo a comprare: aiutano anche a leggere il centro di Firenze come spazio commerciale, rappresentativo e molto vissuto.',
    updatedLabel: 'Scheda dintorni aggiornata il 2 novembre 2026',
    mapLabel: 'Apri la piazza di partenza',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('it', homeLabel('it')), { label: 'Dintorni', href: pathFor('it', 'dintorni') }, { label: 'Vie dello shopping storico', href: pathFor('it', 'dintorni/vie-shopping-storiche') }],
    facts: [{ label: 'Vie chiave', value: 'Via dei Calzaiuoli e Via Tornabuoni' }, { label: 'Ideale per', value: 'passeggiata urbana, osservazione, shopping leggero' }, { label: 'Quando sceglierle', value: 'quando vuoi una tappa meno monumentale e più di città vissuta' }],
    sections: [
      { title: 'Due logiche diverse di passeggiata', body: ['Via dei Calzaiuoli ha più senso come asse di collegamento vivo, diretto e molto leggibile fra grandi poli del centro. Via Tornabuoni tende invece a parlare di rappresentazione urbana, eleganza e ritmo più lento.', 'Scegliere una o l’altra cambia davvero il tono della passeggiata.'] },
      { title: 'Quando inserirle', body: ['Queste vie funzionano bene quando non vuoi aggiungere un altro monumento, ma una parte di città. Sono particolarmente utili nelle mezze giornate leggere, nei giri serali o come passaggio fra due tappe principali.', 'In questo senso, Piazza della Repubblica è un ottimo punto di partenza.'] },
      { title: 'Cosa non aspettarsi', body: ['Non conviene usarle se il tuo obiettivo è solo “spuntare attrazioni”. Qui il valore è nel tessuto urbano, nella continuità commerciale e nel modo in cui il centro si lascia attraversare.', 'Se cerchi soprattutto un contenuto storico-artistico concentrato, altre tappe sono più forti.'] }
    ],
    relatedLinks: [{ title: 'Dintorni', href: pathFor('it', 'dintorni'), summary: 'La panoramica completa dei luoghi vicini da confrontare con queste vie.' }, { title: 'Mercato del Porcellino', href: pathFor('it', 'dintorni/mercato-del-porcellino'), summary: 'L’altra faccia della Firenze commerciale, più popolare e più breve.' }],
    faq: [{ q: 'Queste vie hanno senso anche senza fare acquisti?', a: 'Sì, perché servono soprattutto a leggere il centro come spazio commerciale e urbano, non solo come area di shopping.' }, { q: 'Meglio Via dei Calzaiuoli o Via Tornabuoni?', a: 'Dipende dal tono che cerchi: la prima è più di flusso e collegamento, la seconda più elegante e distesa.' }],
    sources: [{ label: 'FeelFlorence · Shopping in Florence', href: shoppingFeelHref }, { label: 'Google Maps · piazza', href: mapsHref }]
  }
};

const enPages: Record<string, SectionPageData> = {
  'come-arrivare': {
    slug: 'come-arrivare',
    title: 'How to get to Piazza della Repubblica Florence: map and directions',
    description:
      'Map, address, coordinates and directions for reaching Piazza della Repubblica in Florence from the station, the Duomo, the tramway and the airports.',
    eyebrow: 'Map and transport',
    headline: 'How to get to Piazza della Repubblica',
    lead:
      'This page brings together the correct map point, the official address and the most practical ways to reach the square on foot, by public transport or with a final walk from a parking area.',
    updatedLabel: 'Updated with the SEO rollout on 2 November 2026',
    mapLabel: 'Open map',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Getting there', href: pathFor('en', 'come-arrivare') }
    ],
    facts: [
      { label: 'Address', value: 'Piazza della Repubblica, 50123 Firenze FI' },
      { label: 'Coordinates', value: '43.7714263, 11.254019' },
      { label: 'Plus code', value: 'Q7C3+HJ, Florence' }
    ],
    sections: [
      {
        title: 'Use the right map point',
        body: [
          'For navigation and Google Maps it is safest to use “Piazza della Repubblica, 50123 Firenze” or the direct map link from this guide. The generic search “Piazza della Repubblica” can lead to other Italian cities.',
          'The square sits in the middle of the historic centre, so the final minutes are usually on foot even when you arrive by tramway, taxi or bus.'
        ]
      },
      {
        title: 'Walking through the centre',
        body: [
          'The easiest pedestrian approaches are from Santa Maria Novella station and from the Duomo. Both follow very natural routes through the centre and use via Roma, via degli Strozzi and the Arcone as clear landmarks.',
          'The dedicated pages below separate the station walk from the shorter Duomo walk so the answer stays practical.'
        ]
      },
      {
        title: 'Public transport and the last stretch',
        body: [
          'If you want to get as close as possible without driving in, the best method is to check the current position of urban buses, tramway services and diversions first, then complete the final stretch on foot.',
          'The square should not be treated as a vehicle endpoint. It works better as a pedestrian arrival point inside central Florence.'
        ],
        bullets: [
          'Urban buses: check lines and diversions on Autolinee Toscane.',
          'Tramway: useful for reaching the centre before walking the final stretch.',
          'Taxi or drop-off: always confirm a permitted drop-off point outside restricted access.'
        ]
      },
      {
        title: 'Cars, the ZTL and the final approach',
        body: [
          'If you arrive by car, separate two decisions: where you can legally stop and how to finish the final stretch. Driving straight towards the square without checking the ZTL is rarely the best choice.',
          'That is why this guide keeps a separate parking and ZTL page focused on the checks that matter before setting the navigator.'
        ],
        note:
          'Walking times shown in related pages are editorial estimates for orientation, not live navigation timings.'
      }
    ],
    childLinks: [
      {
        title: 'From Santa Maria Novella',
        href: pathFor('en', 'come-arrivare/da-santa-maria-novella'),
        summary: 'Station exit, walking axis and luggage notes for the most common approach.'
      },
      {
        title: 'From the Duomo',
        href: pathFor('en', 'come-arrivare/dal-duomo'),
        summary: 'The quickest central walk via via Roma.'
      },
      {
        title: 'Parking and ZTL',
        href: pathFor('en', 'parcheggi-ztl'),
        summary: 'What to check before trying to arrive by car in central Florence.'
      },
      {
        title: 'From Piazza della Signoria',
        href: pathFor('en', 'come-arrivare/da-piazza-della-signoria'),
        summary: 'The civic walk back through the Orsanmichele area towards the square.'
      },
      {
        title: 'From Florence airport',
        href: pathFor('en', 'come-arrivare/dall-aeroporto-di-firenze'),
        summary: 'The simplest airport approach before the final stretch into the centre.'
      },
      {
        title: 'From Pisa airport',
        href: pathFor('en', 'come-arrivare/dall-aeroporto-di-pisa'),
        summary: 'The longer intercity transfer before the final arrival in Piazza della Repubblica.'
      },
      {
        title: 'Accessibility',
        href: pathFor('en', 'accessibilita'),
        summary: 'Surfaces, pauses and the gentlest route for wheels, strollers or reduced mobility.'
      },
      {
        title: 'Children’s carousel',
        href: pathFor('en', 'giostra-bambini'),
        summary: 'How to use the carousel as a family pause inside a central Florence visit.'
      }
    ],
    relatedLinks: [
      {
        title: 'Nearby sights',
        href: pathFor('en', 'dintorni'),
        summary: 'Where to continue once you reach the square.'
      },
      {
        title: 'Walking itineraries',
        href: pathFor('en', 'itinerari'),
        summary: '30-minute, half-day and evening routes starting from the square.'
      }
    ],
    faq: [
      {
        q: 'What is the correct address for the navigator?',
        a: 'The clearest reference is “Piazza della Repubblica, 50123 Firenze FI, Italy”, with coordinates 43.7714263, 11.254019.'
      },
      {
        q: 'Should I drive directly to the square?',
        a: 'Not as a vehicle destination. It is safer to separate the parking decision from the final walking route because of central restrictions.'
      },
      {
        q: 'What is the simplest walking approach?',
        a: 'For many visitors the easiest approach begins at Santa Maria Novella station; if you are already in the centre, the Duomo route is the shortest.'
      }
    ],
    sources: [
      { label: 'Google Maps · map point', href: mapsHref },
      { label: 'Autolinee Toscane', href: autolineeHref },
      { label: 'Florence tramway', href: tramviaHref },
      { label: 'FeelFlorence · place page', href: feelFlorencePlaceHref },
      { label: 'Florence airport', href: florenceAirportHref }
    ]
  },
  'come-arrivare/da-santa-maria-novella': {
    slug: 'come-arrivare/da-santa-maria-novella',
    title: 'From Santa Maria Novella to Piazza della Repubblica: walking route',
    description:
      'How to walk from Firenze Santa Maria Novella to Piazza della Repubblica, with route logic, landmarks and practical notes for luggage.',
    eyebrow: 'From the station',
    headline: 'From Santa Maria Novella to Piazza della Repubblica',
    lead:
      'For rail arrivals this is the most natural route into the square: station exit, central pedestrian axis and the final stretch into one of Florence’s key urban spaces.',
    updatedLabel: 'Editorial route checked on 2 November 2026',
    mapLabel: 'Open arrival point',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Getting there', href: pathFor('en', 'come-arrivare') },
      { label: 'From Santa Maria Novella', href: pathFor('en', 'come-arrivare/da-santa-maria-novella') }
    ],
    facts: [
      { label: 'Indicative distance', value: 'about 800 m' },
      { label: 'Walking time', value: '10-15 minutes' },
      { label: 'Best for', value: 'train arrivals and first orientation in the centre' }
    ],
    sections: [
      {
        title: 'The easiest route to read',
        body: [
          'From the Santa Maria Novella forecourt it is best to think in terms of heading into the historic centre rather than searching for side streets. The route becomes clearer if you use the Duomo as an intermediate orientation point.',
          'Once you enter the tight central grid, via Roma helps you recognise the final approach. The Arcone and the sudden opening of the square are the visual signals that you have arrived.'
        ],
        bullets: [
          'Leave the station and commit to the central axis immediately.',
          'Use the Duomo as a helpful intermediate landmark if needed.',
          'Recognise the last section on via Roma before the square opens up.'
        ]
      },
      {
        title: 'With luggage, a stroller or rain',
        body: [
          'The route remains straightforward, but comfort changes significantly with heavy luggage, bad weather or dense crowds. In those cases a direct route matters more than the absolute shortest line.',
          'If there are works, diversions or heavy rain on the day, it may make more sense to use an urban service for part of the trip and keep only the last stretch on foot.'
        ]
      },
      {
        title: 'What to do once you arrive',
        body: [
          'Once in the square you can stop for a quick historical reading of the place or use it as a pivot towards the Duomo, Palazzo Strozzi or Piazza della Signoria.',
          'If your visit is short, keep the itinerary or nearby-sights page open in advance.'
        ]
      }
    ],
    relatedLinks: [
      {
        title: 'General map and other approaches',
        href: pathFor('en', 'come-arrivare'),
        summary: 'The full overview of map point, transport and central access.'
      },
      {
        title: 'Square itineraries',
        href: pathFor('en', 'itinerari'),
        summary: 'Turn a station arrival into a 30-minute or half-day walk.'
      }
    ],
    faq: [
      {
        q: 'Is this a good route for a first arrival in Florence?',
        a: 'Yes. It follows one of the city’s most intuitive visitor axes between the station, the Duomo and the central historic core.'
      },
      {
        q: 'Do I have to pass the Duomo?',
        a: 'Not necessarily, but using it as an orientation point helps many first-time visitors read the centre more confidently.'
      }
    ],
    sources: [
      { label: 'Google Maps · square', href: mapsHref },
      { label: 'Autolinee Toscane', href: autolineeHref },
      { label: 'FeelFlorence · place page', href: feelFlorencePlaceHref }
    ]
  },
  'come-arrivare/dal-duomo': {
    slug: 'come-arrivare/dal-duomo',
    title: 'From the Duomo to Piazza della Repubblica: easiest walking route',
    description:
      'Directions from Florence Cathedral to Piazza della Repubblica, with via Roma, walking time and how to use the square as the next step in your visit.',
    eyebrow: 'From the monument core',
    headline: 'From the Duomo to Piazza della Repubblica',
    lead:
      'From the Duomo complex, the square is only a few minutes away on foot. It is one of the easiest pedestrian links in central Florence and a natural continuation of the visit.',
    updatedLabel: 'Editorial route checked on 2 November 2026',
    mapLabel: 'Open the square map',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Getting there', href: pathFor('en', 'come-arrivare') },
      { label: 'From the Duomo', href: pathFor('en', 'come-arrivare/dal-duomo') }
    ],
    facts: [
      { label: 'Indicative distance', value: 'about 400 m' },
      { label: 'Walking time', value: '5-7 minutes' },
      { label: 'Key reference', value: 'via Roma towards the south-west' }
    ],
    sections: [
      {
        title: 'The most direct link',
        body: [
          'If you are already in Piazza del Duomo, the clearest route is to follow via Roma south-west. The direction is natural and does not require a new logic of movement through the centre.',
          'For many visitors Piazza della Repubblica works as the next breathing space after the dense monument zone around the cathedral.'
        ]
      },
      {
        title: 'When this route makes sense',
        body: [
          'It is ideal when you want to extend a Duomo visit without entering another museum straight away. In a few minutes you move from an intense monument cluster to a square suited to sitting, orienting yourself or choosing the next stop.',
          'It also works well as a step towards Palazzo Strozzi or Piazza della Signoria.'
        ]
      },
      {
        title: 'How to continue from the square',
        body: [
          'Once you arrive you can branch into three distinct experiences: urban history, historic cafés or a walking continuation towards the main surrounding sights.',
          'With little time, open the 30-minute route. With more time, the square is an excellent pivot for a half-day walk.'
        ]
      }
    ],
    relatedLinks: [
      {
        title: 'Nearby sights',
        href: pathFor('en', 'dintorni'),
        summary: 'The next places that make sense after this short walk from the Duomo.'
      },
      {
        title: 'Walking itineraries',
        href: pathFor('en', 'itinerari'),
        summary: 'Routes that grow naturally out of this link between cathedral and square.'
      }
    ],
    faq: [
      {
        q: 'Is it easier to arrive from the Duomo or from the station?',
        a: 'From the Duomo the route is shorter. From the station the walk is more useful as first orientation through the centre.'
      },
      {
        q: 'Do I need a map for this segment?',
        a: 'Usually via Roma is enough as a landmark, but keeping the correct map point open is still helpful on crowded days.'
      }
    ],
    sources: [
      { label: 'Google Maps · square', href: mapsHref },
      { label: 'FeelFlorence · place page', href: feelFlorencePlaceHref }
    ]
  },
  'parcheggi-ztl': {
    slug: 'parcheggi-ztl',
    title: 'Parking and ZTL for Piazza della Repubblica Florence',
    description:
      'How to handle the ZTL, parking choice and the final walking approach when visiting Piazza della Repubblica in Florence.',
    eyebrow: 'Arriving by car',
    headline: 'Parking and the ZTL',
    lead:
      'The correct way to arrive at Piazza della Repubblica by car is not to treat the square as a direct driving destination, but to separate parking strategy from the final walk into the centre.',
    updatedLabel: 'Editorial guidance updated on 2 November 2026',
    mapLabel: 'Open the square point',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Parking and ZTL', href: pathFor('en', 'parcheggi-ztl') }
    ],
    facts: [
      { label: 'Core rule', value: 'do not drive in before checking the ZTL' },
      { label: 'Strategy', value: 'permitted parking plus a final walk' },
      { label: 'Primary source', value: 'FeelFlorence / City of Florence' }
    ],
    sections: [
      {
        title: 'Why the square is not a good car target',
        body: [
          'Piazza della Repubblica sits in the most sensitive part of Florence’s historic centre. Using the map point as if it were a car entrance or parking spot can therefore lead to a poor decision.',
          'The correct order is to verify rules, gates and access, then choose a compatible parking or drop-off point for that specific day.'
        ]
      },
      {
        title: 'How to think about parking',
        body: [
          'In practice it is usually wiser to look for solutions on the edge of the historic core or for interchange points connected to public transport, then finish on foot.',
          'This guide does not claim a single “best” parking option because availability, works, events and traffic change faster than editorial content.'
        ],
        bullets: [
          'Check the day’s ZTL restrictions first.',
          'Consider whether stopping outside the delicate historic core is the better choice.',
          'Confirm the final pedestrian approach before setting off.'
        ]
      },
      {
        title: 'When to avoid driving into the centre altogether',
        body: [
          'On days with heavy traffic, rain, events or limited time, it is often more efficient to stop earlier and transfer to rail, tramway or urban bus.',
          'For a short central visit, driving all the way towards Piazza della Repubblica is rarely the most efficient solution.'
        ]
      }
    ],
    relatedLinks: [
      {
        title: 'How to get there',
        href: pathFor('en', 'come-arrivare'),
        summary: 'The wider overview of map point, station, Duomo and public transport.'
      },
      {
        title: 'Walking itineraries',
        href: pathFor('en', 'itinerari'),
        summary: 'How to structure the visit after leaving the car outside the core.'
      }
    ],
    faq: [
      {
        q: 'Should I set Piazza della Repubblica as the navigator destination?',
        a: 'Only as the final pedestrian point. Before driving in, you should verify the ZTL, a legal parking option and the last walking stretch.'
      },
      {
        q: 'Does this guide recommend one specific car park?',
        a: 'No. The best choice changes with day, time and the side of the city you are arriving from.'
      }
    ],
    sources: [
      { label: 'FeelFlorence · ZTL and cars in Florence', href: ztlHref },
      { label: 'City of Florence', href: comuneHref },
      { label: 'Google Maps · square point', href: mapsHref }
    ]
  },
  storia: {
    slug: 'storia',
    title: 'History of Piazza della Repubblica Florence: Roman forum, market and Risanamento',
    description:
      'The history of Piazza della Repubblica in Florence, from the Roman forum and the Old Market to the 19th-century rebuilding of the square.',
    eyebrow: 'Urban history',
    headline: 'The history of Piazza della Repubblica',
    lead:
      'The square matters not only because of its location. It layers the Roman forum of Florentia, the Old Market, the former Jewish quarter and the great 19th-century reshaping of the city centre.',
    updatedLabel: 'Historical summary updated on 2 November 2026',
    mapLabel: 'See the present-day square',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'History', href: pathFor('en', 'storia') }
    ],
    facts: [
      { label: 'Roman layer', value: 'forum and axes of ancient Florentia' },
      { label: 'Medieval layer', value: 'Old Market and dense historic quarters' },
      { label: '19th-century layer', value: 'Risanamento and monumental rebuilding' }
    ],
    sections: [
      {
        title: 'From Roman forum to civic heart',
        body: [
          'The area of Piazza della Repubblica corresponds to the centre of Roman Florentia. That makes it one of the best places in Florence to explain how ancient urban structure still shapes the historic centre.',
          'Even when the appearance changed, the central function of the place remained recognisable.'
        ]
      },
      {
        title: 'The Old Market and erased districts',
        body: [
          'For centuries the site was occupied by the Mercato Vecchio and a much denser urban fabric, very different from the open square seen today.',
          'When explaining the square, it is important to remember that its elegant modern image also comes from demolition and replacement, not simply from gentle renewal.'
        ]
      },
      {
        title: 'The 19th-century Risanamento',
        body: [
          'In the 19th century, Florence’s capital period and the wider logic of the Risanamento led to demolition, new façades, arcades and the theatrical urban space that now defines Piazza della Repubblica.',
          'The Arcone and the Column of Abundance help visitors read the gap between the memory of the old centre and the new urban representation.'
        ]
      },
      {
        title: 'Why the historic cafés belong in the story',
        body: [
          'The cafés are not just convenient stops. They are part of the square’s cultural history, connected to literature, social life and modern urban identity.',
          'That is why they deserve to be read as part of the historical narrative, not merely as nearby venues.'
        ]
      }
    ],
    childLinks: [
      {
        title: 'Roman forum',
        href: pathFor('en', 'storia/foro-romano'),
        summary: 'The axes of ancient Florentia and why the square corresponds to the Roman centre.'
      },
      {
        title: 'Old Market',
        href: pathFor('en', 'storia/mercato-vecchio'),
        summary: 'The square before the square: market life, workshops and dense medieval fabric.'
      },
      {
        title: 'Jewish quarter',
        href: pathFor('en', 'storia/ghetto-ebraico'),
        summary: 'A careful page on the erased quarter and the urban cost of its demolition.'
      },
      {
        title: '19th-century rebuilding',
        href: pathFor('en', 'storia/risanamento-ottocento'),
        summary: 'Demolition, capital-city ambitions and the making of the modern square.'
      },
      {
        title: 'The Arcone',
        href: pathFor('en', 'storia/arcone-vincenzo-micheli'),
        summary: 'How to read the arch, its author and the urban message it stages.'
      },
      {
        title: 'Column of Abundance',
        href: pathFor('en', 'storia/colonna-abbondanza'),
        summary: 'A material sign of continuity between the civic and commercial centre.'
      },
      {
        title: 'Literary cafés',
        href: pathFor('en', 'storia/caffe-letterari-futurismo'),
        summary: 'The square as a setting for writers, artists and Florentine modernity.'
      }
    ],
    faq: [
      {
        q: 'Why does Piazza della Repubblica look so different from many other Florentine squares?',
        a: 'Because its present appearance largely comes from the 19th-century Risanamento, which replaced an older and denser urban fabric.'
      },
      {
        q: 'Does the square really correspond to the Roman centre?',
        a: 'Yes. The site is tied to the forum of Roman Florentia and remains one of the key places for explaining urban continuity in Florence.'
      }
    ],
    sources: [
      { label: 'FeelFlorence · place page', href: feelFlorencePlaceHref },
      { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref },
      { label: 'City of Florence', href: comuneHref }
    ]
  },
  'caffe-storici': {
    slug: 'caffe-storici',
    title: 'Historic cafés in Piazza della Repubblica: how to compare them',
    description:
      'Independent guide to the historic cafés of Piazza della Repubblica in Florence, with a neutral comparison of Gilli, Paszkowski and Giubbe Rosse.',
    eyebrow: 'Café culture',
    headline: 'The historic cafés of Piazza della Repubblica',
    lead:
      'Gilli, Paszkowski and Giubbe Rosse are part of the square’s identity. This page compares them neutrally, without sponsorship, so you can match the right place to the right moment of your visit.',
    updatedLabel: 'Editorial comparison updated on 2 November 2026',
    mapLabel: 'Open the square map',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Historic cafés', href: pathFor('en', 'caffe-storici') }
    ],
    facts: [
      { label: 'Distance from square centre', value: 'about 1 minute on foot' },
      { label: 'Key names', value: 'Gilli, Paszkowski, Giubbe Rosse' },
      { label: 'Best use', value: 'cultural pause, breakfast, afternoon or evening' }
    ],
    sections: [
      {
        title: 'Three names, three different criteria',
        body: [
          'Caffè Gilli is the clearest choice for visitors who want continuity between square, pastry and the ritual of the historic café. Paszkowski often suits people looking for a longer pause, meeting point or evening atmosphere. Giubbe Rosse speaks most strongly to visitors drawn by literary history and cultural identity.',
          'There is no universal answer to which one is “best”. The right choice depends on the time of day and the type of pause you want.'
        ],
        bullets: [
          'Gilli: strong historic appeal and pastry tradition.',
          'Paszkowski: more extended pause and lived-in square atmosphere.',
          'Giubbe Rosse: literary memory and cultural identity.'
        ]
      },
      {
        title: 'Choosing the right moment',
        body: [
          'In the morning the comparison is more about breakfast, speed and observing the square in calmer conditions. In the afternoon the quality of the stop matters more. In the evening the illuminated atmosphere becomes part of the decision.',
          'If you have very little time, decide in advance whether you really want to sit down or simply read the square from outside and continue walking.'
        ]
      },
      {
        title: 'What to verify before you choose',
        body: [
          'Opening hours, seating, menus, reservations and service conditions can change, so practical decisions should always be checked directly through the venue’s own channels.',
          'The notes on walking time and best use are editorial orientation, not official venue statements.'
        ],
        note:
          'The venues are included for location, cultural relevance and visitor usefulness. This guide does not sell tables and does not present sponsorship claims for these mentions.'
      }
    ],
    relatedLinks: [
      {
        title: 'Restaurants near the square',
        href: pathFor('en', 'ristoranti-vicino'),
        summary: 'Other named stops nearby, sorted by use and time of day.'
      },
      {
        title: 'Gilli',
        href: pathFor('en', 'caffe-storici/gilli'),
        summary: 'The dedicated page for the most immediate historic café for pastry and breakfast.'
      },
      {
        title: 'Paszkowski',
        href: pathFor('en', 'caffe-storici/paszkowski'),
        summary: 'When a more extended and more evening-friendly pause makes sense.'
      },
      {
        title: 'Giubbe Rosse',
        href: pathFor('en', 'caffe-storici/giubbe-rosse'),
        summary: 'The most literary and cultural reading among the square’s historic cafés.'
      },
      {
        title: 'Breakfast in the square',
        href: pathFor('en', 'colazione-in-piazza'),
        summary: 'To decide whether to stop in the morning or move directly towards nearby sights.'
      },
      {
        title: 'Aperitivo in the square',
        href: pathFor('en', 'aperitivo-in-piazza'),
        summary: 'The late-afternoon version for visitors who want to slow the pace.'
      },
      {
        title: 'Street food nearby',
        href: pathFor('en', 'street-food-vicino'),
        summary: 'A quicker and less formal pause without breaking the logic of the walk.'
      },
      {
        title: 'Square history',
        href: pathFor('en', 'storia'),
        summary: 'Why the historic cafés belong to the urban story of the place.'
      }
    ],
    faq: [
      {
        q: 'Does this guide recommend one café over the others?',
        a: 'No. It compares them independently and neutrally. The best choice changes with breakfast, afternoon break, historical interest and available time.'
      },
      {
        q: 'Are the cafés useful even if I do not sit down?',
        a: 'Yes. Even from outside they help you read the cultural identity of the square and its role in modern Florence.'
      }
    ],
    sources: [
      { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref },
      { label: 'Google Maps · square', href: mapsHref },
      { label: 'FeelFlorence · place page', href: feelFlorencePlaceHref }
    ]
  },
  'ristoranti-vicino': {
    slug: 'ristoranti-vicino',
    title: 'Restaurants near Piazza della Repubblica Florence: where to pause',
    description:
      'Independent guide to restaurants and cafés near Piazza della Repubblica, with practical notes for breakfast, afternoon stops, aperitivo and dinner.',
    eyebrow: 'Eating and drinking',
    headline: 'Restaurants near Piazza della Repubblica',
    lead:
      'This page is meant to support decisions: which names you will actually find on or next to the square, what time of day they suit best, and what you should verify before booking or stopping.',
    updatedLabel: 'Editorial shortlist updated on 2 November 2026',
    mapLabel: 'Open the square map',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Restaurants nearby', href: pathFor('en', 'ristoranti-vicino') }
    ],
    facts: [
      { label: 'Typical distance', value: '1-5 minutes on foot from the square centre' },
      { label: 'Main moments', value: 'breakfast, lunch, aperitivo, dinner' },
      { label: 'Guide method', value: 'neutral mentions without sponsorship' }
    ],
    sections: [
      {
        title: 'Five names worth knowing first',
        body: [
          'On the square or just at its edge, the most immediate names are Caffè Gilli, Caffè Concerto Paszkowski, Caffè Giubbe Rosse, Irene Firenze and Fiorino D’Oro. The first three also help read the cultural story of the place. Irene points to a more curated stop, while Fiorino D’Oro is useful for visitors who want to remain extremely close to the square with a simpler meal logic.',
          'The “1 minute” distance should be read as an editorial estimate from the centre of the square. Real entrances, terrace seating and pedestrian flow can alter the exact walk.'
        ],
        bullets: [
          'Historic breakfast or pastry stop: Gilli.',
          'Longer pause, meeting or evening atmosphere: Paszkowski.',
          'Literary curiosity and historic café setting: Giubbe Rosse.',
          'More polished occasion: Irene Firenze.',
          'Simple meal while staying right by the square: Fiorino D’Oro.'
        ]
      },
      {
        title: 'How to choose by time of day',
        body: [
          'The most useful decision is not only between names, but between needs: quick breakfast, cultural pause, lunch between visits, aperitivo or dinner without leaving the historic core.',
          'If the square is only a hub before heading to the Duomo or Piazza della Signoria, position and predictable timing matter most. If the square itself is part of the experience, the historical atmosphere of the venue matters more.'
        ]
      },
      {
        title: 'What to verify before booking',
        body: [
          'Menus, prices, opening hours, reservation needs and real table availability should always be checked on the venue’s own channels before the visit.',
          'Labels such as “better for breakfast”, “more useful for aperitivo” or “stronger for history” are editorial judgements designed to help a visitor decide. They do not replace the venue’s own information.'
        ]
      }
    ],
    relatedLinks: [
      {
        title: 'Historic cafés',
        href: pathFor('en', 'caffe-storici'),
        summary: 'Dedicated comparison of the three most representative historic names on the square.'
      },
      {
        title: 'Itineraries',
        href: pathFor('en', 'itinerari'),
        summary: 'Fit a coffee break or simple meal into a practical walk through the centre.'
      }
    ],
    faq: [
      {
        q: 'Does the guide work with the venues mentioned here?',
        a: 'No. The names are included to orient visitors independently, based on location, cultural relevance and practical usefulness.'
      },
      {
        q: 'Are the distances live navigation timings?',
        a: 'No. They are editorial walking estimates from the centre of the square and can change with entrance choice, crowd levels or diversions.'
      }
    ],
    sources: [
      { label: 'Google Maps · square', href: mapsHref },
      { label: 'Visit Tuscany · square context', href: visitTuscanyPlaceHref },
      { label: 'FeelFlorence · place page', href: feelFlorencePlaceHref }
    ]
  },
  dintorni: {
    slug: 'dintorni',
    title: 'Around Piazza della Repubblica Florence: what to see on foot',
    description:
      'Guide to the surroundings of Piazza della Repubblica, including the Duomo, Piazza della Signoria, Palazzo Strozzi, Porcellino and Ponte Vecchio.',
    eyebrow: 'Continue the visit',
    headline: 'The surroundings of Piazza della Repubblica',
    lead:
      'Piazza della Repubblica is above all a starting point. Within a short walk it connects major monuments, museums, shopping streets and urban scenes that give structure to a central Florence visit.',
    updatedLabel: 'Walking overview updated on 2 November 2026',
    mapLabel: 'Open the square map',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Nearby sights', href: pathFor('en', 'dintorni') }
    ],
    facts: [
      { label: 'Useful radius', value: '2-10 minutes on foot' },
      { label: 'Key places', value: 'Duomo, Signoria, Strozzi, Porcellino, Ponte Vecchio' },
      { label: 'Best use', value: 'choose the next stop without losing orientation' }
    ],
    sections: [
      {
        title: 'The closest ring of sights',
        body: [
          'From the centre of the square, the first ring of nearby sights includes Piazza del Duomo, Piazza della Signoria, Orsanmichele, Palazzo Strozzi and the Mercato del Porcellino. They are close enough to combine without turning the day into a rush.',
          'The square works well as a hub because it lets you reset your orientation before choosing the next direction.'
        ]
      },
      {
        title: 'Which direction to choose',
        body: [
          'If you want monumental architecture, the Duomo is the most direct option. For civic history and public sculpture, Piazza della Signoria is the natural direction. For temporary exhibitions and Renaissance palace architecture, Palazzo Strozzi has a specific role. For a more iconic continuation towards the Arno, the line extends to Ponte Vecchio.',
          'Mercato del Porcellino and the historic shopping streets are most useful when you want to insert a brief stop between larger visits.'
        ]
      },
      {
        title: 'When further checks are needed',
        body: [
          'Palazzo Strozzi always deserves a check of the current exhibition calendar and opening times. Orsanmichele and other regulated places should also be checked in advance before you build a precise visit around them.',
          'The walking times described here are orientation estimates for route planning. They do not replace official schedules or admission availability.'
        ]
      }
    ],
    relatedLinks: [
      {
        title: 'Orsanmichele',
        href: pathFor('en', 'dintorni/orsanmichele'),
        summary: 'The most underrated nearby stop for guilds, sculpture and medieval Florence.'
      },
      {
        title: 'The Duomo',
        href: pathFor('en', 'dintorni/duomo'),
        summary: 'How to connect the square with Florence’s most visited monument complex.'
      },
      {
        title: 'Piazza della Signoria',
        href: pathFor('en', 'dintorni/piazza-della-signoria'),
        summary: 'The natural civic continuation towards Palazzo Vecchio and the Loggia dei Lanzi.'
      },
      {
        title: 'Palazzo Strozzi',
        href: pathFor('en', 'dintorni/palazzo-strozzi'),
        summary: 'Exhibitions, Renaissance architecture and when this stop fits best.'
      },
      {
        title: 'Mercato del Porcellino',
        href: pathFor('en', 'dintorni/mercato-del-porcellino'),
        summary: 'The clearest link between today’s square and the memory of Florence’s market life.'
      },
      {
        title: 'Ponte Vecchio',
        href: pathFor('en', 'dintorni/ponte-vecchio'),
        summary: 'The continuation towards the Arno, bridge shops and a very recognisable end to the walk.'
      },
      {
        title: 'Historic shopping streets',
        href: pathFor('en', 'dintorni/vie-shopping-storiche'),
        summary: 'Via dei Calzaiuoli and Via Tornabuoni as a lighter commercial continuation of the visit.'
      },
      {
        title: 'Itineraries',
        href: pathFor('en', 'itinerari'),
        summary: 'Three easy ways to combine the square with nearby sights.'
      },
      {
        title: 'How to get there',
        href: pathFor('en', 'come-arrivare'),
        summary: 'First choose the best central approach, then continue on foot from this page.'
      }
    ],
    faq: [
      {
        q: 'What is the closest major sight after the square?',
        a: 'That depends on direction, but the Duomo, Piazza della Signoria and Palazzo Strozzi all sit within a very short pedestrian radius.'
      },
      {
        q: 'Can I reach Ponte Vecchio from here on foot?',
        a: 'Yes. It is a natural continuation of a central walk and works especially well when you want to finish the route along the Arno direction.'
      }
    ],
    sources: [
      { label: 'FeelFlorence · place page', href: feelFlorencePlaceHref },
      { label: 'Palazzo Strozzi', href: palazzoStrozziHref },
      { label: 'Google Maps · square', href: mapsHref }
    ]
  },
  itinerari: {
    slug: 'itinerari',
    title: 'Piazza della Repubblica Florence itineraries: 30 minutes, half day and evening',
    description:
      'Walking itineraries starting from Piazza della Repubblica in Florence, including a short visit, a half-day cultural route and an evening walk.',
    eyebrow: 'Ready-made routes',
    headline: 'Itineraries from Piazza della Repubblica',
    lead:
      'When the square becomes your starting point, the real question is not only what to see, but how much time you have and what kind of experience you want to build in central Florence.',
    updatedLabel: 'Itineraries updated on 2 November 2026',
    mapLabel: 'Open the square map',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Itineraries', href: pathFor('en', 'itinerari') }
    ],
    facts: [
      { label: 'Durations', value: '30 minutes, half day, evening' },
      { label: 'Starting point', value: 'centre of Piazza della Repubblica' },
      { label: 'Best for', value: 'first-time visitors or limited schedules' }
    ],
    sections: [
      {
        title: 'The 30-minute route',
        body: [
          'This route is meant to read the place without rushing: the Arcone, the Column of Abundance, a quick look at the historic cafés and a clear choice of next direction through the centre.',
          'It is the right option when you have just arrived from the station, are waiting for a booking or want a short pause between the Duomo and Signoria.'
        ],
        bullets: [
          '0-10 minutes: square centre, Arcone and urban reading.',
          '10-20 minutes: historic café side and the atmosphere of the square.',
          '20-30 minutes: choose whether to continue towards the Duomo, Signoria or Palazzo Strozzi.'
        ]
      },
      {
        title: 'Half-day cultural walk',
        body: [
          'The half-day format works best if the square is treated as a hub: arrival, historical reading, café or short stop, then a continuation towards one or two nearby places that genuinely fit together.',
          'A simple example is square, Duomo, then back towards the Signoria area or Palazzo Strozzi, with a pause in the middle.'
        ]
      },
      {
        title: 'Evening or photography walk',
        body: [
          'In the evening the square changes character. Lights, façades and moving crowds make a slower route more interesting, possibly with a short stop before continuing towards via degli Strozzi or Ponte Vecchio.',
          'For photography, architectural details and sequences of passage often work better than a single frontal image.'
        ],
        note:
          'These itineraries are practical visit frameworks. Museum, exhibition, venue and transport schedules should always be checked on official channels before departure.'
      }
    ],
    childLinks: [
      {
        title: '30 minutes',
        href: pathFor('en', 'itinerari/30-minuti'),
        summary: 'For visitors with very little time who still want to read the square properly.'
      },
      {
        title: 'Half day',
        href: pathFor('en', 'itinerari/mezza-giornata'),
        summary: 'The most balanced format for linking the square, one pause and two strong nearby stops.'
      },
      {
        title: 'One day',
        href: pathFor('en', 'itinerari/un-giorno'),
        summary: 'How to use Piazza della Repubblica as a central hinge inside a full day in Florence.'
      },
      {
        title: 'With children',
        href: pathFor('en', 'itinerari/con-bambini'),
        summary: 'A softer route with easier pauses and more realistic expectations for families.'
      },
      {
        title: 'Rainy day',
        href: pathFor('en', 'itinerari/pioggia'),
        summary: 'How to save the visit when the weather makes a fully outdoor walk less attractive.'
      },
      {
        title: 'Photography and evening',
        href: pathFor('en', 'itinerari/fotografia-e-sera'),
        summary: 'The slower, more visual version of the visit, closing towards Signoria or Ponte Vecchio.'
      }
    ],
    relatedLinks: [
      {
        title: 'How to get there',
        href: pathFor('en', 'come-arrivare'),
        summary: 'Choose the best way into the centre before starting the route.'
      },
      {
        title: 'Nearby sights',
        href: pathFor('en', 'dintorni'),
        summary: 'All the surrounding places you can combine inside these walks.'
      },
      {
        title: 'Historic cafés',
        href: pathFor('en', 'caffe-storici'),
        summary: 'Turn a coffee stop into part of the narrative of the visit.'
      }
    ],
    faq: [
      {
        q: 'Is the square enough for a short visit on its own?',
        a: 'Yes. In 30 minutes you can read the main elements of the place and still decide whether to stop or continue elsewhere.'
      },
      {
        q: 'Which itinerary suits a first-time visitor best?',
        a: 'Usually the half-day format is the most balanced because it lets you understand the square and connect it to at least two more central stops.'
      }
    ],
    sources: [
      { label: 'Google Maps · square', href: mapsHref },
      { label: 'FeelFlorence · place page', href: feelFlorencePlaceHref },
      { label: 'Palazzo Strozzi', href: palazzoStrozziHref }
    ]
  },
  'itinerari/30-minuti': {
    slug: 'itinerari/30-minuti',
    title: 'A 30-minute itinerary from Piazza della Repubblica Florence',
    description:
      'A short 30-minute route from Piazza della Repubblica, focusing on the Arcone, the Column of Abundance, the historic cafés and the next direction through the centre.',
    eyebrow: 'Limited time',
    headline: '30 minutes used well',
    lead:
      'If you only have half an hour, Piazza della Repubblica works best as a place to read carefully and to use for choosing the next direction, rather than as the start of an over-packed route.',
    updatedLabel: 'Itinerary updated on 2 November 2026',
    mapLabel: 'Open the square',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Itineraries', href: pathFor('en', 'itinerari') },
      { label: '30 minutes', href: pathFor('en', 'itinerari/30-minuti') }
    ],
    facts: [
      { label: 'Duration', value: 'about 30 minutes' },
      { label: 'Best for', value: 'waiting time, first orientation, changing direction' },
      { label: 'Focus', value: 'understand the square without rushing' }
    ],
    sections: [
      {
        title: 'First 10 minutes: read the centre of the square',
        body: [
          'The best opening move is not to move too much. Start from the middle of the space, see how the main directions open out, and use the Arcone and the Column of Abundance to understand the square’s two registers: urban continuity and modern stagecraft.',
          'That reading is more valuable than a hurried run towards too many secondary points.'
        ]
      },
      {
        title: 'Second 10 minutes: the side of the historic cafés',
        body: [
          'In the second segment it makes sense to shift towards the side of the historic cafés, even without committing to a long stop. This is the simplest way to connect the square with its cultural dimension as well as its monumentality.',
          'If you do stop, keep it brief; otherwise let the passage itself do the work of atmosphere.'
        ]
      },
      {
        title: 'Final 10 minutes: choose what comes next',
        body: [
          'The final minutes should be used to choose the next move well. The Duomo, Signoria and Palazzo Strozzi are all possible, but in such a short visit it is better to pick only one continuation.',
          'In this format the square works mainly as an intelligent pivot, not as a stop to consume quickly.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Square history', href: pathFor('en', 'storia'), summary: 'If you want to give more weight to the historical reading of the place.' },
      { title: 'Nearby sights', href: pathFor('en', 'dintorni'), summary: 'To choose one effective direction after the brief stop.' }
    ],
    faq: [
      { q: 'In 30 minutes should I leave the square immediately?', a: 'Not always. Often the best use of the time is to read the square properly and then pick one precise continuation.' },
      { q: 'Is it worth sitting in a café with so little time?', a: 'Only if you genuinely want a brief pause. Otherwise, simply reading the café side as part of the square’s identity can be enough.' }
    ],
    sources: [
      { label: 'Google Maps · square', href: mapsHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref }
    ]
  },
  'itinerari/mezza-giornata': {
    slug: 'itinerari/mezza-giornata',
    title: 'A half-day walk from Piazza della Repubblica through central Florence',
    description:
      'A half-day itinerary from Piazza della Repubblica, with the square, a meaningful pause, the Duomo or Signoria and a second coherent stop.',
    eyebrow: 'Recommended format',
    headline: 'The most balanced half day',
    lead:
      'For many visitors the half-day format is the best one. It gives enough time to understand Piazza della Repubblica, pause properly and add two stops that actually belong together.',
    updatedLabel: 'Itinerary updated on 2 November 2026',
    mapLabel: 'Open the square',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Itineraries', href: pathFor('en', 'itinerari') },
      { label: 'Half day', href: pathFor('en', 'itinerari/mezza-giornata') }
    ],
    facts: [
      { label: 'Duration', value: 'about 3-4 hours' },
      { label: 'Best for', value: 'a first central Florence visit' },
      { label: 'Structure', value: 'square + pause + 2 coherent stops' }
    ],
    sections: [
      {
        title: 'Start by using the square for orientation',
        body: [
          'Begin with a calm reading of the square rather than a rush towards the most famous monument. That gives the visit structure from the start and prevents Piazza della Repubblica from being treated as a mere passage.',
          'Ten or fifteen minutes well spent here make the rest of the centre easier to read.'
        ]
      },
      {
        title: 'First pairing: Duomo and a return towards Signoria',
        body: [
          'The most classic pairing combines the Duomo as the major monument pole with a return towards the civic quadrant of Signoria. A pause in or near the square helps keep the route coherent.',
          'It works especially well if you want a first visit that feels recognisably Florentine.'
        ]
      },
      {
        title: 'Second pairing: Palazzo Strozzi or Orsanmichele',
        body: [
          'If you want a less obvious half day, build the route around a different pairing: Orsanmichele for dense historical-artistic content, or Palazzo Strozzi if there is an exhibition or unstable weather.',
          'The best rule is simple: two strong stops are enough. A half day becomes worse when you try to squeeze in four.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'The Duomo', href: pathFor('en', 'dintorni/duomo'), summary: 'The major classic stop to combine with the square in a half day.' },
      { title: 'Piazza della Signoria', href: pathFor('en', 'dintorni/piazza-della-signoria'), summary: 'The most natural civic counterpart after the square.' }
    ],
    faq: [
      { q: 'What is the simplest half-day route for a first trip to Florence?', a: 'Usually the combination of Piazza della Repubblica, the Duomo and the Signoria quadrant is the most intuitive and complete.' },
      { q: 'Does it make sense to add Ponte Vecchio as well?', a: 'Only if the pace is very light. In most cases it is better not to overload the half day.' }
    ],
    sources: [
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref },
      { label: 'Opera di Santa Maria del Fiore', href: duomoOfficialHref },
      { label: 'Palazzo Strozzi', href: palazzoStrozziHref }
    ]
  },
  'itinerari/un-giorno': {
    slug: 'itinerari/un-giorno',
    title: 'One day in central Florence starting from Piazza della Repubblica',
    description:
      'How to structure a full day in central Florence using Piazza della Repubblica as a hinge between the Duomo, Signoria, pauses and the stretch towards the Arno.',
    eyebrow: 'Full day',
    headline: 'A full day with the square as the base',
    lead:
      'Across a full day, Piazza della Repubblica is useful not because it is enough on its own, but because it holds the rhythm together: initial orientation, a central pause and a restart towards the main poles of the centre.',
    updatedLabel: 'Itinerary updated on 2 November 2026',
    mapLabel: 'Open the square',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Itineraries', href: pathFor('en', 'itinerari') },
      { label: 'One day', href: pathFor('en', 'itinerari/un-giorno') }
    ],
    facts: [
      { label: 'Duration', value: 'a full day in the centre' },
      { label: 'Best for', value: 'visitors who want a clear structure' },
      { label: 'Method', value: '3 visit blocks, not one long continuous rush' }
    ],
    sections: [
      {
        title: 'Morning: order your priorities first',
        body: [
          'In the morning it is best to use the square as the first orientation point and then move towards the stop that requires the most energy or planning, usually the Duomo or a pre-booked visit.',
          'Starting that way prevents the day from dissolving into small movements without a clear logic.'
        ]
      },
      {
        title: 'Middle of the day: pause and rebalance',
        body: [
          'At the middle of the day, Piazza della Repubblica becomes useful again as a return point or a hinge. It is the right place to pause, recalibrate the plan and decide whether to give more weight to museums, architecture or walking.',
          'That central pause makes the whole day more sustainable.'
        ]
      },
      {
        title: 'Afternoon and evening: close with Signoria or the Arno',
        body: [
          'In the third block it is usually best to close with a clear axis: Piazza della Signoria if you want a civic and sculptural ending, or Ponte Vecchio if you prefer to finish towards the river.',
          'The secret is not to “see everything”, but to give the day a legible ending.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Ponte Vecchio', href: pathFor('en', 'dintorni/ponte-vecchio'), summary: 'A strong closing move for the third block of the day.' },
      { title: 'Rainy day', href: pathFor('en', 'itinerari/pioggia'), summary: 'The adapted version of the day when the weather changes.' }
    ],
    faq: [
      { q: 'Does it make sense to return to the square more than once in a full day?', a: 'Yes. It often works better as a rebalancing point than as a stop used only once inside a rigid route.' },
      { q: 'Can central Florence be seen well in one day?', a: 'Yes, if you choose a few strong blocks and accept that the quality of the experience matters more than the number of boxes ticked.' }
    ],
    sources: [
      { label: 'Google Maps · square', href: mapsHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref },
      { label: 'FeelFlorence · Ponte Vecchio', href: ponteVecchioFeelHref }
    ]
  },
  'itinerari/con-bambini': {
    slug: 'itinerari/con-bambini',
    title: 'Piazza della Repubblica with children: a short and sustainable route',
    description:
      'How to visit Piazza della Repubblica with children, with a short walk, carousel logic, pauses, manageable stretches and realistic expectations in central Florence.',
    eyebrow: 'Families',
    headline: 'With children, without forcing too much',
    lead:
      'With children, Piazza della Repubblica works well because it offers a more legible space than many tighter parts of the centre and allows for a short, flexible visit with natural pauses.',
    updatedLabel: 'Itinerary updated on 2 November 2026',
    mapLabel: 'Open the square',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Itineraries', href: pathFor('en', 'itinerari') },
      { label: 'With children', href: pathFor('en', 'itinerari/con-bambini') }
    ],
    facts: [
      { label: 'Suggested duration', value: '45-90 minutes, flexible' },
      { label: 'Best for', value: 'families with a slower rhythm and frequent pauses' },
      { label: 'Main rule', value: 'less is often better' }
    ],
    sections: [
      {
        title: 'Why the square works well for children',
        body: [
          'Compared with tighter spaces, Piazza della Repubblica has an immediate legibility that helps families with younger children. Movement feels less tense, pauses happen more naturally and the plan can be changed without the sense of being trapped inside a long visit.',
          'That makes it a strong family starting point.'
        ]
      },
      {
        title: 'Carousel, pause and one extension',
        body: [
          'The best logic is simple: square, possible carousel moment or observation of the carousel, a short pause and at most one nearby extension.',
          'Trying to do the square, the Duomo, Signoria and the bridge in one go with children often makes the experience worse for everyone.'
        ]
      },
      {
        title: 'What to check first',
        body: [
          'With children, weather, crowd levels, nearby services and the ability to stop quickly matter even more than usual. The visit should be designed to adapt, not executed as a rigid script.',
          'If the centre is too crowded or the weather turns, doing less but doing it more calmly is almost always the right call.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Rainy day', href: pathFor('en', 'itinerari/pioggia'), summary: 'If the weather changes during a family visit.' },
      { title: 'Historic cafés', href: pathFor('en', 'caffe-storici'), summary: 'To choose a pause that still makes sense for adults without stretching the walk too much.' }
    ],
    faq: [
      { q: 'Is Piazza della Repubblica a good central area for families?', a: 'Yes, especially as a place for orientation and a short stop, without expecting an overly dense itinerary.' },
      { q: 'Should families head straight to the Duomo?', a: 'Only if the day really allows it. Often it is better to start from the square, read the group’s energy and decide afterwards whether to extend the walk.' }
    ],
    sources: [
      { label: 'Google Maps · square', href: mapsHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref }
    ]
  },
  'itinerari/pioggia': {
    slug: 'itinerari/pioggia',
    title: 'What to do around Piazza della Repubblica when it rains',
    description:
      'A rainy-day route from Piazza della Repubblica, with historic cafés, Palazzo Strozzi, shorter pauses and realistic alternatives for central Florence.',
    eyebrow: 'Uncertain weather',
    headline: 'When it rains, change the rhythm',
    lead:
      'In rainy weather Piazza della Repubblica still works, but it has to be used differently: less continuous walking, more meaningful pauses and a stricter selection of stops that truly fit the conditions.',
    updatedLabel: 'Itinerary updated on 2 November 2026',
    mapLabel: 'Open the square',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Itineraries', href: pathFor('en', 'itinerari') },
      { label: 'Rainy day', href: pathFor('en', 'itinerari/pioggia') }
    ],
    facts: [
      { label: 'Scenario', value: 'rain or unstable weather' },
      { label: 'Best for', value: 'saving the visit without forcing it too hard' },
      { label: 'Rule', value: 'fewer stops, more shelter and faster decisions' }
    ],
    sections: [
      {
        title: 'Use the square as a node, not as a long outdoor stop',
        body: [
          'When it rains, Piazza della Repubblica should not be forced into being a place for a long outdoor stay. It works better as a node from which quick, sensible decisions can be made before moving to shelter.',
          'That changes the logic of the visit more than many people expect.'
        ]
      },
      {
        title: 'Two options that really work',
        body: [
          'The first is to use the historic cafés as a pause with cultural meaning, not only as shelter. The second is to move towards Palazzo Strozzi or another indoor stop that genuinely makes sense on that particular day.',
          'The combination of those two options is often more effective than a long wet walk between monuments.'
        ]
      },
      {
        title: 'What to avoid',
        body: [
          'In bad weather, the least useful move is trying to keep the same plan designed for sunshine. It is better to cut one or two stops, shorten distances and choose a simpler ending.',
          'A shorter visit that remains enjoyable is worth far more than a complete itinerary experienced badly.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Palazzo Strozzi', href: pathFor('en', 'dintorni/palazzo-strozzi'), summary: 'The most natural stop when you want to insert a covered cultural segment.' },
      { title: 'Historic cafés', href: pathFor('en', 'caffe-storici'), summary: 'To turn a necessary pause into part of the visit.' }
    ],
    faq: [
      { q: 'Is Piazza della Repubblica still worth visiting in the rain?', a: 'Yes, but more as a practical and cultural hinge than as a place for a long outdoor stop.' },
      { q: 'What is the most common mistake on rainy days?', a: 'Trying to keep the sunny-day route unchanged instead of simplifying and choosing intelligent shelter points.' }
    ],
    sources: [
      { label: 'Palazzo Strozzi', href: palazzoStrozziHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref },
      { label: 'Google Maps · square', href: mapsHref }
    ]
  },
  'itinerari/fotografia-e-sera': {
    slug: 'itinerari/fotografia-e-sera',
    title: 'Piazza della Repubblica in the evening: photography and a slow walk',
    description:
      'How to experience Piazza della Repubblica in the evening, with architectural details, light, a slow walk and a continuation towards Signoria or Ponte Vecchio.',
    eyebrow: 'Evening and images',
    headline: 'Photography and the evening walk',
    lead:
      'In the evening Piazza della Repubblica changes tone: less didactic reading, more atmosphere, façades, light and movement. It is the best moment for a slow and visual visit without too many stops.',
    updatedLabel: 'Itinerary updated on 2 November 2026',
    mapLabel: 'Open the square',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Itineraries', href: pathFor('en', 'itinerari') },
      { label: 'Photography and evening', href: pathFor('en', 'itinerari/fotografia-e-sera') }
    ],
    facts: [
      { label: 'Best moment', value: 'late afternoon and evening' },
      { label: 'Best for', value: 'photos, atmosphere and a slower walk' },
      { label: 'Suggested ending', value: 'Signoria or Ponte Vecchio' }
    ],
    sections: [
      {
        title: 'What to photograph well',
        body: [
          'Rather than chasing a single frontal image, the square works best through details and transitions: the Arcone while entering, the light in the arcades, the movement of people and the relation between open space and façades.',
          'That produces a more narrative, less rigid type of photography.'
        ]
      },
      {
        title: 'How to build the evening walk',
        body: [
          'The best sequence is often simple: a first phase inside the square, a short pause if needed, then one clear continuation. Signoria works if you want a sculptural civic ending; Ponte Vecchio if you want to move towards water and river light.',
          'In the evening it usually makes sense to choose only one of those endings.'
        ]
      },
      {
        title: 'When to stop and when to continue',
        body: [
          'If the square feels especially alive, it may already be enough to stay there longer instead of chasing more. If you do want a fuller shape to the walk, continuing towards Signoria or the Arno remains the most natural choice.',
          'The important thing is not to turn the evening into a technical checklist of shots.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Ponte Vecchio', href: pathFor('en', 'dintorni/ponte-vecchio'), summary: 'The most iconic closing move if you want to extend the evening walk.' },
      { title: 'Piazza della Signoria', href: pathFor('en', 'dintorni/piazza-della-signoria'), summary: 'The more sculptural and civic version of the evening ending.' }
    ],
    faq: [
      { q: 'In the evening is it better to stay in the square or keep walking?', a: 'That depends on the atmosphere of the moment, but usually it is enough to choose one clear continuation rather than stretching the route too far.' },
      { q: 'Is this page useful even for visitors who do not photograph?', a: 'Yes. The photographic angle overlaps with a slower, more atmosphere-based visit that is still valuable without a camera.' }
    ],
    sources: [
      { label: 'Google Maps · square', href: mapsHref },
      { label: 'FeelFlorence · Ponte Vecchio', href: ponteVecchioFeelHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref }
    ]
  },
  'storia/foro-romano': {
    slug: 'storia/foro-romano',
    title: 'Roman forum and Florentia: the ancient centre beneath Piazza della Repubblica',
    description:
      'How to read the Roman forum of Florentia beneath today’s Piazza della Repubblica and why this point remains central to Florence.',
    eyebrow: 'Roman history',
    headline: 'The Roman forum beneath the square',
    lead:
      'Piazza della Repubblica is the most useful place for explaining that Florence’s centre is not accidental: this was the area of the forum of Roman Florentia and the ordering axes of the ancient city.',
    updatedLabel: 'Historical page updated on 2 November 2026',
    mapLabel: 'Open the present-day square',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'History', href: pathFor('en', 'storia') },
      { label: 'Roman forum', href: pathFor('en', 'storia/foro-romano') }
    ],
    facts: [
      { label: 'Core theme', value: 'centre of Roman Florentia' },
      { label: 'Useful lens', value: 'cardo, decumanus and urban persistence' },
      { label: 'Why it matters', value: 'it explains why the square still feels central' }
    ],
    sections: [
      {
        title: 'Why this is described as the forum',
        body: [
          'Saying that Piazza della Repubblica occupies the centre of Roman Florentia is not just an antiquarian detail. It explains why this point still behaves as a natural hub in the historic centre.',
          'The present square does not preserve the forum as a fully legible ancient site, but it does inherit its structural location within the city.'
        ]
      },
      {
        title: 'Cardo, decumanus and orientation',
        body: [
          'For a visitor, cardo and decumanus are helpful mainly because they explain order. Even after centuries of rebuilding, the logic of the main axes still shapes the easiest movements through the heart of Florence.',
          'That is one reason the square works so well as a starting point towards the Duomo, Signoria and the commercial streets.'
        ]
      },
      {
        title: 'How to use this during the visit',
        body: [
          'The best way to use the Roman layer is not to hunt for the forum as if it were a single isolated monument, but to read the square as a place of very deep urban continuity.',
          'In practice, stop in the middle of the square, look at the directions that open around you and use that awareness to read the rest of central Florence.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Square history', href: pathFor('en', 'storia'), summary: 'The full framework linking Rome, the medieval market and the 19th-century rebuilding.' },
      { title: 'Old Market', href: pathFor('en', 'storia/mercato-vecchio'), summary: 'The next historical layer that occupied and transformed the same urban heart.' }
    ],
    faq: [
      { q: 'Are Roman remains of the forum clearly visible in the square?', a: 'Not as a simple open-air archaeological display. The main value for visitors is the urban position that still corresponds to the ancient centre.' },
      { q: 'Why is this useful for a traveller?', a: 'Because it improves orientation and shows that the square’s centrality is not only modern, but rooted in the city’s original structure.' }
    ],
    sources: [
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref },
      { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref },
      { label: 'City of Florence', href: comuneHref }
    ]
  },
  'storia/mercato-vecchio': {
    slug: 'storia/mercato-vecchio',
    title: 'Florence’s Old Market: the place before Piazza della Repubblica',
    description:
      'History of the Old Market in the area of Piazza della Repubblica, with market life, workshops, dense urban fabric and its disappearance in the 19th century.',
    eyebrow: 'Medieval history',
    headline: 'The Old Market before the square',
    lead:
      'Before today’s open square, this area was a dense world of streets, workshops and trade. Understanding the Old Market means understanding how radically the modern image of the place replaced what stood here before.',
    updatedLabel: 'Historical page updated on 2 November 2026',
    mapLabel: 'See the area today',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'History', href: pathFor('en', 'storia') },
      { label: 'Old Market', href: pathFor('en', 'storia/mercato-vecchio') }
    ],
    facts: [
      { label: 'Core theme', value: 'market life and erased quarters' },
      { label: 'Contrast', value: 'medieval density versus an open 19th-century square' },
      { label: 'Usefulness', value: 'it explains the loss of an entire urban landscape' }
    ],
    sections: [
      {
        title: 'A full centre, not an empty square',
        body: [
          'The Old Market area was dense, irregular and intensely urban. Shops, passages, commercial functions and daily life filled a space that visitors now perceive as broad and theatrical.',
          'That contrast is the first thing to keep in mind when looking at the square today.'
        ]
      },
      {
        title: 'Why the memory of the market still matters',
        body: [
          'The Old Market is not just a previous topographic phase. It is a key to understanding the long commercial continuity of central Florence. Even today many movements through the centre still resonate with that mercantile past.',
          'At the same time, its disappearance reminds us that the modern square comes from a real loss of historic urban fabric.'
        ]
      },
      {
        title: 'How to connect it to a visit today',
        body: [
          'Visitors can use this story in two ways: by looking at the square as a deliberately produced space rather than a natural one, and by linking the market theme to the nearby Porcellino and the surrounding commercial streets.',
          'That turns a simple photo stop into a genuine reading of the city.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Mercato del Porcellino', href: pathFor('en', 'dintorni/mercato-del-porcellino'), summary: 'The nearest place for continuing the story of historic Florentine markets.' },
      { title: '19th-century rebuilding', href: pathFor('en', 'storia/risanamento-ottocento'), summary: 'The phase that removes the Old Market and creates the new square.' }
    ],
    faq: [
      { q: 'Is the Old Market the same as the Porcellino market?', a: 'No. They are different places and phases, though they can be read together to understand the long market history of Florence.' },
      { q: 'Why is this page useful before visiting the square?', a: 'Because it helps you see the present square as a product of transformation, not as a space that always existed in this form.' }
    ],
    sources: [
      { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref },
      { label: 'Mercato del Porcellino', href: porcellinoFeelHref }
    ]
  },
  'storia/ghetto-ebraico': {
    slug: 'storia/ghetto-ebraico',
    title: 'The Jewish quarter in the area of Piazza della Repubblica: history and caution',
    description:
      'A careful guide to the history of the former Jewish quarter in the area of Piazza della Repubblica and the consequences of its urban erasure.',
    eyebrow: 'Urban memory',
    headline: 'The Jewish quarter and the square today',
    lead:
      'Writing about the former Jewish quarter in this area requires more care than many other historical topics. It is not enough to say that “something else used to be here”: the urban transformation also carried human and memorial loss.',
    updatedLabel: 'Historical page updated on 2 November 2026',
    mapLabel: 'Open the square today',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'History', href: pathFor('en', 'storia') },
      { label: 'Jewish quarter', href: pathFor('en', 'storia/ghetto-ebraico') }
    ],
    facts: [
      { label: 'Core theme', value: 'memory of an erased quarter' },
      { label: 'Care required', value: 'avoid simplified or picturesque treatment' },
      { label: 'Main link', value: 'the demolitions of the 19th-century rebuilding' }
    ],
    sections: [
      {
        title: 'Why this topic needs care',
        body: [
          'The modern square also contains the memory of the former Jewish quarter. This should not be turned into tourist anecdote. It is a complex social, religious and urban history, later marked by material erasure.',
          'For that reason the page avoids decorative storytelling and uses a more responsible urban-historical lens.'
        ]
      },
      {
        title: 'Demolition and loss of legibility',
        body: [
          'With the 19th-century transformation, that fabric was dismantled and is no longer directly readable in today’s open square. Precisely because of that absence, it matters to remember that the elegance of the present square also has a history of removal behind it.',
          'The language used here therefore tries to stay careful and precise.'
        ]
      },
      {
        title: 'How to place it within a visit',
        body: [
          'For visitors, this theme is useful mainly because it slows down easy judgement. Central Florence is not only monumental beauty, but also a layering of communities, uses and losses.',
          'It matters most if you are reading the square as urban history rather than as a photographic backdrop.'
        ],
        note:
          'This page remains deliberately cautious. For specialist depth, it is better to turn to dedicated historical studies and institutions focused on Jewish history in Florence.'
      }
    ],
    relatedLinks: [
      { title: '19th-century rebuilding', href: pathFor('en', 'storia/risanamento-ottocento'), summary: 'The urban context behind the demolition of the old fabric.' },
      { title: 'Old Market', href: pathFor('en', 'storia/mercato-vecchio'), summary: 'The other major historical layer erased by the making of the square.' }
    ],
    faq: [
      { q: 'Can visitors still see the former Jewish quarter in the present square?', a: 'Not in a direct and easy-to-read way. That disappearance is exactly why an attentive historical reading matters.' },
      { q: 'Why is the tone here so careful?', a: 'Because the topic concerns community memory and traumatic urban change, and should not be reduced to decorative curiosity.' }
    ],
    sources: [
      { label: 'City of Florence', href: comuneHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref },
      { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref }
    ]
  },
  'storia/risanamento-ottocento': {
    slug: 'storia/risanamento-ottocento',
    title: 'The 19th-century rebuilding of Florence: how Piazza della Repubblica took shape',
    description:
      'Demolition, capital-city ambitions and 19th-century urban rebuilding that gave shape to today’s Piazza della Repubblica.',
    eyebrow: 'Nineteenth century',
    headline: 'The rebuilding that created the modern square',
    lead:
      'Today’s Piazza della Repubblica belongs to the political and urban logic of the 19th century, when Florence as capital and the rebuilding of the centre produced a new, broader and more representational public space.',
    updatedLabel: 'Historical page updated on 2 November 2026',
    mapLabel: 'Look at the square today',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'History', href: pathFor('en', 'storia') },
      { label: '19th-century rebuilding', href: pathFor('en', 'storia/risanamento-ottocento') }
    ],
    facts: [
      { label: 'Core theme', value: '19th-century urban transformation' },
      { label: 'Main driver', value: 'the representation of a modern city' },
      { label: 'Result', value: 'demolition of the old fabric and a new monumentality' }
    ],
    sections: [
      {
        title: 'Florence as capital and a new urban image',
        body: [
          'To understand the present square, it helps to place it within the project of a Florence that wanted to present itself as a modern city. Open space, monumental language and ordered façades all belong to that ambition.',
          'Piazza della Repubblica is one of the clearest places where that ambition becomes visible.'
        ]
      },
      {
        title: 'What was sacrificed',
        body: [
          'The rebuilding did not produce only “improvements”. It also removed a complex historical fabric of market life, housing, social relations and accumulated urban memory.',
          'That is why the modern square should always be read together with the story of what it replaced.'
        ]
      },
      {
        title: 'How to read the square from this angle',
        body: [
          'When you look at the arcades, façades and the Arcone, try to see them as part of a public project for representing the city.',
          'This also explains why the square feels so different from many other Florentine spaces that retained stronger medieval forms.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Old Market', href: pathFor('en', 'storia/mercato-vecchio'), summary: 'The urban fabric replaced to make room for the new square.' },
      { title: 'The Arcone', href: pathFor('en', 'storia/arcone-vincenzo-micheli'), summary: 'The clearest symbol of the new urban stage set.' }
    ],
    faq: [
      { q: 'Is the square therefore mainly a 19th-century product?', a: 'Yes. In its present appearance it is chiefly the result of 19th-century rebuilding, even though it occupies a much older central site.' },
      { q: 'Why is the rebuilding term important here?', a: 'Because it summarises the demolition-and-reconstruction logic that redefined this part of central Florence.' }
    ],
    sources: [
      { label: 'City of Florence', href: comuneHref },
      { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref }
    ]
  },
  'storia/arcone-vincenzo-micheli': {
    slug: 'storia/arcone-vincenzo-micheli',
    title: 'The Arcone of Piazza della Repubblica: Vincenzo Micheli and the urban message',
    description:
      'How to read the Arcone of Piazza della Repubblica in Florence, the role of Vincenzo Micheli and the urban message carried by the structure.',
    eyebrow: 'Symbolic architecture',
    headline: 'The Arcone and the staging of the new square',
    lead:
      'The Arcone is the most recognisable sign of the modern square. It is not just a photo background: it stages the idea of a new urban centre that is ordered, monumental and consciously representational.',
    updatedLabel: 'Historical page updated on 2 November 2026',
    mapLabel: 'Open the square',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'History', href: pathFor('en', 'storia') },
      { label: 'The Arcone', href: pathFor('en', 'storia/arcone-vincenzo-micheli') }
    ],
    facts: [
      { label: 'Key element', value: 'signature façade of the modern square' },
      { label: 'Function', value: 'to represent the new urban face of the centre' },
      { label: 'Visitor use', value: 'best point for understanding the 19th-century stage set' }
    ],
    sections: [
      {
        title: 'More than a backdrop',
        body: [
          'Many visitors read the Arcone as a simple elegant background, but its weight is much stronger. It declares the new identity of the square as an open, ordered and monumental urban space.',
          'It speaks the language of 19th-century urban ambition more than that of medieval Florence.'
        ]
      },
      {
        title: 'Why connect it with Vincenzo Micheli',
        body: [
          'Naming the architect helps prevent the arch from becoming an anonymous urban object. Its presence belongs to a deliberate act of design.',
          'That perspective also helps explain the relationship between the Arcone and the wider remaking of the square.'
        ]
      },
      {
        title: 'Where to stop and read it',
        body: [
          'The best moment is not only the frontal photograph. It is also worth watching the Arcone while entering the square, when the passage from street to open space reveals its scenic role.',
          'That is one of the clearest ways to understand why the square functions both as a hub and as an urban stage.'
        ]
      }
    ],
    relatedLinks: [
      { title: '19th-century rebuilding', href: pathFor('en', 'storia/risanamento-ottocento'), summary: 'The wider urban context that makes the Arcone so important.' },
      { title: 'Column of Abundance', href: pathFor('en', 'storia/colonna-abbondanza'), summary: 'The other material marker that helps explain the square’s centrality.' }
    ],
    faq: [
      { q: 'Is the Arcone the main monument of the square?', a: 'It is certainly the most recognisable architectural sign of the present square and the most useful for understanding its 19th-century image.' },
      { q: 'Is it worth pausing to study it slowly?', a: 'Yes. It is one of the places where visitors can most clearly feel the passage between medieval city and modern urban stage.' }
    ],
    sources: [
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref },
      { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref },
      { label: 'City of Florence', href: comuneHref }
    ]
  },
  'storia/colonna-abbondanza': {
    slug: 'storia/colonna-abbondanza',
    title: 'The Column of Abundance: a sign of Florence’s centre',
    description:
      'History and meaning of the Column of Abundance in Piazza della Repubblica, between civic continuity and market memory.',
    eyebrow: 'Markers of the square',
    headline: 'The Column of Abundance',
    lead:
      'The Column of Abundance is one of the smaller but more eloquent elements of the square. It links the present centre to the long civic and commercial history of this site.',
    updatedLabel: 'Historical page updated on 2 November 2026',
    mapLabel: 'Open the square',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'History', href: pathFor('en', 'storia') },
      { label: 'Column of Abundance', href: pathFor('en', 'storia/colonna-abbondanza') }
    ],
    facts: [
      { label: 'Core theme', value: 'continuity of the urban centre' },
      { label: 'Useful lens', value: 'material marker rather than spectacular monument' },
      { label: 'Connection', value: 'market memory and civic centrality' }
    ],
    sections: [
      {
        title: 'Why it matters even though it is small',
        body: [
          'The column does not dominate the square like the Arcone, and that is precisely why it helps change scale. Instead of looking only at the large stage set, visitors can focus on a material sign of the long continuity of the site.',
          'It holds together market memory, civic centrality and urban identity.'
        ]
      },
      {
        title: 'A useful key for reading the square',
        body: [
          'Looking at the Column of Abundance helps visitors understand that Piazza della Repubblica is not only a 19th-century product. Its centre continues to carry older layers of meaning.',
          'That makes it especially useful in short visits, when you want to grasp the sense of the place quickly.'
        ]
      },
      {
        title: 'How to fit it into a short stop',
        body: [
          'If you only have a few minutes, pair the column with the Arcone. Together they show the two registers of the square: continuity of centrality and the representation of the modern city.',
          'It is one of the simplest and most effective pairings for understanding the square on site.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'The Arcone', href: pathFor('en', 'storia/arcone-vincenzo-micheli'), summary: 'The large scenic sign that reads well alongside the column.' },
      { title: 'Roman forum', href: pathFor('en', 'storia/foro-romano'), summary: 'The long view of urban centrality that makes the column so meaningful.' }
    ],
    faq: [
      { q: 'Is it worth looking for the Column of Abundance during a short visit?', a: 'Yes. It is one of the quickest ways to connect the present square with its longer urban history.' },
      { q: 'Should it be seen as an isolated monument?', a: 'It works best as part of the wider reading of the square, together with the Arcone and the history of the site.' }
    ],
    sources: [
      { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref },
      { label: 'City of Florence', href: comuneHref }
    ]
  },
  'storia/caffe-letterari-futurismo': {
    slug: 'storia/caffe-letterari-futurismo',
    title: 'Literary cafés and futurism in Piazza della Repubblica',
    description:
      'Why the historic cafés of Piazza della Repubblica matter to the literary and cultural life of Florence between the 19th and 20th centuries.',
    eyebrow: 'Cultural history',
    headline: 'The literary cafés and the modern life of the square',
    lead:
      'Piazza della Repubblica is not only a tourist crossroads. For decades its cafés were places of writing, encounter and public discussion. This page reads that cultural dimension without turning it into postcard folklore.',
    updatedLabel: 'Historical page updated on 2 November 2026',
    mapLabel: 'Open the square',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'History', href: pathFor('en', 'storia') },
      { label: 'Literary cafés', href: pathFor('en', 'storia/caffe-letterari-futurismo') }
    ],
    facts: [
      { label: 'Core theme', value: 'the square as a space of cultural sociability' },
      { label: 'Useful period', value: 'between the 19th and 20th centuries' },
      { label: 'Main link', value: 'historic cafés and the image of modern Florence' }
    ],
    sections: [
      {
        title: 'Why the cafés matter historically',
        body: [
          'The cafés of the square should not be read only as places to stop for a drink. They are spaces of conversation, visibility and urban identity, which makes them part of the history of the square itself.',
          'That is exactly why they appear in both the practical guide pages and the historical section of the site.'
        ]
      },
      {
        title: 'Literature, art and the image of modernity',
        body: [
          'Between the 19th and 20th centuries, the square and its cafés became an environment suited to new forms of cultural sociability. Referring to literary cafés and futurism helps place the square within a Florence that is not only monumental, but also modern and intellectual.',
          'The page deliberately avoids reducing this to a simple list of names. The urban role of the phenomenon matters more.'
        ]
      },
      {
        title: 'How to use this during a visit',
        body: [
          'If you stop in the square or in one of its historic cafés, try reading them as an extension of public space. They are not only elegant interiors, but part of how the square has been lived and narrated.',
          'That perspective enriches even a short stop, especially in the late afternoon or evening.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Historic cafés', href: pathFor('en', 'caffe-storici'), summary: 'The practical guide to the three most representative cafés of the square.' },
      { title: 'Square history', href: pathFor('en', 'storia'), summary: 'The broader framework for placing the cultural history of the cafés.' }
    ],
    faq: [
      { q: 'Does this page replace the practical café guide?', a: 'No. The focus here is historical and cultural. For deciding where to stop, the practical historic-cafés page is more useful.' },
      { q: 'Why does futurism appear in a guide to the square?', a: 'Because it helps show that the square has also belonged to the cultural modernity of Florence, not only to its monumental image.' }
    ],
    sources: [
      { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref },
      { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref },
      { label: 'Google Maps · square', href: mapsHref }
    ]
  },
  'dintorni/orsanmichele': {
    slug: 'dintorni/orsanmichele',
    title: 'Orsanmichele near Piazza della Repubblica: why it is worth the detour',
    description:
      'Guide to Orsanmichele starting from Piazza della Repubblica, with history, museum logic, guild sculpture, tickets and timing.',
    eyebrow: 'Close to the square',
    headline: 'Orsanmichele',
    lead:
      'Orsanmichele is one of the best detours from Piazza della Repubblica: extremely close, dense with meaning and ideal for linking markets, guilds, sculpture and medieval Florence.',
    updatedLabel: 'Nearby page updated on 2 November 2026',
    mapLabel: 'Open the starting square',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Nearby sights', href: pathFor('en', 'dintorni') },
      { label: 'Orsanmichele', href: pathFor('en', 'dintorni/orsanmichele') }
    ],
    facts: [
      { label: 'Walking time', value: 'about 2-4 minutes' },
      { label: 'Best for', value: 'medieval history, sculpture, compact but rich visits' },
      { label: 'Check first', value: 'opening times, access and tickets for the day' }
    ],
    sections: [
      {
        title: 'Why it is such a strong stop',
        body: [
          'Orsanmichele concentrates several essential Florence themes in a very small space: religious function, guild history, monumental sculpture and a strategic position between the Duomo and Signoria.',
          'That is why it is far richer than its short distance from the square might suggest.'
        ]
      },
      {
        title: 'When it makes sense to include it',
        body: [
          'It fits best when you want to give the walk a more explicit historical-artistic tone, or when you want a compact stop between Piazza della Repubblica and Piazza della Signoria.',
          'It also works well on days when you want to alternate outdoor urban space and a more concentrated interior visit.'
        ]
      },
      {
        title: 'What to check before going',
        body: [
          'Orsanmichele is a stop worth checking carefully every time. Tickets, opening times and temporary access rules can change.',
          'For practical planning, the official Bargello Museums site is the safest place to confirm the day’s conditions.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Piazza della Signoria', href: pathFor('en', 'dintorni/piazza-della-signoria'), summary: 'The natural civic continuation after Orsanmichele.' },
      { title: 'Nearby sights', href: pathFor('en', 'dintorni'), summary: 'The wider overview of nearby stops that can be combined on foot.' }
    ],
    faq: [
      { q: 'Is Orsanmichele suitable for a short visit?', a: 'Yes. Its closeness and density make it one of the best short but meaningful detours from the square.' },
      { q: 'Should I check tickets in advance?', a: 'Yes. It is wise to verify the latest access and ticket conditions before the visit.' }
    ],
    sources: [
      { label: 'Bargello Museums · Orsanmichele', href: orsanmicheleOfficialHref },
      { label: 'FeelFlorence · Orsanmichele', href: 'https://www.feelflorence.it/es/node/67609' },
      { label: 'Google Maps · square', href: mapsHref }
    ]
  },
  'dintorni/duomo': {
    slug: 'dintorni/duomo',
    title: 'From Piazza della Repubblica to Florence’s Duomo',
    description:
      'How to connect Piazza della Repubblica with the Duomo of Florence, with route logic, what to expect, tickets and the difference between an exterior read and a full visit.',
    eyebrow: 'Major nearby landmark',
    headline: 'The Duomo from the square',
    lead:
      'The Duomo is the most natural next stop for many visitors leaving Piazza della Repubblica, but not every Duomo visit is the same. There is a quick urban reading of the exterior, and there is a full visit that involves passes, time slots and planning.',
    updatedLabel: 'Nearby page updated on 2 November 2026',
    mapLabel: 'Open the starting square',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Nearby sights', href: pathFor('en', 'dintorni') },
      { label: 'Duomo', href: pathFor('en', 'dintorni/duomo') }
    ],
    facts: [
      { label: 'Walking time', value: 'about 4-6 minutes' },
      { label: 'Setting', value: 'façade, Baptistery, Bell Tower, museum and dome' },
      { label: 'Check first', value: 'passes, time slots and current access rules' }
    ],
    sections: [
      {
        title: 'A nearby stop, but not a simple one',
        body: [
          'In route terms, the Duomo is very easy to reach. In visit terms, it is one of the most complex places in Florence because it combines multiple monuments, queues, tickets and reservations.',
          'That is why it helps to separate a panoramic-exterior stop from a structured full visit of the complex.'
        ]
      },
      {
        title: 'When the exterior is enough',
        body: [
          'If your time is limited, reaching the Duomo from the square just to read the exterior complex can already be very rewarding. It gives strong architecture, urban orientation and an immediate contrast with Piazza della Repubblica.',
          'That is often the smartest choice in a packed half day.'
        ]
      },
      {
        title: 'When more planning is needed',
        body: [
          'If you want climbs, multiple interiors or a full monumental visit, you need to check the current passes, times and rules on the official site.',
          'That matters particularly for the dome, the bell tower and any capacity-limited route.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'From the Duomo to the square', href: pathFor('en', 'come-arrivare/dal-duomo'), summary: 'The reverse route, useful for understanding the relationship between the two places.' },
      { title: 'Itineraries', href: pathFor('en', 'itinerari'), summary: 'The routes that combine square and Duomo most effectively.' }
    ],
    faq: [
      { q: 'Is the Duomo worth visiting even without tickets?', a: 'Yes. Even an exterior reading of the complex is worth the very short walk from the square.' },
      { q: 'Should official Duomo tickets always be checked in advance?', a: 'Yes, especially if you are aiming for the dome, bell tower or a fuller timed visit.' }
    ],
    sources: [
      { label: 'Opera di Santa Maria del Fiore', href: duomoOfficialHref },
      { label: 'Official Duomo tickets', href: duomoTicketsHref },
      { label: 'Google Maps · square', href: mapsHref }
    ]
  },
  'dintorni/piazza-della-signoria': {
    slug: 'dintorni/piazza-della-signoria',
    title: 'Piazza della Signoria from Piazza della Repubblica: the civic continuation',
    description:
      'How to walk from Piazza della Repubblica to Piazza della Signoria and why this is the most natural civic continuation through central Florence.',
    eyebrow: 'A few minutes away',
    headline: 'Piazza della Signoria',
    lead:
      'If the Duomo is the major religious-monumental pole, Piazza della Signoria is the most natural civic continuation from Piazza della Repubblica. It is the best choice when you want to give the walk a stronger political, historical and sculptural tone.',
    updatedLabel: 'Nearby page updated on 2 November 2026',
    mapLabel: 'Open the starting square',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Nearby sights', href: pathFor('en', 'dintorni') },
      { label: 'Piazza della Signoria', href: pathFor('en', 'dintorni/piazza-della-signoria') }
    ],
    facts: [
      { label: 'Walking time', value: 'about 5-7 minutes' },
      { label: 'Best for', value: 'Palazzo Vecchio, the Loggia dei Lanzi and public sculpture' },
      { label: 'Useful route', value: 'through the Orsanmichele area towards Florence’s civic heart' }
    ],
    sections: [
      {
        title: 'Why the link feels so natural',
        body: [
          'Moving from Piazza della Repubblica to Piazza della Signoria is almost narrative. You leave a space of modern urban representation and arrive in the great civic heart of Florence.',
          'That is one reason the connection works so well even in short visits.'
        ]
      },
      {
        title: 'What you actually find there',
        body: [
          'Piazza della Signoria is not a single attraction, but a compact concentration of strong elements: Palazzo Vecchio, the Loggia dei Lanzi and a powerful outdoor sculptural landscape.',
          'It works both as a stop in itself and as a threshold to museums and palace interiors.'
        ]
      },
      {
        title: 'When to choose it instead of the Duomo',
        body: [
          'If you want Florence’s great religious-monumental image, the Duomo is the obvious answer. If you want civic history, urban government and outdoor sculpture, Signoria is often the stronger choice.',
          'Many visitors do best by making one of the two a major stop and treating the other more lightly.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Orsanmichele', href: pathFor('en', 'dintorni/orsanmichele'), summary: 'The richest intermediate stop between the square and Signoria.' },
      { title: 'Ponte Vecchio', href: pathFor('en', 'dintorni/ponte-vecchio'), summary: 'The next natural extension if you want to continue towards the Arno.' }
    ],
    faq: [
      { q: 'Is it better to go to Signoria or the Duomo from the square?', a: 'That depends on your interest: Duomo for the religious-monumental complex, Signoria for civic history and public sculpture.' },
      { q: 'Do I need to book anything to enjoy the square itself?', a: 'No for the open square. Reservations only matter if you want museum or tower access with regulated entry.' }
    ],
    sources: [
      { label: 'FeelFlorence · Piazza della Signoria', href: piazzaSignoriaFeelHref },
      { label: 'Palazzo Vecchio - FeelFlorence', href: 'https://www.feelflorence.it/en/points-interest/palazzo-vecchio-monumental-rooms' },
      { label: 'Google Maps · square', href: mapsHref }
    ]
  },
  'dintorni/palazzo-strozzi': {
    slug: 'dintorni/palazzo-strozzi',
    title: 'Palazzo Strozzi near Piazza della Repubblica: when to include it',
    description:
      'Guide to Palazzo Strozzi starting from Piazza della Repubblica, with exhibitions, reservations, rainy-day logic and its role in a central Florence walk.',
    eyebrow: 'Exhibitions and architecture',
    headline: 'Palazzo Strozzi',
    lead:
      'Palazzo Strozzi is a very different nearby stop from the Duomo or Signoria. It is less of an immediate urban icon, but excellent when you want to add an exhibition, a Renaissance courtyard or a more sheltered cultural segment to the visit.',
    updatedLabel: 'Nearby page updated on 2 November 2026',
    mapLabel: 'Open the starting square',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Nearby sights', href: pathFor('en', 'dintorni') },
      { label: 'Palazzo Strozzi', href: pathFor('en', 'dintorni/palazzo-strozzi') }
    ],
    facts: [
      { label: 'Walking time', value: 'about 3-5 minutes' },
      { label: 'Best for', value: 'temporary exhibitions, rain, Renaissance architecture' },
      { label: 'Check first', value: 'current programme and reservation needs' }
    ],
    sections: [
      {
        title: 'Why choose it',
        body: [
          'Palazzo Strozzi works best when you want a specific cultural stop rather than only a flowing urban walk. It is especially strong on rainy days or when a current exhibition justifies the detour.',
          'From the centre of Piazza della Repubblica the insertion is easy because the walk is so short.'
        ]
      },
      {
        title: 'When it makes more sense than other stops',
        body: [
          'It makes more sense than the Duomo or Signoria when your goal is not the classic image of Florence, but a specific exhibition or a more focused architectural environment.',
          'It is also a good option if you want to alternate outdoor movement with a concentrated indoor segment without leaving the centre.'
        ]
      },
      {
        title: 'What to verify first',
        body: [
          'Palazzo Strozzi changes significantly according to the show currently on. Content, visit length and real interest all depend on the present programme.',
          'That is why it is worth opening the official site before the visit and checking whether the stop truly serves your day.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Itineraries', href: pathFor('en', 'itinerari'), summary: 'See when Palazzo Strozzi fits best into a half day or a rainy-day route.' },
      { title: 'Nearby sights', href: pathFor('en', 'dintorni'), summary: 'The wider overview for comparing it with other nearby stops.' }
    ],
    faq: [
      { q: 'Is Palazzo Strozzi a good rainy-day stop?', a: 'Yes. It is one of the most sensible pairings with Piazza della Repubblica when the weather turns bad.' },
      { q: 'Do I always need to book?', a: 'That depends on the exhibition and the season, so the official site is the right place to check.' }
    ],
    sources: [
      { label: 'Palazzo Strozzi', href: palazzoStrozziHref },
      { label: 'FeelFlorence · Palazzo Strozzi', href: 'https://www.feelflorence.it/en/node/12044' },
      { label: 'Google Maps · square', href: mapsHref }
    ]
  },
  'dintorni/mercato-del-porcellino': {
    slug: 'dintorni/mercato-del-porcellino',
    title: 'Mercato del Porcellino from Piazza della Repubblica: shopping and market history',
    description:
      'Guide to Mercato del Porcellino starting from Piazza della Repubblica, with market history, nearby-walk logic and what to expect today.',
    eyebrow: 'Nearby markets',
    headline: 'Mercato del Porcellino',
    lead:
      'Mercato del Porcellino is a very close stop that works well when you want to connect Piazza della Repubblica with the commercial history of Florence, while also adding a more informal and walkable segment.',
    updatedLabel: 'Nearby page updated on 2 November 2026',
    mapLabel: 'Open the starting square',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Nearby sights', href: pathFor('en', 'dintorni') },
      { label: 'Mercato del Porcellino', href: pathFor('en', 'dintorni/mercato-del-porcellino') }
    ],
    facts: [
      { label: 'Walking time', value: 'about 3-5 minutes' },
      { label: 'Best for', value: 'market history, shopping, a brief stop' },
      { label: 'Helpful link', value: 'memory of the Old Market and urban commerce' }
    ],
    sections: [
      {
        title: 'Why it is more than a tourist stop',
        body: [
          'Many visitors reach the Porcellino only for its popular and photogenic side, but it is also useful because it brings the market theme back into the centre of Florence.',
          'Starting from Piazza della Repubblica, that connection becomes especially interesting because of the memory of the Old Market.'
        ]
      },
      {
        title: 'When to include it in the walk',
        body: [
          'It works well as a short step between the square and Ponte Vecchio, or as a lighter deviation when you want to mix historical reading with something more informal.',
          'It is a very practical choice if you do not want to overload the walk with another museum or full monument complex.'
        ]
      },
      {
        title: 'What to expect in reality',
        body: [
          'Today the place has a strongly commercial and tourist-facing character. That makes it more useful, not less, if you read it with two lenses at once: present-day market function and the longer continuity of trade in the Florentine centre.',
          'That double reading makes it more rewarding than a simple passing stop.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Old Market', href: pathFor('en', 'storia/mercato-vecchio'), summary: 'The historical page that explains why the Porcellino matters so much beside Piazza della Repubblica.' },
      { title: 'Ponte Vecchio', href: pathFor('en', 'dintorni/ponte-vecchio'), summary: 'The most natural continuation if you want to keep walking towards the Arno.' }
    ],
    faq: [
      { q: 'Is the Porcellino useful even if I do not want to shop?', a: 'Yes. It still helps you read the commercial tradition of the centre and its link with the area of Piazza della Repubblica.' },
      { q: 'Is it a long stop?', a: 'Usually not. It works very well as a brief detour within a larger central walk.' }
    ],
    sources: [
      { label: 'FeelFlorence · Mercato del Porcellino', href: porcellinoFeelHref },
      { label: 'Mercato del Porcellino', href: porcellinoOfficialHref },
      { label: 'Google Maps · square', href: mapsHref }
    ]
  },
  'dintorni/ponte-vecchio': {
    slug: 'dintorni/ponte-vecchio',
    title: 'From Piazza della Repubblica to Ponte Vecchio: a walk towards the Arno',
    description:
      'How to continue from Piazza della Repubblica to Ponte Vecchio, when it makes sense and what to expect between bridge history, shops and riverside views.',
    eyebrow: 'Towards the Arno',
    headline: 'Ponte Vecchio',
    lead:
      'Ponte Vecchio is the most recognisable continuation for visitors who want to extend a walk from Piazza della Repubblica towards the river. It is a strong ending for short, evening and photography-focused routes.',
    updatedLabel: 'Nearby page updated on 2 November 2026',
    mapLabel: 'Open the starting square',
    mapHref: mapsHref,
    breadcrumbs: [
      pageLabel('en', homeLabel('en')),
      { label: 'Nearby sights', href: pathFor('en', 'dintorni') },
      { label: 'Ponte Vecchio', href: pathFor('en', 'dintorni/ponte-vecchio') }
    ],
    facts: [
      { label: 'Walking time', value: 'about 7-10 minutes' },
      { label: 'Best for', value: 'evening walks, photography and a strong ending' },
      { label: 'Theme', value: 'historic bridge, shops and the axis towards the river' }
    ],
    sections: [
      {
        title: 'Why it works so well from here',
        body: [
          'Starting from Piazza della Repubblica, Ponte Vecchio arrives at the right moment. After a square that works as a place of pause and orientation, the visitor can continue towards one of Florence’s most iconic river-facing landmarks.',
          'The route is short enough to stay light, but rich enough to feel like a genuine extension of the walk.'
        ]
      },
      {
        title: 'What lies beyond the icon',
        body: [
          'Ponte Vecchio is not only a bridge to see once. It is also a point of transition between the civic centre, the commercial axis and the Arno relationship.',
          'That is why it is best treated as the end segment of an itinerary rather than only as a photo destination.'
        ]
      },
      {
        title: 'When to include it',
        body: [
          'It works especially well in the late afternoon and evening, but also in short visits when you want to close with one of Florence’s strongest images.',
          'If time is limited, it is often better to use it as the final stop after Signoria or the Porcellino rather than trying to combine it with too many other pauses.'
        ]
      }
    ],
    relatedLinks: [
      { title: 'Piazza della Signoria', href: pathFor('en', 'dintorni/piazza-della-signoria'), summary: 'The civic stop that leads naturally towards the bridge.' },
      { title: 'Itineraries', href: pathFor('en', 'itinerari'), summary: 'Routes that use Ponte Vecchio as the natural closing point.' }
    ],
    faq: [
      { q: 'Is Ponte Vecchio too far from Piazza della Repubblica for a short visit?', a: 'No. It remains comfortably walkable and is one of the easiest and most rewarding extensions of a visit to the square.' },
      { q: 'Is it better by day or in the evening?', a: 'That depends on the tone of the visit, but late afternoon and evening often make it a particularly effective ending.' }
    ],
    sources: [
      { label: 'FeelFlorence · Ponte Vecchio', href: ponteVecchioFeelHref },
      { label: 'FeelFlorence · Florence and its river', href: 'https://www.feelflorence.it/en/experiences-itineraries/one-bridge-next-florence-and-its-river' },
      { label: 'Google Maps · square', href: mapsHref }
    ]
  },
  'come-arrivare/da-piazza-della-signoria': {
    slug: 'come-arrivare/da-piazza-della-signoria',
    title: 'From Piazza della Signoria to Piazza della Repubblica: walking route',
    description: 'How to walk from Piazza della Signoria to Piazza della Repubblica, passing through the Orsanmichele area and reading Florence’s civic core.',
    eyebrow: 'From the civic heart',
    headline: 'From Piazza della Signoria to Piazza della Repubblica',
    lead: 'This is one of the most natural links in central Florence: from the civic and sculptural heart of Signoria you return to a more open square suited to reorienting yourself, pausing or changing direction.',
    updatedLabel: 'Route updated on 2 November 2026',
    mapLabel: 'Open the arrival point',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('en', homeLabel('en')), { label: 'Getting there', href: pathFor('en', 'come-arrivare') }, { label: 'From Piazza della Signoria', href: pathFor('en', 'come-arrivare/da-piazza-della-signoria') }],
    facts: [{ label: 'Indicative distance', value: 'about 450 m' }, { label: 'Walking time', value: '5-7 minutes' }, { label: 'Useful reading', value: 'from civic centre to orientation square' }],
    sections: [
      { title: 'The simplest connection', body: ['The easiest route passes through the Orsanmichele area and returns towards the more open part of the centre. It is short, intuitive and full of urban continuity.', 'That makes it work equally well as a return after an intense Signoria visit or as a transition towards a pause or a new plan.'] },
      { title: 'When returning to the square makes sense', body: ['Returning to Piazza della Repubblica makes sense when you want to rebalance the visit after a zone dense with civic symbols and public sculpture.', 'It is also useful if you want to decide more calmly whether to continue towards the Duomo, the historic cafés or Palazzo Strozzi.'] },
      { title: 'How to use it inside the visit', body: ['Think of this segment as an intelligent reset, not just a transfer. The arrival square changes the tone of the walk and often makes the visit more sustainable.', 'If you are on a short itinerary, this is one of the easiest links to integrate without overloading the route.'] }
    ],
    relatedLinks: [{ title: 'Piazza della Signoria', href: pathFor('en', 'dintorni/piazza-della-signoria'), summary: 'The dedicated page for the departure point and its visit logic.' }, { title: 'Nearby sights', href: pathFor('en', 'dintorni'), summary: 'To decide where to go after returning to the square.' }],
    faq: [{ q: 'Is this route suitable for a short visit too?', a: 'Yes. It is short and connects two of the most useful central nodes without breaking the rhythm.' }, { q: 'Is it worth stopping again in the square after Signoria?', a: 'Often yes. The square works well as a rebalancing point and as a place to choose the next stop.' }],
    sources: [{ label: 'FeelFlorence · Piazza della Signoria', href: piazzaSignoriaFeelHref }, { label: 'Google Maps · square', href: mapsHref }]
  },
  'come-arrivare/dall-aeroporto-di-firenze': {
    slug: 'come-arrivare/dall-aeroporto-di-firenze',
    title: 'From Florence airport to Piazza della Repubblica',
    description: 'How to reach Piazza della Repubblica from Florence airport, with tramway, taxi, the last stretch on foot and the checks that matter.',
    eyebrow: 'City airport',
    headline: 'From Florence airport',
    lead: 'From Florence’s airport the key is not only reaching the centre, but understanding where transport ends and where the final pedestrian approach to Piazza della Repubblica begins.',
    updatedLabel: 'Route updated on 2 November 2026',
    mapLabel: 'Open the arrival point',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('en', homeLabel('en')), { label: 'Getting there', href: pathFor('en', 'come-arrivare') }, { label: 'From Florence airport', href: pathFor('en', 'come-arrivare/dall-aeroporto-di-firenze') }],
    facts: [{ label: 'Core theme', value: 'urban transfer plus final walking stretch' }, { label: 'Typical choice', value: 'tramway or taxi' }, { label: 'Check first', value: 'real schedules, stops and traffic conditions' }],
    sections: [
      { title: 'First reach the centre, then the square', body: ['The common mistake is to treat Piazza della Repubblica as a direct destination from the airport. In practice it is better to aim first for a convenient central access point, then complete the arrival on foot.', 'That logic applies both to the tramway and to taxi or transfer options.'] },
      { title: 'When to choose tramway or taxi', body: ['The tramway is often the clearest option if you want a predictable urban transfer. A taxi can make more sense with luggage, awkward times or a strong need to reduce waiting and changes.', 'In both cases, the final minutes towards the square are usually pedestrian.'] },
      { title: 'What to check before departure', body: ['Real schedules, disruptions, traffic, weather and luggage all affect the transfer more than many visitors expect.', 'For a simpler day, it helps to decide in advance whether you want to optimise for cost, linearity or comfort.'] }
    ],
    relatedLinks: [{ title: 'How to get there', href: pathFor('en', 'come-arrivare'), summary: 'The full overview of map point, address and the final central approach.' }, { title: 'From Santa Maria Novella', href: pathFor('en', 'come-arrivare/da-santa-maria-novella'), summary: 'Useful if your transfer first brings you to the station area.' }],
    faq: [{ q: 'Can I arrive directly in front of the square from the airport?', a: 'Usually not. The most realistic logic is to reach the centre first and then complete the last stretch on foot.' }, { q: 'What is the easiest choice with luggage?', a: 'Often taxi or transfer, but it depends on the time of day and how much you want to reduce waiting and changes.' }],
    sources: [{ label: 'Florence airport', href: florenceAirportHref }, { label: 'Florence tramway', href: tramviaHref }, { label: 'Google Maps · square', href: mapsHref }]
  },
  'come-arrivare/dall-aeroporto-di-pisa': {
    slug: 'come-arrivare/dall-aeroporto-di-pisa',
    title: 'From Pisa airport to Piazza della Repubblica Florence',
    description: 'How to organise the transfer from Pisa airport to Florence before the final arrival at Piazza della Repubblica.',
    eyebrow: 'Longer transfer',
    headline: 'From Pisa airport',
    lead: 'Reaching Piazza della Repubblica from Pisa requires two separate decisions: first the connection to Florence, then the best way into the historic centre and on to the square.',
    updatedLabel: 'Route updated on 2 November 2026',
    mapLabel: 'Open the arrival point',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('en', homeLabel('en')), { label: 'Getting there', href: pathFor('en', 'come-arrivare') }, { label: 'From Pisa airport', href: pathFor('en', 'come-arrivare/dall-aeroporto-di-pisa') }],
    facts: [{ label: 'Core theme', value: 'intercity transfer plus final central access' }, { label: 'Typical hinge point', value: 'the Santa Maria Novella area' }, { label: 'Check first', value: 'timings, connections and delay margin' }],
    sections: [
      { title: 'The real structure of the journey', body: ['From Pisa you are not organising a simple urban move, but a transfer in two phases. First you need to reach Florence properly; only after that does it make sense to think about Piazza della Repubblica.', 'Keeping those phases separate makes the whole route easier to understand.'] },
      { title: 'Why Santa Maria Novella often matters', body: ['Many routes from Pisa recombine around the Santa Maria Novella area. From there, the walk to the square becomes much easier to read, even with luggage.', 'That is why the SMN page often works as the best second step.'] },
      { title: 'How to avoid unnecessary stress', body: ['With arrivals from Pisa, having margin matters. Connections, delays and travel fatigue count for more than on a normal city transfer.', 'If the day is already long, it is usually better to favour a linear central arrival and skip overly tight combinations.'] }
    ],
    relatedLinks: [{ title: 'From Santa Maria Novella', href: pathFor('en', 'come-arrivare/da-santa-maria-novella'), summary: 'The most useful final step if your transfer brings you to the station area.' }, { title: 'Itineraries', href: pathFor('en', 'itinerari'), summary: 'To choose a realistic visit format after a longer transfer.' }],
    faq: [{ q: 'Does it make sense to aim directly at the square from Pisa without thinking about the station area?', a: 'Usually not. It is often simpler to think first about the best arrival into Florence and only then about the final stretch through the centre.' }, { q: 'Is this transfer suitable for a very short visit?', a: 'Only if the day’s logistics are truly favourable. In many cases it is better to keep the plan very light.' }],
    sources: [{ label: 'Pisa Airport', href: pisaAirportHref }, { label: 'Florence airport', href: florenceAirportHref }, { label: 'Google Maps · square', href: mapsHref }]
  },
  accessibilita: {
    slug: 'accessibilita',
    title: 'Accessibility at Piazza della Repubblica Florence',
    description: 'Guide to accessibility in Piazza della Repubblica, with surfaces, wheels, strollers, pauses and how to prepare a simpler central Florence visit.',
    eyebrow: 'Simpler visit',
    headline: 'Accessibility and the easier route',
    lead: 'Piazza della Repubblica can be one of the more workable points in central Florence for reduced mobility, wheels or strollers, but comfort depends a lot on how you prepare the arrival and on how compressed the rest of the visit is.',
    updatedLabel: 'Practical page updated on 2 November 2026',
    mapLabel: 'Open the square',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('en', homeLabel('en')), { label: 'Accessibility', href: pathFor('en', 'accessibilita') }],
    facts: [{ label: 'Core theme', value: 'a relatively legible space in the historic centre' }, { label: 'Best for', value: 'strollers, wheels, short pauses and resets' }, { label: 'Assess first', value: 'surfaces, crowd levels and total route length' }],
    sections: [
      { title: 'Why the square helps', body: ['Compared with many tighter streets, the square offers a more open and more legible space. That helps not only orientation, but also the ability to stop and reset the rhythm.', 'For many visitors that flexibility is the main advantage.'] },
      { title: 'What can complicate the visit', body: ['In the historic centre, surfaces, crowding, diversions and total route length matter a great deal. Even a square that looks simple can become tiring if the wider visit is overloaded with too many consecutive extensions.', 'That is why a shorter but clearer route often works better.'] },
      { title: 'How to prepare a more comfortable visit', body: ['The best preparation is to separate arrival, pause and at most one nearby extension. That turns the square into a practical base rather than a compulsory passage inside an overly dense route.', 'With wheels or reduced mobility, leaving margin is usually more important than trying to cover more ground.'] }
    ],
    relatedLinks: [{ title: 'How to get there', href: pathFor('en', 'come-arrivare'), summary: 'To choose the simplest central approach before the visit.' }, { title: 'With children', href: pathFor('en', 'itinerari/con-bambini'), summary: 'Many of the pause and flexibility rules also help with strollers or wheels.' }],
    faq: [{ q: 'Is Piazza della Repubblica easier than other parts of the centre?', a: 'Often yes, especially as a place for orientation and short pauses, but comfort also depends on the wider route you build around it.' }, { q: 'Should it be combined with many other stops in the same outing?', a: 'Usually not. It works best as a base with only one genuinely necessary nearby extension.' }],
    sources: [{ label: 'City of Florence', href: accessibilityComuneHref }, { label: 'Google Maps · square', href: mapsHref }]
  },
  'giostra-bambini': {
    slug: 'giostra-bambini',
    title: 'The carousel in Piazza della Repubblica: how to fit it into a visit',
    description: 'Guide to the Piazza della Repubblica carousel, including when to use it as a pause with children and how not to let it unbalance the visit.',
    eyebrow: 'Family pause',
    headline: 'The carousel without making it the whole visit',
    lead: 'The carousel is one of the most recognisable elements of the square for families, but it usually works best as a pause inside the visit rather than as a separate destination.',
    updatedLabel: 'Practical page updated on 2 November 2026',
    mapLabel: 'Open the square',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('en', homeLabel('en')), { label: 'Children’s carousel', href: pathFor('en', 'giostra-bambini') }],
    facts: [{ label: 'Best for', value: 'families with younger children' }, { label: 'Best use', value: 'brief pause inside a shorter route' }, { label: 'Check first', value: 'real timing, crowd level and weather' }],
    sections: [
      { title: 'Why it appeals so strongly', body: ['Inside a very central historic square, the carousel introduces a light and immediate element that children recognise instantly. That can lower the tension of a visit that might otherwise feel too adult or too long.', 'For many families, that rebalancing is the real value.'] },
      { title: 'How to use it well', body: ['The carousel works best as a short pause between arrival, orientation and at most one nearby extension.', 'If it becomes an excuse to pile too many more stops into the same outing, it loses much of its practical benefit.'] },
      { title: 'What to check first', body: ['With children, real conditions always matter: weather, queue, group energy and available time.', 'Rather than planning it as a rigid stop, it works better as a positive option if the day allows it.'] }
    ],
    relatedLinks: [{ title: 'With children', href: pathFor('en', 'itinerari/con-bambini'), summary: 'The most useful page for building a family visit that stays sustainable.' }, { title: 'Accessibility', href: pathFor('en', 'accessibilita'), summary: 'For visitors also moving with a stroller and wanting a simpler route.' }],
    faq: [{ q: 'Is it worth going to the square only for the carousel?', a: 'Usually not. It works better as part of a short, flexible central visit.' }, { q: 'With children is it better to pause here first or push straight to other monuments?', a: 'Often it is better to use the carousel and the square to read the group’s energy before deciding whether to extend the route.' }],
    sources: [{ label: 'Google Maps · square', href: mapsHref }, { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref }]
  },
  'caffe-storici/gilli': {
    slug: 'caffe-storici/gilli',
    title: 'Caffè Gilli in Piazza della Repubblica: when to choose it',
    description: 'Guide to Caffè Gilli in Piazza della Repubblica, with history, pastry logic, the best time of day and how to fit it into the visit.',
    eyebrow: 'Single café page',
    headline: 'Caffè Gilli',
    lead: 'Gilli is often the name visitors associate most quickly with the square. It makes the most sense when you want to combine the history of the place, pastry culture and a pause that stays extremely close to the centre of the visit.',
    updatedLabel: 'Page updated on 2 November 2026',
    mapLabel: 'Open the square',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('en', homeLabel('en')), { label: 'Historic cafés', href: pathFor('en', 'caffe-storici') }, { label: 'Gilli', href: pathFor('en', 'caffe-storici/gilli') }],
    facts: [{ label: 'Best use', value: 'breakfast, pastry, historic pause' }, { label: 'Position', value: 'directly on the square' }, { label: 'Why choose it', value: 'continuity between coffee ritual and urban setting' }],
    sections: [
      { title: 'When it makes the most sense', body: ['Gilli works especially well in the morning or early afternoon, when you want a stop that combines coffee tradition, sweets and the reading of the square.', 'It is less a “strategic” choice and more an immediately recognisable atmosphere choice.'] },
      { title: 'What to expect from the stop', body: ['Rather than asking whether it is abstractly better than the others, it is more useful to decide whether you want exactly the kind of continuity Gilli offers between square, display, pastry and ritual.', 'For many visitors that is the decisive factor.'] },
      { title: 'What to verify every time', body: ['Opening hours, seating, service, menu and prices should always be checked directly with the venue before the visit.', 'The guide helps with orientation, but it does not replace the real conditions of the day.'] }
    ],
    relatedLinks: [{ title: 'Historic cafés', href: pathFor('en', 'caffe-storici'), summary: 'The neutral comparison with Paszkowski and Giubbe Rosse.' }, { title: 'Breakfast in the square', href: pathFor('en', 'colazione-in-piazza'), summary: 'To judge whether Gilli really matches the moment of your day.' }],
    faq: [{ q: 'Is Gilli the best café for breakfast?', a: 'Often yes, especially if you want to give weight to pastry and the historical dimension of the stop.' }, { q: 'Is it worth it even without a long seated break?', a: 'Yes, if your main goal is to read the atmosphere of the square through one of its most recognisable names.' }],
    sources: [{ label: 'Google Maps · square', href: mapsHref }, { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref }]
  },
  'caffe-storici/paszkowski': {
    slug: 'caffe-storici/paszkowski',
    title: 'Paszkowski in Piazza della Repubblica: a slower and more evening pause',
    description: 'Guide to Paszkowski in Piazza della Repubblica, with atmosphere, the best moment and how to place it inside a slower central walk.',
    eyebrow: 'Single café page',
    headline: 'Paszkowski',
    lead: 'Paszkowski is the name that makes the most sense when the pause should not be merely quick. It works well for visitors looking for a longer stop, a late-afternoon moment in the square or a slightly more evening tone.',
    updatedLabel: 'Page updated on 2 November 2026',
    mapLabel: 'Open the square',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('en', homeLabel('en')), { label: 'Historic cafés', href: pathFor('en', 'caffe-storici') }, { label: 'Paszkowski', href: pathFor('en', 'caffe-storici/paszkowski') }],
    facts: [{ label: 'Best use', value: 'longer pause, late afternoon, atmosphere' }, { label: 'Position', value: 'on the square' }, { label: 'Why choose it', value: 'slower rhythm and a more lingering mode of stay' }],
    sections: [
      { title: 'When it is the right choice', body: ['Paszkowski fits when you are not simply crossing the square but actually want to dwell in it for a while. Late afternoon is often the moment that suits it best.', 'It is less a technical stop and more a rhythm choice.'] },
      { title: 'What kind of pause it suggests', body: ['Here the pause makes sense if you want to feel the square as a place of stay, not only as a transit node. That makes it particularly suitable for slower or evening walks.', 'If your time is extremely limited, another option may suit better.'] },
      { title: 'What to check before deciding', body: ['As with any historic café, real conditions, availability and service should be checked directly.', 'The guide helps mainly by clarifying whether Paszkowski fits the moment of your day.'] }
    ],
    relatedLinks: [{ title: 'Aperitivo in the square', href: pathFor('en', 'aperitivo-in-piazza'), summary: 'The most useful page if you are choosing a late-afternoon pause.' }, { title: 'Photography and evening', href: pathFor('en', 'itinerari/fotografia-e-sera'), summary: 'To place Paszkowski inside a slower evening walk.' }],
    faq: [{ q: 'Is Paszkowski more suited to evening than morning?', a: 'Often yes, because it works well when the visit slows down and the square becomes more about atmosphere than orientation.' }, { q: 'Does it still work for a quick stop?', a: 'It can, but its real value usually emerges better in less hurried pauses.' }],
    sources: [{ label: 'Google Maps · square', href: mapsHref }, { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref }]
  },
  'caffe-storici/giubbe-rosse': {
    slug: 'caffe-storici/giubbe-rosse',
    title: 'Giubbe Rosse in Piazza della Repubblica: the literary side of the square',
    description: 'Guide to Giubbe Rosse in Piazza della Repubblica, with literary memory, cultural identity and the best moment to stop.',
    eyebrow: 'Single café page',
    headline: 'Giubbe Rosse',
    lead: 'Giubbe Rosse matters most to visitors who want their pause in the square to carry a more cultural and literary flavour. Here the choice is not only gastronomic or practical, but also narrative.',
    updatedLabel: 'Page updated on 2 November 2026',
    mapLabel: 'Open the square',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('en', homeLabel('en')), { label: 'Historic cafés', href: pathFor('en', 'caffe-storici') }, { label: 'Giubbe Rosse', href: pathFor('en', 'caffe-storici/giubbe-rosse') }],
    facts: [{ label: 'Best use', value: 'literary curiosity, cultural pause' }, { label: 'Position', value: 'directly on the square' }, { label: 'Why choose it', value: 'memory of sociability and cultural modernity' }],
    sections: [
      { title: 'When to choose it properly', body: ['Giubbe Rosse makes the most sense when your interest in the square is not only practical but cultural. It is the right choice if you want to feel the continuity between place, literary memory and urban identity.', 'That is its strongest difference from the other two major names.'] },
      { title: 'What kind of stop it suggests', body: ['Here the stop easily becomes part of the story of the square. For that reason it works well even without a very long stay if your goal is to read the place more deeply.', 'It is less a service choice and more a meaning choice.'] },
      { title: 'What to verify before going', body: ['As always, opening, service and real conditions should be confirmed directly.', 'This page mainly exists to explain why Giubbe Rosse speaks to one kind of visitor more than another.'] }
    ],
    relatedLinks: [{ title: 'Literary cafés', href: pathFor('en', 'storia/caffe-letterari-futurismo'), summary: 'The most useful historical frame for understanding this place.' }, { title: 'Historic cafés', href: pathFor('en', 'caffe-storici'), summary: 'The full comparison with Gilli and Paszkowski.' }],
    faq: [{ q: 'Is Giubbe Rosse the best choice for visitors interested in the cultural history of the square?', a: 'Often yes, because it most clearly activates the literary and intellectual reading of the place.' }, { q: 'Do I need a long stop to appreciate it?', a: 'Not necessarily. Even a short pause can be enough if your interest is mainly cultural.' }],
    sources: [{ label: 'Google Maps · square', href: mapsHref }, { label: 'Visit Tuscany · Piazza della Repubblica', href: visitTuscanyPlaceHref }]
  },
  'colazione-in-piazza': {
    slug: 'colazione-in-piazza',
    title: 'Breakfast in Piazza della Repubblica Florence: when to stop',
    description: 'How to choose breakfast in Piazza della Repubblica, with the difference between a quick pause and a more historic morning stop.',
    eyebrow: 'Morning in the square',
    headline: 'Breakfast in Piazza della Repubblica',
    lead: 'Breakfast in the square makes sense when the morning needs to open the visit well rather than slow it down too much. The key decision is not only where to stop, but whether this is really the right moment to stop.',
    updatedLabel: 'Practical page updated on 2 November 2026',
    mapLabel: 'Open the square',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('en', homeLabel('en')), { label: 'Breakfast in the square', href: pathFor('en', 'colazione-in-piazza') }],
    facts: [{ label: 'Moment', value: 'morning' }, { label: 'Key choice', value: 'quick pause or more ritual start' }, { label: 'Best for', value: 'visitors who want to begin calmly without losing the centre' }],
    sections: [
      { title: 'When stopping really helps', body: ['It makes sense to have breakfast in the square if the pause helps you enter the visit with the right rhythm. If the morning is already very full, shifting the stop elsewhere may be better.', 'The best choice depends more on rhythm than on the venue name.'] },
      { title: 'Quick stop or historic café', body: ['The main difference is between a functional breakfast and one you want to feel as part of the story of the square.', 'In the first case, speed matters; in the second, a historic setting and a few more minutes may be worth it.'] },
      { title: 'How not to unbalance the morning', body: ['The common mistake is letting the pause run too long when the day still needs to take shape. The best breakfast is the one that opens the route instead of consuming it.', 'After the stop, it helps to choose one clear direction immediately.'] }
    ],
    relatedLinks: [{ title: 'Gilli', href: pathFor('en', 'caffe-storici/gilli'), summary: 'The most coherent choice if you want pastry and the ritual side of breakfast.' }, { title: '30 minutes', href: pathFor('en', 'itinerari/30-minuti'), summary: 'To see when the morning should stay brief and legible.' }],
    faq: [{ q: 'Is it better to have breakfast here or before arriving?', a: 'That depends on the rhythm of the morning. In the square it makes sense if you want the pause to be part of the visit already.' }, { q: 'Is breakfast here more practical or more atmospheric?', a: 'It can be either, but it helps to decide in advance which one you actually need.' }],
    sources: [{ label: 'Google Maps · square', href: mapsHref }, { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref }]
  },
  'aperitivo-in-piazza': {
    slug: 'aperitivo-in-piazza',
    title: 'Aperitivo in Piazza della Repubblica Florence: when it makes sense',
    description: 'How to choose an aperitivo in Piazza della Repubblica, with late-afternoon atmosphere, pause logic and the right continuation afterwards.',
    eyebrow: 'Late afternoon',
    headline: 'Aperitivo in Piazza della Repubblica',
    lead: 'An aperitivo in the square makes sense when the visit needs to slow down and change tone. It is not the same as any other pause: it is a choice about atmosphere, rhythm and how the day ends.',
    updatedLabel: 'Practical page updated on 2 November 2026',
    mapLabel: 'Open the square',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('en', homeLabel('en')), { label: 'Aperitivo in the square', href: pathFor('en', 'aperitivo-in-piazza') }],
    facts: [{ label: 'Moment', value: 'late afternoon and early evening' }, { label: 'Best for', value: 'visitors who want to slow the visit down' }, { label: 'Key choice', value: 'really stop or use the square as a passage towards the evening' }],
    sections: [
      { title: 'When it is worth stopping', body: ['An aperitivo makes sense if the square has already become part of your rhythm and not only somewhere you passed through. If you are still rushing between stops, delaying the pause is often wiser.', 'Here, the time of day matters more than the venue name.'] },
      { title: 'What kind of atmosphere to look for', body: ['Late afternoon in the square works when you want to watch the change in light, flow and urban mood.', 'That makes it closer to an evening walk than to the simple consumption of a drink.'] },
      { title: 'How to finish after it', body: ['After an aperitivo, it is usually better to do little but do it well: remain in the square, move towards Signoria or extend towards Ponte Vecchio.', 'Trying to add too many more stops often ruins exactly what the aperitivo should provide: a shift of tone.'] }
    ],
    relatedLinks: [{ title: 'Paszkowski', href: pathFor('en', 'caffe-storici/paszkowski'), summary: 'The page most aligned with a longer and more evening-oriented pause.' }, { title: 'Photography and evening', href: pathFor('en', 'itinerari/fotografia-e-sera'), summary: 'To place the aperitivo inside a slower walk into the evening.' }],
    faq: [{ q: 'Is an aperitivo in the square a good way to close the visit?', a: 'Often yes, especially if you want to shift the centre into a more atmospheric experience.' }, { q: 'Is it better to stop or continue straight towards Ponte Vecchio?', a: 'That depends on the moment. If the square is already working well, stopping may be the smarter choice.' }],
    sources: [{ label: 'Google Maps · square', href: mapsHref }, { label: 'FeelFlorence · Piazza della Repubblica', href: feelFlorencePlaceHref }]
  },
  'street-food-vicino': {
    slug: 'street-food-vicino',
    title: 'Street food near Piazza della Repubblica Florence',
    description: 'Where to look for street food near Piazza della Repubblica, with quick-pause logic and how to fit it into a central Florence walk.',
    eyebrow: 'Quick pause',
    headline: 'Street food near the square',
    lead: 'Street food near Piazza della Repubblica makes sense when you need a fast, less formal and more mobile pause without turning the centre into a long hunt for tables or reservations.',
    updatedLabel: 'Practical page updated on 2 November 2026',
    mapLabel: 'Open the square',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('en', homeLabel('en')), { label: 'Street food nearby', href: pathFor('en', 'street-food-vicino') }],
    facts: [{ label: 'Best use', value: 'quick lunch or informal pause' }, { label: 'Best for', value: 'visitors who want to keep moving' }, { label: 'Rule', value: 'stay on a very short detour' }],
    sections: [
      { title: 'When it really makes sense', body: ['Street food works when the pause needs to be quick and the centre should remain the main character of the day.', 'If you instead want to slow down, observe the square or make the pause part of the experience, a historic café or seated stop will make more sense.'] },
      { title: 'How not to lose the route', body: ['The best pause is the one that asks for only a very short detour and lets you re-enter the walk easily. In this part of the centre it matters not to turn hunger into route drift.', 'That is why the logic of the walk matters more than the name of any one point.'] },
      { title: 'Where it leads afterwards', body: ['After a quick pause, it usually makes sense to continue towards the Porcellino, Signoria or Ponte Vecchio, that is, along directions that still support a more informal rhythm.', 'It is especially useful in shorter routes or fuller days.'] }
    ],
    relatedLinks: [{ title: 'Restaurants nearby', href: pathFor('en', 'ristoranti-vicino'), summary: 'To judge when a seated stop makes more sense than a quick pause.' }, { title: 'Mercato del Porcellino', href: pathFor('en', 'dintorni/mercato-del-porcellino'), summary: 'The most natural continuation if you want to keep the walk more commercial and informal.' }],
    faq: [{ q: 'Is street food a good idea in this area?', a: 'Yes, if you need a short and functional pause that does not slow the rest of the visit too much.' }, { q: 'Is street food better than an aperitivo?', a: 'That depends on the time of day: street food if you want to keep moving, aperitivo if you want to slow down properly.' }],
    sources: [{ label: 'Google Maps · square', href: mapsHref }, { label: 'Mercato del Porcellino', href: porcellinoOfficialHref }]
  },
  'dintorni/vie-shopping-storiche': {
    slug: 'dintorni/vie-shopping-storiche',
    title: 'Historic shopping streets near Piazza della Repubblica',
    description: 'Via dei Calzaiuoli and Via Tornabuoni starting from Piazza della Repubblica, with shopping logic, urban walking and when they fit the visit.',
    eyebrow: 'Urban walking',
    headline: 'The historic shopping streets',
    lead: 'The shopping streets near Piazza della Repubblica are not only about buying things. They also help you read central Florence as a lived, commercial and representational urban space.',
    updatedLabel: 'Nearby page updated on 2 November 2026',
    mapLabel: 'Open the starting square',
    mapHref: mapsHref,
    breadcrumbs: [pageLabel('en', homeLabel('en')), { label: 'Nearby sights', href: pathFor('en', 'dintorni') }, { label: 'Historic shopping streets', href: pathFor('en', 'dintorni/vie-shopping-storiche') }],
    facts: [{ label: 'Key streets', value: 'Via dei Calzaiuoli and Via Tornabuoni' }, { label: 'Best for', value: 'urban walking, observation, light shopping' }, { label: 'When to choose them', value: 'when you want something less monumental and more lived-in' }],
    sections: [
      { title: 'Two different walking logics', body: ['Via dei Calzaiuoli makes more sense as a lively and direct connecting axis between major central poles. Via Tornabuoni tends to speak more about urban display, elegance and a slower pace.', 'Choosing one or the other genuinely changes the tone of the walk.'] },
      { title: 'When to include them', body: ['These streets work well when you do not want another monument but another layer of city. They are especially useful in lighter half days, evening walks or passages between two major stops.', 'In that sense, Piazza della Repubblica is an excellent starting point.'] },
      { title: 'What not to expect', body: ['They are not the best choice if your only goal is to “tick off” attractions. Their value lies in the urban fabric, commercial continuity and the way the centre allows itself to be crossed.', 'If you want highly concentrated historical-artistic content, other stops are stronger.'] }
    ],
    relatedLinks: [{ title: 'Nearby sights', href: pathFor('en', 'dintorni'), summary: 'The wider overview of nearby places to compare against these streets.' }, { title: 'Mercato del Porcellino', href: pathFor('en', 'dintorni/mercato-del-porcellino'), summary: 'The other side of commercial Florence, more popular and more compact.' }],
    faq: [{ q: 'Do these streets still make sense if I am not shopping?', a: 'Yes, because they mainly help you read the centre as a commercial and urban space, not only as a shopping area.' }, { q: 'Which is better, Via dei Calzaiuoli or Via Tornabuoni?', a: 'That depends on tone: the first is more about flow and connection, the second about elegance and a slower pace.' }],
    sources: [{ label: 'FeelFlorence · Shopping in Florence', href: shoppingFeelHref }, { label: 'Google Maps · square', href: mapsHref }]
  }
};

export const sectionSlugs = [...Object.keys(itPages), ...nearbySlugs];

export function getSectionPage(lang: Lang, slug: string): SectionPageData | undefined {
  const dictionary = lang === 'it' ? itPages : enPages;
  const existing = dictionary[slug];
  return existing ? enrichNearbyPage(lang, existing) : getNearbyPage(lang, slug);
}

export function listSectionPaths(lang: Lang): string[] {
  return sectionSlugs.map((slug) => pathFor(lang, slug));
}
