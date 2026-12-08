import type { Lang } from '../i18n/ui';

type Rating = {
  score: number;
  count: number;
  checkedOn: string;
  source: string;
};

const checkedOn = '2026-12-08';
const signoriaMap = 'https://www.google.com/maps/search/piazza%20della%20Signoria%2C%20FIRENZE%2C%20FI';
const cathedralMap = 'https://www.google.com/maps/search/Florence%20Cathedral%20and%20Dome%2C%20Florence%2C%20Italy';
const santaCroceMap = 'https://www.google.com/maps/search/Visit%2BBasilica%2Bof%2BSanta%2BCroce%2C%2BFlorence%2C%2BItaly';

// Google Travel's nearby-sights rows attribute their counts to Google Maps and Google reviews.
const snapshots: Record<string, Rating> = {
  "accademia": {
    score: 4.6, count: 59234, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/ChgIzteH-fPDsZLjARoLL2cvMXRzZ2dfczYQAQ?ts=CAEaIAoCGgASGhIUCgcI6g8QCBgXEgcI6g8QCBgYGAEyAhAAKgkKBToDVVNEGgA"
  },
  "bardini": {
    score: 4.5, count: 6564, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/CgsIwZq3wcmontyDARAB?ts=CAEaIAoCGgASGhIUCgcI6g8QBxgaEgcI6g8QBxgbGAEyAhAAKgkKBToDVVNEGgA"
  },
  "bargello": {
    score: 4.7, count: 9369, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/ChkIqazN-P7v5ofvARoML2cvMTFoMTZyZGgyEAE?ts=CAEaIAoCGgASGhIUCgcI6g8QBhgVEgcI6g8QBhgWGAEyAhAAKgkKBToDVVNEGgA"
  },
  "boboli": {
    score: 4.1, count: 31322, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/CgsI0NnrrJjLofKvARAB?ap=ugEGcHJpY2Vz&ts=CAEaIAoCGgASGhIUCgcI6A8QBxgWEgcI6A8QBxgXGAEyAhAAKgQKABoA"
  },
  "casa-buonarroti": {
    score: 4.4, count: 974, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/ChkI5vr507q8pNkXGg0vZy8xMXR5Nzl5cHo1EAE?q=Italy&ts=CAEaIAoCGgASGhIUCgcI6A8QBBgHEgcI6A8QBBgIGAEyAhAAKgQKABoA"
  },
  "giardino-rose": {
    score: 4.6, count: 4781, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/ChkI5vr507q8pNkXGg0vZy8xMXR5Nzl5cHo1EAE?q=Italy&ts=CAEaIAoCGgASGhIUCgcI6A8QBBgHEgcI6A8QBBgIGAEyAhAAKgQKABoA"
  },
  "museo-novecento": {
    score: 4, count: 1676, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/CgoI8LTxxJDooaQWEAE?ap=ugEGcHJpY2Vz&ts=CAEaIAoCGgASGhIUCgcI6g8QCRgUEgcI6g8QCRgVGAEyAhAAKgQKABoA"
  },
  "ognissanti": {
    score: 4.8, count: 1421, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/CgoIkumRy_C_-rcxEAE?ts=CAEaIAoCGgASGhIUCgcI6g8QCRgDEgcI6g8QCRgEGAEyAhAAKgQKABoA"
  },
  "orsanmichele": {
    score: 4.6, count: 2244, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/ChgImcH9g4_DvouTARoLL2cvMXdjal9wcW4QAQ/prices"
  },
  "ospedale-innocenti": {
    score: 4.6, count: 1628, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/ChoIzNXU942GuY__ARoNL2cvMTFnNnFkaGIwMxAB?gsas=1"
  },
  "palazzo-pitti": {
    score: 4.6, count: 37082, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/ChgIzteH-fPDsZLjARoLL2cvMXRzZ2dfczYQAQ?ts=CAEaIAoCGgASGhIUCgcI6g8QCBgXEgcI6g8QCBgYGAEyAhAAKgkKBToDVVNEGgA"
  },
  "piazzale-michelangelo": {
    score: 4.8, count: 115596, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/ChkIqazN-P7v5ofvARoML2cvMTFoMTZyZGgyEAE?ts=CAEaIAoCGgASGhIUCgcI6g8QBhgVEgcI6g8QBhgWGAEyAhAAKgkKBToDVVNEGgA"
  },
  "ponte-santa-trinita": {
    score: 4.6, count: 12347, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/CgoI8LTxxJDooaQWEAE?ap=ugEGcHJpY2Vz&ts=CAEaIAoCGgASGhIUCgcI6g8QCRgUEgcI6g8QCRgVGAEyAhAAKgQKABoA"
  },
  "san-lorenzo": {
    score: 4.6, count: 12021, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/ChkIr9nniNiP2KR9Gg0vZy8xMWtwcDg2enIzEAE?gsas=1"
  },
  "san-marco": {
    score: 4.7, count: 3696, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/ChkIudzgptmR0JNHGg0vZy8xMWNqdGh6N2h5EAE?ts=CAEaIAoCGgASGhIUCgcI6g8QCRgUEgcI6g8QCRgVGAEyAhAAKgkKBToDVVNEGgA"
  },
  "san-miniato": {
    score: 4.8, count: 6823, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/CgsIwZq3wcmontyDARAB?ts=CAEaIAoCGgASGhIUCgcI6g8QBxgaEgcI6g8QBxgbGAEyAhAAKgkKBToDVVNEGgA"
  },
  "sant-ambrogio": {
    score: 4.5, count: 9290, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/ChkIudzgptmR0JNHGg0vZy8xMWNqdGh6N2h5EAE?ts=CAEaIAoCGgASGhIUCgcI6g8QCRgUEgcI6g8QCRgVGAEyAhAAKgkKBToDVVNEGgA"
  },
  "santa-maria-del-carmine": {
    score: 4.4, count: 1686, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/CgoIkumRy_C_-rcxEAE?gsas=1"
  },
  "santa-maria-novella": {
    score: 4.7, count: 32898, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/CgsItfGuyZjAoI-qARAB?gsas=1"
  },
  "santa-trinita": {
    score: 4.6, count: 1798, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/CgoI8LTxxJDooaQWEAE?ap=ugEGcHJpY2Vz&ts=CAEaIAoCGgASGhIUCgcI6g8QCRgUEgcI6g8QCRgVGAEyAhAAKgQKABoA"
  },
  "santo-spirito": {
    score: 4.6, count: 5011, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/ChgImcH9g4_DvouTARoLL2cvMXdjal9wcW4QAQ/prices"
  },
  "specola": {
    score: 4.5, count: 1541, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/ChcI8LTxxJDooaQWGgsvZy8xdjNnNmhqcBAB?ap=MAA&rp=SAI&ts=CAESABplCkcSRTIkMHgxMzJhZjhhMDc4YmQ3NjYzOjB4MzA4MmM5MGUzZTQ4MDYwOh1NZXRyb3BvbGl0YW4gQ2l0eSBvZiBGbG9yZW5jZRIaEhQKBwjlDxAGGAYSBwjlDxAGGAcYATICEAAqBAoAGgA"
  },
  "uffizi": {
    score: 4.7, count: 96142, checkedOn,
    source: "https://www.google.com/travel/hotels/entity/ChgIzteH-fPDsZLjARoLL2cvMXRzZ2dfczYQAQ?ts=CAEaIAoCGgASGhIUCgcI6g8QCBgXEgcI6g8QCBgYGAEyAhAAKgkKBToDVVNEGgA"
  },
  'piazza-della-signoria': { score: 4.8, count: 87334, checkedOn, source: signoriaMap },
  duomo: { score: 4.8, count: 112082, checkedOn, source: cathedralMap },
  'santa-croce': { score: 4.8, count: 42322, checkedOn, source: santaCroceMap },
  'palazzo-vecchio': {
    score: 4.7, count: 26258, checkedOn,
    source: 'https://www.google.com/travel/hotels/entity/ChoIr-eSlcnxidGlARoNL2cvMTFmMW1neDcyMxAB?rp=OAHCAgIiAA&ts=CAESCgoCCAMKAggDEAAaIgoCGgASHBIUCgcI6A8QBhgcEgcI6A8QBhgeGAIyAhAAOAEqDQoJOgNVU0RiAggBGgA'
  },
  'ponte-vecchio': {
    score: 4.7, count: 155749, checkedOn,
    source: 'https://www.google.com/travel/hotels/entity/ChgIxLzX0orj7_ycARoLL2cvMXZqMTl6cXQQAQ?ap=ugEGcHJpY2Vz&ts=CAEaIAoCGgASGhIUCgcI6g8QCRgUEgcI6g8QCRgVGAEyAhAAKgkKBToDVVNEGgA'
  },
};

