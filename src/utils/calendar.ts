import { WEDDING_DATA } from '../config/weddingData';

function toUtcBasic(iso: string): string {
  const d = new Date(iso);
  return d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

export function buildGoogleCalendarUrl(): string {
  const title = `The Wedding of ${WEDDING_DATA.couple.groomShort} & ${WEDDING_DATA.couple.brideShort}`;
  const start = toUtcBasic(WEDDING_DATA.eventDateISO);
  const end = toUtcBasic(WEDDING_DATA.eventEndISO);
  const details = `Akad Nikah & Walimatul Ursy ${WEDDING_DATA.couple.groomFull} & ${WEDDING_DATA.couple.brideFull}. Mohon doa restu.`;
  const location = `${WEDDING_DATA.schedules[1]?.venueName ?? ''}, ${WEDDING_DATA.schedules[1]?.address ?? ''}`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${start}/${end}`,
    details,
    location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadWeddingIcs(): void {
  const start = toUtcBasic(WEDDING_DATA.eventDateISO);
  const end = toUtcBasic(WEDDING_DATA.eventEndISO);
  const title = `The Wedding of ${WEDDING_DATA.couple.groomShort} & ${WEDDING_DATA.couple.brideShort}`;
  const location = `${WEDDING_DATA.schedules[1]?.venueName ?? ''}, ${WEDDING_DATA.schedules[1]?.address ?? ''}`;
  const desc = `Undangan Pernikahan ${WEDDING_DATA.couple.groomFull} & ${WEDDING_DATA.couple.brideFull}`;

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//BaraSetianiWedding//2.5DInvitation//ID',
    'BEGIN:VEVENT',
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${desc}`,
    `LOCATION:${location}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Wedding-Bara-Setiani.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
