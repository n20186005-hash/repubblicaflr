import type { Lang } from '../i18n/ui';
import type { SectionPageData } from './section-pages';
import { nearbyRows } from './nearby-places';
import media from './nearby-media.json';
import { nearbyAdmission } from './nearby-admission';
import { getNearbyRating } from './nearby-ratings';
import { getNearbyEditorial } from './nearby-editorial';

const operators: Record<string, [string, string]> = {
  uffizi: ['Gallerie degli Uffizi', 'https://www.uffizi.it/'],
  musefirenze: ['MUS.E', 'https://musefirenze.it/'],
  bargello: ['Musei del Bargello', 'https://bargellomusei.it/'],
  santacroce: ['Opera di Santa Croce', 'https://www.santacroceopera.it/'],
  smn: ['Complesso di Santa Maria Novella', 'https://www.smn.it/'],
  sanlorenzo: ['Opera Medicea Laurenziana', 'https://operamedicealaurenziana.org/'],
  accademia: ['Galleria dell’Accademia di Firenze', 'https://www.galleriaaccademiafirenze.it/'],
  museitoscana: ['Direzione regionale Musei nazionali Toscana', 'https://museitoscana.cultura.gov.it/'],
  central: ['Mercato Centrale', 'https://www.mercatocentrale.it/firenze/'],
  markets: ['Comune di Firenze', 'https://www.comune.fi.it/'],
  innocenti: ['Istituto degli Innocenti', 'https://www.museodeglinnocenti.it/'],
  santospirito: ['Comunità Agostiniana di Santo Spirito', 'https://www.basilicasantospirito.it/'],
  sanminiato: ['Abbazia di San Miniato al Monte', 'https://www.sanminiatoalmonte.it/'],
  ognissanti: ['Rettoria Ognissanti', 'https://chiesaognissanti.it/'],
  public: ['Comune di Firenze', 'https://www.comune.fi.it/'],
  garden: ['Comune di Firenze', 'https://www.feelflorence.it/'],
  bardini: ['Fondazione CR Firenze', 'https://www.villabardini.it/'],
  buonarroti: ['Fondazione Casa Buonarroti', 'https://www.casabuonarroti.it/'],
  galileo: ['Museo Galileo', 'https://www.museogalileo.it/'],
  specola: ['Sistema Museale di Ateneo – Università di Firenze', 'https://www.sma.unifi.it/'],
  laurenziana: ['Biblioteca Medicea Laurenziana', 'https://www.bmlonline.it/']
};

const management: Record<string, [string, string]> = {
  'palazzo-medici-riccardi': [
    'La Città Metropolitana di Firenze possiede e gestisce il palazzo; Fondazione MUS.E cura i servizi al pubblico del museo.',
    'The Metropolitan City of Florence owns and manages the palace; Fondazione MUS.E handles museum visitor services.'
  ],
  'palazzo-vecchio': [
    'Il Museo di Palazzo Vecchio fa parte dei Musei Civici Fiorentini del Comune di Firenze; Fondazione MUS.E cura i servizi di visita.',
    'Palazzo Vecchio Museum is part of the City of Florence’s civic museum network; Fondazione MUS.E handles visitor services.'
  ],
  'museo-novecento': [
    'Museo Novecento fa parte dei Musei Civici Fiorentini del Comune di Firenze, con servizi al pubblico a cura di Fondazione MUS.E.',
    'Museo Novecento is part of the City of Florence’s civic museum network, with visitor services provided by Fondazione MUS.E.'
  ],
  'santa-maria-del-carmine': [
    'La visita museale alla Cappella Brancacci è organizzata nell’ambito dei Musei Civici Fiorentini, con servizi a cura di Fondazione MUS.E.',
    'The Brancacci Chapel visit is organised through Florence’s civic museums, with services provided by Fondazione MUS.E.'
  ],
  ognissanti: [
    'La Rettoria di Ognissanti, presso il convento dei Francescani, cura gli orari della chiesa e le celebrazioni.',
    'The Ognissanti rectory at the Franciscan convent handles church opening hours and services.'
  ],
  'mercato-centrale': [
    'Il mercato di San Lorenzo ospita i banchi alimentari al piano terra. Mercato Centrale Firenze gestisce l’offerta di ristorazione al piano superiore, con orari propri.',
    'San Lorenzo Market houses food stalls on the ground floor. Mercato Centrale Firenze operates the upstairs dining area on a separate schedule.'
  ],
  'santissima-annunziata': [
    'La basilica è il santuario mariano dei Servi di Maria, la comunità religiosa che vi celebra le funzioni.',
    'The basilica is the Marian shrine of the Servite friars, the religious community that holds services here.'
  ],
  'badia-fiorentina': [
    'La Fraternità Monastica di Gerusalemme anima la vita liturgica della Badia Fiorentina.',
    'The Monastic Fraternity of Jerusalem leads worship at the Badia Fiorentina.'
  ],
  'santa-trinita': [
    'La basilica appartiene alla tradizione monastica vallombrosana e accoglie le celebrazioni della comunità religiosa.',
    'The basilica belongs to the Vallombrosan monastic tradition and hosts services for its religious community.'
  ],
  'palazzo-rucellai': [
    'La sosta riguarda il prospetto del palazzo storico, visibile dallo spazio pubblico di Via della Vigna Nuova.',
    'This stop focuses on the historic palace façade, visible from the public street of Via della Vigna Nuova.'
  ]
};
const metropolitanSource = 'https://www.cittametropolitana.fi.it/wp-content/uploads/DD.-1037_05-05-2025.pdf#page=2';
const cityRoutes = 'https://www.at-bus.it/en/travel/lines-and-timetables/firenze';