export function getNearbyRating(lang: Lang, id: string) {
  const rating = snapshots[id];
  if (!rating) return undefined;
  const locale = lang === 'it' ? 'it-IT' : 'en-GB';
  const score = new Intl.NumberFormat(locale, { minimumFractionDigits: 1 }).format(rating.score);
  const count = new Intl.NumberFormat(locale, { useGrouping: 'always' }).format(rating.count);
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' })
    .format(new Date(rating.checkedOn));
  const isMaps = new URL(rating.source).pathname.startsWith('/maps/');
  return {
    label: lang === 'it' ? `${score}/5 · ${count} recensioni` : `${score}/5 · ${count} reviews`,
    checkedOn: rating.checkedOn,
    checkedLabel: lang === 'it' ? `Consultato il ${date}` : `Checked ${date}`,
    source: rating.source,
    sourceLabel: isMaps ? 'Google Maps' : (lang === 'it' ? 'Google Maps tramite Google Travel' : 'Google Maps via Google Travel'),
    listingName: id === 'santa-maria-del-carmine'
      ? (lang === 'it' ? 'Cappella Brancacci' : 'Brancacci Chapel')
      : id === 'santa-maria-novella'
        ? (lang === 'it' ? 'Basilica di Santa Maria Novella' : 'Basilica of Santa Maria Novella')
        : undefined,
    mapHref: isMaps ? rating.source : undefined
  };
}
