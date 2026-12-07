import type { EventConfig } from '../types';

export function generateICSFile(config: EventConfig): string {
  const startDate = new Date(`${config.date}T${config.time || '19:00'}`);
  const endDate = new Date(startDate.getTime() + (config.duration || 4) * 60 * 60 * 1000);

  const formatDate = (date: Date): string => {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  };

  const uid = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}@graduation-invitation`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Graduation Invitation//Isabella Pires//PT',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${formatDate(new Date())}`,
    `DTSTART:${formatDate(startDate)}`,
    `DTEND:${formatDate(endDate)}`,
    'SUMMARY:Formatura de Isabella Pires - Automação',
    `DESCRIPTION:Celebração da formatura de Isabella Pires, curso de Automação, Turma de 2026.\\nLocal: ${config.venueName}\\nEndereço: ${config.venueAddress}`,
    `LOCATION:${config.venueName}, ${config.venueAddress}`,
    'STATUS:CONFIRMED',
    'SEQUENCE:0',
    'TRANSP:OPAQUE',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function downloadICSFile(config: EventConfig, filename = 'formatura-isabella.ics'): void {
  const icsContent = generateICSFile(config);
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  URL.revokeObjectURL(url);
}

export function generateGoogleCalendarUrl(config: EventConfig): string {
  const startDate = new Date(`${config.date}T${config.time || '19:00'}`);
  const endDate = new Date(startDate.getTime() + (config.duration || 4) * 60 * 60 * 1000);

  const formatDate = (date: Date): string => {
    return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  };

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: 'Formatura de Isabella Pires - Automação',
    dates: `${formatDate(startDate)}/${formatDate(endDate)}`,
    details: `Celebração da formatura de Isabella Pires, curso de Automação, Turma de 2026.\nLocal: ${config.venueName}\nEndereço: ${config.venueAddress}`,
    location: `${config.venueName}, ${config.venueAddress}`,
    trp: 'true',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function openGoogleCalendar(config: EventConfig): void {
  const url = generateGoogleCalendarUrl(config);
  window.open(url, '_blank', 'noopener,noreferrer');
}

export function generateGoogleMapsUrl(address: string): string {
  const encodedAddress = encodeURIComponent(address);
  return `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
}

export function openGoogleMaps(address: string): void {
  const url = generateGoogleMapsUrl(address);
  window.open(url, '_blank', 'noopener,noreferrer');
}
