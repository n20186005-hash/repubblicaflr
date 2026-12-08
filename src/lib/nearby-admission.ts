// Regular schedules from FeelFlorence's 14 October 2026 visitor tables.
const citySchedule = 'https://www.feelflorence.it/sites/default/files/2026-10/Orario%20musei_0.pdf';
const museumSchedule = 'https://www.feelflorence.it/sites/default/files/2026-10/Orario%20musei_2.pdf';

const entries: Record<string, [string, string, string, string, string]> = {
  accademia: ['Da martedì a domenica, 8:15–18:50.', 'Tuesday to Sunday, 8:15 am–6:50 pm.', 'Ingresso intero €20; prenotazione consigliata.', 'Standard admission €20; booking recommended.', 'https://www.galleriaaccademiafirenze.it/'],
  'ospedale-innocenti': ['9:30–19:00 fino al 4 aprile 2027.', '9:30 am–7 pm through 4 April 2027.', 'Solo museo €11.', 'Museum only €11.', museumSchedule],
  'museo-galileo': ['Mercoledì–lunedì 9:30–18:00; martedì 9:30–13:00.', 'Wednesday–Monday 9:30 am–6 pm; Tuesday 9:30 am–1 pm.', 'Ingresso intero €14.', 'Standard admission €14.', museumSchedule],
  specola: ['9:00–17:00; chiuso il lunedì.', '9 am–5 pm; closed Mondays.', 'Ingresso €10. Percorso delle cere anatomiche e degli spazi speciali: €3 in più, su prenotazione.', 'Admission €10. The anatomical wax and special galleries route costs an additional €3 and requires booking.', museumSchedule],
  'palazzo-strozzi': ['Per la mostra Broken, fino al 24 gennaio 2027: 10:00–20:00; giovedì 10:00–23:00.', 'For the Broken exhibition, through 24 January 2027: 10 am–8 pm; Thursday 10 am–11 pm.', 'Biglietto intero della mostra Broken: €15.', 'Standard admission to the Broken exhibition: €15.', museumSchedule],
  'palazzo-vecchio': ['9:00–19:00; giovedì 9:00–14:00.', '9 am–7 pm; Thursday 9 am–2 pm.', 'Museo €18; Torre di Arnolfo €20 con accesso separato.', 'Museum €18; Arnolfo Tower €20 with separate entry.', museumSchedule],
  bargello: ['Da martedì a domenica, 8:15–18:50.', 'Tuesday to Sunday, 8:15 am–6:50 pm.', 'Ingresso intero €12.', 'Standard admission €12.', citySchedule],
  'san-marco': ['8:30–13:50; chiuso il lunedì e la quinta domenica del mese.', '8:30 am–1:50 pm; closed Mondays and on the fifth Sunday of the month.', 'Ingresso intero €11.', 'Standard admission €11.', citySchedule],
  'santa-croce': ['Lunedì–sabato 9:30–17:30; domenica e festivi 12:30–17:45.', 'Monday–Saturday 9:30 am–5:30 pm; Sunday and public holidays 12:30–5:45 pm.', 'Ingresso intero €10.', 'Standard admission €10.', museumSchedule],
  'santa-maria-novella': ['Lunedì–giovedì 9:00–17:30; venerdì 11:00–17:30; sabato 9:00–17:00; domenica e festivi 13:00–17:00.', 'Monday–Thursday 9 am–5:30 pm; Friday 11 am–5:30 pm; Saturday 9 am–5 pm; Sunday and public holidays 1–5 pm.', 'Ingresso intero €7,50.', 'Standard admission €7.50.', museumSchedule],
  'palazzo-medici-riccardi': ['9:00–19:00; chiuso il mercoledì.', '9 am–7 pm; closed Wednesdays.', 'Intero €10 dal 2 novembre al 28 febbraio; €15 dal 1º marzo al 1º novembre.', 'Standard admission €10 from 2 November to 28 February; €15 from 1 March to 1 November.', museumSchedule],
  'santa-maria-del-carmine': ['Cappella Brancacci 10:00–17:00; domenica e festivi 13:00–17:00; chiusa il martedì.', 'Brancacci Chapel 10 am–5 pm; Sunday and public holidays 1–5 pm; closed Tuesdays.', '€15 con la Fondazione Salvatore Romano inclusa.', '€15 including the Salvatore Romano Foundation.', museumSchedule],
  'casa-buonarroti': ['10:00–16:30; chiuso il martedì.', '10 am–4:30 pm; closed Tuesdays.', 'Ingresso intero €8.', 'Standard admission €8.', museumSchedule],
  'museo-novecento': ['11:00–20:00; chiuso il giovedì.', '11 am–8 pm; closed Thursdays.', 'Ingresso intero €13.', 'Standard admission €13.', museumSchedule],
  'biblioteca-laurenziana': ['Da lunedì a venerdì 10:00–13:30, esclusi i festivi.', 'Monday to Friday 10 am–1:30 pm, excluding public holidays.', 'Ingresso intero €5.', 'Standard admission €5.', citySchedule],
  orsanmichele: ['Martedì–sabato 8:30–18:30; domenica 8:30–12:20 e 13:30–18:30. Chiuso il lunedì.', 'Tuesday–Saturday 8:30 am–6:30 pm; Sunday 8:30 am–12:20 pm and 1:30–6:30 pm. Closed Mondays.', 'Ingresso intero al complesso €10.', 'Standard admission to the complex €10.', citySchedule]
};

export function nearbyAdmission(id: string, italian: boolean) {
  const entry = entries[id];
  if (!entry) return undefined;
  const [hoursIt, hoursEn, ticketsIt, ticketsEn, source] = entry;
  return { hours: italian ? hoursIt : hoursEn, tickets: italian ? ticketsIt : ticketsEn, source };
}