const existingPlaces: Record<string, [string, string, string]> = {
  orsanmichele: ['Complesso di Orsanmichele', 'Via dell’Arte della Lana', 'bargello'],
  duomo: ['Cattedrale di Santa Maria del Fiore', 'Piazza del Duomo', 'duomo'],
  'piazza-della-signoria': ['Piazza della Signoria', 'Piazza della Signoria', 'public'],
  'palazzo-strozzi': ['Palazzo Strozzi', 'Piazza Strozzi', 'strozzi'],
  'mercato-del-porcellino': ['Mercato del Porcellino', 'Via Porta Rossa', 'markets'],
  'ponte-vecchio': ['Ponte Vecchio', 'Ponte Vecchio', 'public']
};
operators.duomo = ['Opera di Santa Maria del Fiore', 'https://duomo.firenze.it/'];
operators.strozzi = ['Fondazione Palazzo Strozzi', 'https://www.palazzostrozzi.org/'];

const pathFor = (lang: Lang, slug: string) => `${lang === 'it' ? '' : '/en'}/${slug}/`;
const destination = (name: string, entry: string) => encodeURIComponent(`${name}, ${entry}, Firenze, Italia`);
const mapFor = (query: string) => `https://www.google.com/maps/search/?api=1&query=${query}`;
const walkTo = (query: string) => `https://www.google.com/maps/dir/?api=1&origin=Piazza+della+Repubblica%2C+Firenze&destination=${query}&travelmode=walking`;
export const nearbySlugs = nearbyRows.map(([id]) => `dintorni/${id}`);

export function nearbyLinks(lang: Lang) {
  return nearbyRows.map(([id, nameIt, nameEn, , , , , it, en]) => ({
    title: lang === 'it' ? nameIt : nameEn,
    href: pathFor(lang, `dintorni/${id}`),
    summary: lang === 'it' ? it : en
  }));
}

