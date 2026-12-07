import type { EventConfig, PhotoData } from '../types';

export const eventConfig: EventConfig = {
  date: '2027-02-14',
  time: '18:00',
  duration: 4,
  venueName: 'Majestic Casa de Festas',
  venueAddress: 'R. Gílson, 210 - Vila Iracema, Rancho Novo, Nova Iguaçu - RJ, 26280-450',
  courseName: 'Automação',
  classYear: '2026',
  graduateName: 'Isabella Pires',
};

export const graduateName = 'Isabella Pires';
export const courseName = 'Automação';
export const classYear = '2026';

export const audioConfig = {
  src: '/audio/ribs.mp3',
};

export const placeholderPhotos: PhotoData[] = [
  {
    id: 'photo-1',
    src: '/images/isabella-nova-1.png',
    alt: 'Isabella Pires sorrindo sentada em uma cadeira de formatura',
  },
  {
    id: 'photo-2',
    src: '/images/isabella-nova-2.png',
    alt: 'Isabella Pires segurando o diploma sentada em sua beca',
  },
  {
    id: 'photo-3',
    src: '/images/isabella-nova-3.png',
    alt: 'Isabella Pires em pé erguendo o diploma de formatura',
  },
  {
    id: 'photo-4',
    src: '/images/isabella-nova-4.png',
    alt: 'Isabella Pires sentada em uma cadeira durante o retrato de formatura',
  },
];

