import type { APIRoute } from 'astro';
import { event } from '../data/gala';

const utcStamp = (date: Date) => date.toISOString().replace(/[-:]|\.\d{3}/g, '');

export const GET: APIRoute = () => {
  const address = event.address.replaceAll(',', '\\,');
  const start = new Date(`${event.date}T${event.time}:00-05:00`);
  const calendar = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SocialpAI//Aeternum 2026//ES',
    'BEGIN:VEVENT',
    'UID:aeternum-gala-20261218@socialpai',
    `DTSTAMP:${utcStamp(new Date())}`,
    `DTSTART:${utcStamp(start)}`,
    'SUMMARY:Fiesta de Promoción Aeternum 2026',
    `LOCATION:${event.venue}\\,`,
    `  ${address}`,
    'DESCRIPTION:Vestimenta de gala. Evita el tono vino borgoña.',
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    'DESCRIPTION:Mañana es la gala de Aeternum.',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');

  return new Response(calendar, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
};
