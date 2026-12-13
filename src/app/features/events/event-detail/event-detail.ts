import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { EventService } from '../../../core/service/event.service';
import { EventItem } from '../../../models/event.model';

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './event-detail.html',
  styleUrl: './event-detail.css'
})
export class EventDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly eventService = inject(EventService);
  private readonly destroyRef = inject(DestroyRef);

  readonly event = signal<EventItem | undefined>(undefined);
  readonly loading = signal(true);

  constructor() {
    this.route.paramMap
      .pipe(
        switchMap(params => this.eventService.getEvent(params.get('id') ?? '')),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(event => {
        this.event.set(event);
        this.loading.set(false);
      });
  }
}
