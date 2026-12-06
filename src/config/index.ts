import type { EventConfig, PhotoData } from '../types';

export const eventConfig: EventConfig = {
  date: '2027-02-14',
  time: '18:00',
  duration: 4,
  venueName: 'Majestic Casa de Festas',
  venueAddress: 'R. Gílson, 210 - Vila Iracema, Rancho Novo, Nova Iguaçu - RJ, 26280-450',
  courseName: 'Automação',
  classYear: '2026',
  graduateName: 'Isabella',
};

export const graduateName = 'Isabella';
export const courseName = 'Automação';
export const classYear = '2026';

export const audioConfig = {
  src: '/audio/ribs.mp3',
};

export const placeholderPhotos: PhotoData[] = [
  {
    id: 'main',
    src: '/images/isabella-gallery-5.png',
    alt: 'Isabella ao ar livre com capelo',
    isMain: true,
  },
  {
    id: 'photo-1',
    src: '/images/isabella-gallery-1.png',
    alt: 'Isabella sentada com o capelo no colo',
  },
  {
    id: 'photo-2',
    src: '/images/isabella-gallery-2.png',
    alt: 'Isabella em pé com o diploma',
  },
  {
    id: 'photo-3',
    src: '/images/isabella-gallery-3.png',
    alt: 'Retrato de Isabella com capelo e diploma',
  },
  {
    id: 'photo-4',
    src: '/images/isabella-gallery-4.png',
    alt: 'Retrato de Isabella com capelo em fundo preto',
    hasHeart: true,
  },
];

