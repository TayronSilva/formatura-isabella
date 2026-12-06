export interface RSVPData {
  id?: string;
  full_name: string;
  will_attend: boolean;
  guest_count: number;
  message: string;
  created_at?: string;
}

export interface RSVPFormData {
  fullName: string;
  willAttend: 'yes' | 'no';
  guestCount: number;
  message: string;
}

export interface EventConfig {
  date: string;
  time?: string;
  duration?: number;
  venueName: string;
  venueAddress: string;
  venueCoordinates?: {
    lat: number;
    lng: number;
  };
  mapsUrl?: string;
  courseName?: string;
  classYear?: string;
  placeholderPhotos?: PhotoData[];
  graduateName?: string;
}

export interface PhotoData {
  id: string;
  src: string;
  alt: string;
  isMain?: boolean;
  hasHeart?: boolean;
}
