import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';
import { EventInput, EventItem, ManagedEvent } from '../../models/event.model';

const API_URL = 'http://localhost:3000/api/events';

const DEMO_EVENTS: EventItem[] = [
  {
    id: 'design-futures', title: 'Design Futures Workshop', description: 'Explore practical approaches to accessible design, then apply them in a guided workshop.', category: 'Workshop', location: 'Downtown Cairo', date: '2027-01-14', startTime: '5:00 PM', price: 150, currency: 'EGP', organizer: 'Eventline', attendees: 24
  },
  {
    id: 'cairo-makers', title: 'Cairo Makers Meetup', description: 'Meet local makers, share ideas, and build something useful together.', category: 'Meetup', location: 'Maadi, Cairo', date: '2027-01-21', startTime: '6:30 PM', price: 0, currency: 'EGP', organizer: 'Cairo Tech Circle', attendees: 42
  },
  {
    id: 'sound-after-sunset', title: 'Sound After Sunset', description: 'An easygoing evening of live music and good company in Zamalek.', category: 'Music', location: 'Zamalek, Cairo', date: '2027-01-28', startTime: '7:00 PM', price: 250, currency: 'EGP', organizer: 'Nile Sound Co.', attendees: 85
  }
];

@Injectable({ providedIn: 'root' })
export class EventService {
  private readonly http = inject(HttpClient);
  private readonly options = { withCredentials: true };

  getEvents(): Observable<EventItem[]> {
    return this.http.get<EventItem[]>(API_URL).pipe(
      map(events => events ?? []),
      catchError(() => of(DEMO_EVENTS))
    );
  }

  getEvent(id: string): Observable<EventItem | undefined> {
    return this.http.get<EventItem>(`${API_URL}/${encodeURIComponent(id)}`).pipe(
      catchError(() => this.getEvents().pipe(map(events => events.find(event => String(event.id) === id))))
    );
  }

  listMine(): Observable<ManagedEvent[]> {
    return this.http.get<{ events: ManagedEvent[] }>(`${API_URL}/mine`, this.options).pipe(map(response => response.events ?? []));
  }

  create(event: EventInput): Observable<ManagedEvent> {
    return this.http.post<{ event: ManagedEvent }>(API_URL, event, this.options).pipe(map(response => response.event));
  }

  update(id: string, event: EventInput): Observable<ManagedEvent> {
    return this.http.put<{ event: ManagedEvent }>(`${API_URL}/${encodeURIComponent(id)}`, event, this.options).pipe(map(response => response.event));
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${API_URL}/${encodeURIComponent(id)}`, this.options);
  }
}
