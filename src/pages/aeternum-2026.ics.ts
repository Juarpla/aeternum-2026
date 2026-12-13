import type { APIRoute } from 'astro';
import { calendarStamp, dressCodeLines, event, eventStart } from '../data/gala';

export const GET: APIRoute = () => {
  const address = event.address.replaceAll(',', '\\,');
  const calendar = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SocialpAI//Aeternum 2026//ES',
    'BEGIN:VEVENT',
    'UID:aeternum-gala-20261218@socialpai',
    `DTSTAMP:${calendarStamp(new Date())}`,
    `DTSTART:${calendarStamp(eventStart)}`,
    `SUMMARY:${event.title}`,
    `LOCATION:${event.venue}\\,`,
    `  ${address}`,
    `DESCRIPTION:${dressCodeLines.join('\\n\r\n ')}`,
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    'DESCRIPTION:Mañana es la gala de Aeternum.',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');

  return new Response(calendar, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'inline; filename="aeternum-2026.ics"',
    },
  });
};
