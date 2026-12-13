import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { EventService } from './event.service';

describe('EventService', () => {
  let service: EventService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(EventService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads events from the shared API', () => {
    const sample = [
      {
        id: 'sample',
        title: 'Sample event',
        description: 'A sample event.',
        category: 'Community',
        location: 'Cairo',
        date: '2027-01-01',
        startTime: '6:00 PM',
        price: 0,
        currency: 'EGP',
        organizer: 'Eventline'
      }
    ];
    let result: typeof sample | undefined;

    service.getEvents().subscribe(events => (result = events));

    const request = http.expectOne('http://localhost:3000/api/events');
    expect(request.request.method).toBe('GET');
    request.flush(sample);
    expect(result).toEqual(sample);
  });

  it('provides demo events when the API is unavailable', () => {
    let result: string[] = [];

    service.getEvents().subscribe(events => (result = events.map(event => event.id)));

    http.expectOne('http://localhost:3000/api/events').flush('offline', {
      status: 503,
      statusText: 'Service Unavailable'
    });
    expect(result.length).toBeGreaterThan(0);
    expect(result).toContain('design-futures');
  });
});