export function getNearbyPage(lang: Lang, slug: string): SectionPageData | undefined {
  const index = nearbySlugs.indexOf(slug);
  if (index < 0) return undefined;
  const [id, nameIt, nameEn, entry, route, minutes, operatorKey, it, en] = nearbyRows[index];
  const italian = lang === 'it';
  const name = italian ? nameIt : nameEn;
  const city = italian ? 'Firenze' : 'Florence';
  const lead = italian ? it : en;
  const { history, photo: photoPosition, advice } = getNearbyEditorial(id, lang);
  const operator = operators[id] ?? operators[operatorKey];
  const [article, photo] = media[id as keyof typeof media];
  const rating = getNearbyRating(lang, id);
  const mapName = id === 'santa-maria-del-carmine' ? 'Cappella Brancacci'
    : id === 'santa-maria-novella' ? 'Basilica di Santa Maria Novella' : nameIt;
  const query = destination(mapName, entry);
  const mapHref = rating?.mapHref ?? mapFor(query);
  const outdoor = ['public', 'exterior'].includes(operatorKey);
  const market = ['central', 'markets'].includes(operatorKey);
  const church = ['church', 'sanminiato', 'santospirito'].includes(operatorKey);
  const standardHours = outdoor
    ? (italian ? 'Tappa all’aperto, senza orario di visita.' : 'Outdoor stop with no visitor schedule.')
    : market
      ? (italian ? 'Passa al mattino per i banchi alimentari.' : 'Visit in the morning for the food stalls.')
      : church
        ? (italian ? 'Organizza la visita fuori dalle funzioni liturgiche.' : 'Plan your visit around church services.')
        : (italian ? 'Controlla il calendario di visita prima di partire.' : 'Check the visitor calendar before you set out.');
  const standardTickets = outdoor || market
    ? (italian ? 'La sosta non richiede un biglietto.' : 'No ticket is needed for this stop.')
    : church
      ? (italian ? 'Verifica se cappelle o visite guidate richiedono un biglietto.' : 'Check whether chapels or guided tours require a ticket.')
      : (italian ? 'Consulta tariffe e turni sul sito del complesso.' : 'Check admission prices and entry slots on the venue’s website.');
  const venue = {
    ognissanti: {
      hours: italian ? '9:00–13:00 e 15:00–19:30; chiuso il martedì.' : '9 am–1 pm and 3–7:30 pm; closed on Tuesday.',
      tickets: standardTickets,
      url: 'https://chiesaognissanti.it/'
    },
    uffizi: {
      hours: italian ? 'Da martedì a domenica 8:15–18:30.' : 'Tuesday to Sunday, 8:15 am–6:30 pm.',
      tickets: italian ? 'Intero €25 il giorno della visita, €29 in prevendita.' : 'Standard admission €25 on the day, €29 in advance.',
      url: 'https://www.uffizi.it/en/the-uffizi'
    },
    'palazzo-pitti': {
      hours: italian ? 'Da martedì a domenica 8:15–18:30.' : 'Tuesday to Sunday, 8:15 am–6:30 pm.',
      tickets: italian ? 'Intero €16 il giorno della visita, €19 in prevendita.' : 'Standard admission €16 on the day, €19 in advance.',
      url: 'https://www.uffizi.it/en/pitti-palace'
    },
    boboli: {
      hours: italian ? 'Apertura alle 8:15, chiusura stagionale. Ultimo ingresso un’ora prima. Chiuso il primo e l’ultimo lunedì del mese.' : 'Opens at 8:15 am with seasonal closing times. Last entry one hour before closing. Closed on the first and last Monday of the month.',
      tickets: italian ? 'Intero €10 il giorno della visita, €13 in prevendita.' : 'Standard admission €10 on the day, €13 in advance.',
      url: 'https://www.uffizi.it/en/boboli-garden'
    }
  }[id];
  const admission = nearbyAdmission(id, italian);
  const hours = venue?.hours ?? admission?.hours ?? standardHours;
  const tickets = venue?.tickets ?? admission?.tickets ?? standardTickets;
  const admissionSources = admission ? [{ label: 'FeelFlorence', href: admission.source }] : [];
  const official = operator ? [{ label: operator[0], href: venue?.url ?? operator[1] }] : [];
  const managementText = management[id]?.[italian ? 0 : 1] ??
    (operator ? (italian ? `Per l’accesso e le informazioni di visita, il riferimento è ${operator[0]}.` : `For access and visitor information, contact ${operator[0]}.`) : undefined);
  const aboutLinks = id === 'palazzo-medici-riccardi'
    ? [...official, { label: 'Città Metropolitana di Firenze', href: metropolitanSource }]
    : official;
  const hillside = ['piazzale-michelangelo', 'giardino-rose', 'san-miniato'].includes(id);
  const transport = hillside
    ? (italian ? 'Per ridurre il tratto in salita, consulta le linee urbane 12 e 13 e cerca la fermata del piazzale. Da lì, segui a piedi le indicazioni per la tua tappa.' : 'To shorten the uphill walk, check routes 12 and 13 for the piazzale stop. Continue on foot from there.')
    : (italian ? 'Da Firenze Santa Maria Novella, il percorso a piedi via Piazza della Repubblica consente di raggiungere l’accesso indicato qui sotto.' : 'From Firenze Santa Maria Novella, walk via Piazza della Repubblica to reach the entrance listed below.');
  const links = nearbyLinks(lang);
  const stay = hillside
    ? (italian ? 'Scegli San Niccolò se vuoi iniziare la salita a piedi. Vicino a Santa Maria Novella puoi valutare gli autobus per il piazzale.' : 'Stay in San Niccolò to start the walk uphill. Near Santa Maria Novella, you can check buses to the piazzale.')
    : id === 'palazzo-pitti' || id === 'boboli' || route.includes('Ponte Santa Trinita')
      ? (italian ? 'Cerca una base nell’Oltrarno, tra Santo Spirito e Piazza de’ Pitti, per iniziare la visita senza attraversare il fiume.' : 'Base yourself in the Oltrarno between Santo Spirito and Piazza de’ Pitti to start without crossing the river.')
      : (italian ? 'Soggiorna tra il Duomo e Santa Maria Novella se vuoi muoverti a piedi tra questa tappa, la stazione e Piazza della Repubblica.' : 'Stay between the cathedral and Santa Maria Novella to walk between this stop, the station and Piazza della Repubblica.');
  const practical = church
    ? (italian ? 'Durante le funzioni lascia liberi la navata e gli ingressi. Tieni la voce bassa nelle cappelle.' : 'Keep aisles and entrances clear during services and speak quietly in the chapels.')
    : hillside || id === 'boboli' || id === 'bardini'
      ? (italian ? 'Tieni conto di salite e gradini: porta acqua e scegli scarpe con buona aderenza.' : 'Allow for uphill paths and steps. Bring water and wear shoes with good grip.')
      : market
        ? (italian ? 'Per una sosta ai banchi, arriva al mattino e lascia libero il passaggio durante la spesa.' : 'Visit the food stalls in the morning and keep aisles clear while shopping.')
        : (italian ? 'Controlla l’ultimo ingresso quando programmi la visita a fine giornata e tieni a portata di mano l’eventuale prenotazione.' : 'Check last entry for a late visit and keep your booking handy.');
  const facts = [
    { label: italian ? 'Indirizzo o accesso' : 'Address or entrance', value: `${entry}, ${city}` },
    { label: italian ? 'Tempo consigliato' : 'Suggested visit', value: `${minutes} min` },
    { label: italian ? 'Arrivo a piedi' : 'On foot', value: route },
    ...(operator ? [{ label: italian ? 'Informazioni di visita' : 'Visitor information', value: operator[0] }] : [])
  ];
  return {
    slug,
    title: italian ? `${name}, Firenze: visita e indicazioni` : `${name}, Florence: visitor guide and directions`,
    description: italian ? `Visita ${name} a Firenze: accesso da ${entry}, percorso a piedi, ${minutes} minuti consigliati e cosa osservare.` : `Visit ${name} in Florence: access from ${entry}, walking directions, a suggested ${minutes}-minute stop and what to look for.`,
    eyebrow: italian ? 'A piedi da Piazza della Repubblica' : 'Walk from Piazza della Repubblica',
    headline: name,
    lead,
    updatedLabel: hours,
    mapHref,
    mapLabel: italian ? 'Apri la mappa del luogo' : 'Open this location on the map',
    attractionName: name,
    rating,
    image: photo ? { src: `/images/dintorni/${id}.jpg`, alt: `${name}, ${city}`, source: photo } : undefined,
    breadcrumbs: [
      { label: italian ? 'Pagina iniziale' : 'Home', href: italian ? '/' : '/en/' },
      { label: italian ? 'Dintorni' : 'Nearby sights', href: pathFor(lang, 'dintorni') },
      { label: name, href: pathFor(lang, slug) }
    ],
    facts,
    sections: [
      {
        title: italian ? `Informazioni su ${name}` : `About ${name}`,
        body: managementText ? [managementText] : [history],
        links: aboutLinks
      },
      { title: italian ? 'Come organizzare la visita' : 'Planning your visit', body: [advice] },
      { title: italian ? 'Caratteristiche del luogo' : 'What defines this sight', body: [lead] },
      { title: italian ? 'Informazioni pratiche' : 'Visitor information at a glance', body: [], table: facts },
      { title: italian ? 'Orari di apertura' : 'Opening hours', body: [hours], links: [...official, ...admissionSources] },
      { title: italian ? 'Biglietti e prezzi' : 'Tickets and prices', body: [tickets], links: [...official, ...admissionSources] },
      {
        title: italian ? 'Come arrivare' : 'Getting there',
        body: [transport],
        links: hillside ? [{ label: 'Autolinee Toscane', href: cityRoutes }] : []
      },
      { title: italian ? 'Storia, architettura e dettagli da osservare' : 'History, architecture and what to look for', body: [history] },
      {
        title: italian ? 'Itinerario a piedi' : 'Walking itinerary',
        body: [],
        steps: [
          italian ? 'Parti da Piazza della Repubblica.' : 'Start at Piazza della Repubblica.',
          ...route.split(" → "),
          italian ? `Raggiungi ${entry}.` : `Continue to ${entry}.`
        ],
        links: [{ label: italian ? 'Indicazioni a piedi' : 'Walking directions', href: walkTo(query) }, ...(hillside ? [{ label: 'Autolinee Toscane', href: cityRoutes }] : [])]
      },
      { title: italian ? 'Prima della visita' : 'Before you visit', body: [practical] },
      { title: italian ? 'Dove fotografare' : 'Where to take photos', body: [photoPosition] },
      { title: italian ? 'Dove alloggiare' : 'Where to stay', body: [stay] },
      {
        title: italian ? 'Recensioni dei visitatori' : 'Visitor reviews',
        body: [],
        links: [{ label: italian ? 'Leggi le recensioni su Google Maps' : 'Read reviews on Google Maps', href: mapHref }]
      },
      {
        title: italian ? 'Indirizzo e mappa' : 'Address and map',
        body: [`${entry}, ${city}.`],
        links: [{ label: 'Google Maps', href: mapHref }]
      }
    ],
    relatedLinks: [links[(index + links.length - 1) % links.length], links[(index + 1) % links.length]],
    faq: [
      { q: italian ? 'Da dove si accede?' : 'Where do I arrive?', a: `${entry}, ${city}.` },
      { q: italian ? 'Quanto tempo conviene riservare?' : 'How long should I allow?', a: italian ? `Circa ${minutes} minuti, oltre al percorso a piedi.` : `About ${minutes} minutes, plus the walk.` },
      { q: italian ? 'Serve un biglietto?' : 'Do I need a ticket?', a: tickets },
      { q: italian ? 'Che cosa vale la pena osservare?' : 'What should I look for?', a: lead },
      { q: italian ? 'Come si arriva da Piazza della Repubblica?' : 'How do I walk from Piazza della Repubblica?', a: route },
      { q: italian ? 'Da dove conviene fotografare?' : 'Where is a good place for a photo?', a: photoPosition },
      { q: italian ? 'Cosa conviene fare se ho poco tempo?' : 'What should I prioritise if time is short?', a: advice },
      { q: italian ? 'Come organizzo l’arrivo senza auto?' : 'How do I get there without a car?', a: transport }
    ],
    sources: [...official, { label: italian ? 'Storia e caratteristiche' : 'History and features', href: article }]
  };
}

