import { Event } from '../types/event';
import { eventConfig } from '../config';

// Auto-generate event data from config file
export const events: Event[] = eventConfig.map((event: any) => ({
  id: event.id,
  title: event.title,
  location: event.location,
  startTime: new Date(`${event.date}T${event.startTime}:00`),
  endTime: new Date(`${event.date}T${event.endTime}:00`),
  description: event.description,
  day: event.day,
  floor: event.floor,
  building: event.building,
  mapUrl: event.mapUrl || undefined,
  isFeedbackSession: event.isFeedbackSession || false,
  rating: 0,
}));
