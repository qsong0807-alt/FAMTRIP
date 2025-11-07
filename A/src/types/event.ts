export interface Event {
  id: string;
  title: string;
  location: string;
  startTime: Date;
  endTime: Date;
  description?: string;
  day: number; // Day of the event (1, 2, 3, etc.)
  mapUrl?: string;
  floor?: string;
  building?: string;
  rating?: number; // User's rating (0-5)
  isFeedbackSession?: boolean; // Flag for feedback session
}

export type EventStatus = 'upcoming' | 'current' | 'past';