export function enrichNearbyPage(lang: Lang, page: SectionPageData): SectionPageData {
  if (page.slug === 'dintorni') return { ...page, childLinks: [...(page.childLinks ?? []), ...nearbyLinks(lang)] };
  if (!page.slug.startsWith('dintorni/')) return page;
  const id = page.slug.split('/')[1];
  const place = existingPlaces[id];
  const italian = lang === 'it';
  const city = italian ? 'Firenze' : 'Florence';
  const photo = media[id as keyof typeof media]?.[1];
  const image = photo ? { src: `/images/dintorni/${id}.jpg`, alt: id === 'mercato-del-porcellino' ? (italian ? 'Loggia del Mercato Nuovo in una fotografia del 1928–1929 circa' : 'Loggia del Mercato Nuovo in a photograph from around 1928–1929') : `${page.headline}, ${city}`, source: photo } : page.image;
  if (!place && id === 'vie-shopping-storiche') {
    const streetLinks = ['Via dei Calzaiuoli', 'Via de’ Tornabuoni'].map((street) => ({
      label: street, href: mapFor(destination(street, street))
    }));
    return {
      ...page,
      image,
      sections: [
        { title: italian ? 'Informazioni pratiche' : 'Visitor information at a glance', body: [], table: page.facts },
        ...page.sections,
        { title: italian ? 'Indirizzi e mappe' : 'Street locations and maps', body: [], links: streetLinks }
      ]
    };
  }
  if (!place) return page;
  const [name, entry, operatorKey] = place;
  const [operator, official] = operators[operatorKey];
  const query = destination(name, entry);
  const rating = getNearbyRating(lang, id);
  const mapHref = rating?.mapHref ?? mapFor(query);
  const admission = nearbyAdmission(id, italian);
  const open = ['piazza-della-signoria', 'ponte-vecchio'].includes(id);
  const hours = admission?.hours ?? (open
    ? (italian ? 'Spazio pubblico all’aperto, senza orario di visita.' : 'Outdoor public space with no visitor schedule.')
    : undefined);
  const tickets = admission?.tickets ?? (open
    ? (italian ? 'Accesso gratuito allo spazio pubblico.' : 'Free access to the public space.')
    : undefined);
  const address = `${entry}, ${city}`;
  const facts = [
    { label: italian ? 'Indirizzo' : 'Address', value: address },
    { label: italian ? 'Informazioni di visita' : 'Visitor information', value: operator },
    ...page.facts
  ];
  const venueLinks = [{ label: operator, href: official }, ...(admission ? [{ label: 'FeelFlorence', href: admission.source }] : [])];
  return {
    ...page,
    mapHref,
    mapLabel: italian ? 'Apri la mappa del luogo' : 'Open this location on the map',
    attractionName: name,
    rating,
    image,
    updatedLabel: hours ?? page.updatedLabel,
    facts,
    faq: [
      ...(page.faq ?? []),
      { q: italian ? 'Quale indirizzo devo cercare?' : 'Which address should I use?', a: address },
      ...(tickets ? [{ q: italian ? 'Quanto costa la visita?' : 'What does a visit cost?', a: tickets }] : []),
      ...(hours ? [{ q: italian ? 'In quali orari posso visitare il luogo?' : 'When can I visit?', a: hours }] : [])
    ],
    sections: [
      {
        title: italian ? 'Informazioni per la visita' : 'Visitor information',
        body: [italian ? `Il riferimento per la visita è ${operator}.` : `${operator} provides visitor information.`],
        links: [{ label: operator, href: official }]
      },
      { title: italian ? 'Informazioni pratiche' : 'Visitor information at a glance', body: [], table: facts },
      ...(hours ? [{ title: italian ? 'Orari di apertura' : 'Opening hours', body: [hours], links: venueLinks }] : []),
      ...(tickets ? [{ title: italian ? 'Biglietti e prezzi' : 'Tickets and prices', body: [tickets], links: venueLinks }] : []),
      ...page.sections,
      {
        title: italian ? 'Indicazioni e recensioni' : 'Directions and reviews',
        body: [],
        links: [
          { label: italian ? 'Percorso a piedi dalla piazza' : 'Walk from Piazza della Repubblica', href: walkTo(query) },
          { label: italian ? 'Recensioni su Google Maps' : 'Reviews on Google Maps', href: mapHref },
          { label: italian ? 'Tutte le tappe nei dintorni' : 'All nearby sights', href: pathFor(lang, 'dintorni') }
        ]
      }
    ]
  };
}
