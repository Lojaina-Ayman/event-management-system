export interface EventItem {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  date: string;
  startTime: string;
  endTime?: string;
  price: number;
  currency: string;
  imageUrl?: string;
  featured?: boolean;
  organizer: string;
  attendees?: number;
}

export interface EventInput {
  title: string;
  description: string;
  category: string;
  location: string;
  startsAt: string;
}

export interface ManagedEvent extends EventInput {
  id: string;
}
