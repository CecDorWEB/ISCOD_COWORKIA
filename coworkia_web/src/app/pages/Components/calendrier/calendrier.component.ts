import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Site } from '../../../models/site';
import { Zone } from '../../../models/zone';
import { Post } from '../../../models/post';
import { NgFor, DatePipe } from '@angular/common';
import { Reservation } from '../../../models/reservation';
import { ReservationService } from '../../../services/reservation.service';
import { FilterService } from '../../../services/filter.service';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-calendrier',
  imports: [DatePipe, NgFor, RouterLink],
  templateUrl: './calendrier.component.html',
  styleUrl: './calendrier.component.css',
})
export class CalendrierComponent implements OnChanges {
  @Input() selectedSite?: Site;
  @Input() selectedZone?: Zone;
  @Input() selectedPost?: Post;
  @Input() startedDate?: string;
  @Input() endingDate?: string;

  reservations: Reservation[] = [];

  constructor(
    private reservationService: ReservationService,
    private filterService: FilterService,
    public authService: AuthService,
  ) {}

  get datesBetween(): string[] {
    if (!this.startedDate || !this.endingDate) {
      return [];
    }

    const dates: string[] = [];
    const current = new Date(this.startedDate);
    const end = new Date(this.endingDate);

    while (current <= end) {
      const formattedDate =
        current.getFullYear() +
        '-' +
        String(current.getMonth() + 1).padStart(2, '0') +
        '-' +
        String(current.getDate()).padStart(2, '0');

      dates.push(formattedDate);

      current.setDate(current.getDate() + 1);
    }

    return dates;
  }

  get displayedPosts(): Post[] {
    if (this.selectedPost) {
      return [this.selectedPost];
    }

    return this.selectedZone?.posts ?? [];
  }

  loadReservations(): void {
    console.log('Je charge mes réservations.');
    const search = {
      startingDate: this.startedDate,
      endingDate: this.endingDate,
      siteId: this.selectedSite?.id,
      zoneId: this.selectedZone?.id,
      postId: this.selectedPost?.id || null,
    };

    this.reservationService.getReservationsByDate(search).subscribe({
      next: (data) => {
        this.reservations = data;
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  ngOnInit(): void {
    this.loadReservations();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['selectedSite'] ||
      changes['selectedZone'] ||
      changes['selectedPost'] ||
      changes['startedDate'] ||
      changes['endingDate']
    ) {
      this.loadReservations();
    }
  }

  isReserved(postId: number, day: string): boolean {
    return this.reservations.some(
      (reservation) =>
        reservation.postId === postId && reservation.reservationDay === day,
    );
  }

  //Pour passage des filtres à la page de réservation
  reserve(post: Post, date: string) {
    this.filterService.setFilters(
      this.selectedSite,
      this.selectedZone,
      post,
      date,
      date,
    );
  }
}
