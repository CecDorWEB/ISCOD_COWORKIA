import { Component, OnInit } from '@angular/core';
import { Site } from '../../models/site';
import { Zone } from '../../models/zone';
import { Post } from '../../models/post';
import { SearchFilterPanelComponent } from '../Components/search-filter-panel/search-filter-panel.component';
import { FilterService } from '../../services/filter.service';
import { UserService } from '../../services/user.service';
import { ReservationService } from '../../services/reservation.service';
import { User } from '../../models/user';
import { ReservationDTO } from '../../models/reservationDTO';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';
import { CalendrierComponent } from '../Components/calendrier/calendrier.component';

@Component({
  selector: 'app-reservation',
  imports: [
    SearchFilterPanelComponent,
    CalendrierComponent,
    FormsModule,
    NgFor,
    NgIf,
  ],
  templateUrl: './reservation.component.html',
  styleUrl: './reservation.component.css',
})
export class ReservationComponent implements OnInit {
  title = 'Enregistrer une réservation';

  selectedSite?: Site;
  selectedZone?: Zone;
  selectedPost?: Post;
  startedDate?: string;
  endingDate?: string;
  selectedUser?: User;

  isDisponible?: boolean = false;

  reservationDTO?: ReservationDTO;

  constructor(
    private filterService: FilterService,
    private userService: UserService,
    private reservationService: ReservationService,
  ) {}

  users: User[] = [];

  ngOnInit(): void {
    this.selectedSite = this.filterService.selectedSite();
    this.selectedZone = this.filterService.selectedZone();
    this.selectedPost = this.filterService.selectedPost();
    this.startedDate = this.filterService.startedDate();
    this.endingDate = this.filterService.endingDate();

    this.userService.getAllUsers().subscribe({
      next: (data) => {
        this.users = data;
      },
      error: (err) => {
        console.error(err);
      },
    });

    this.checkDisponibility();
  }

  onFiltersChange(filters: {
    site?: Site;
    zone?: Zone;
    post?: Post;
    startedDate?: string;
    endingDate?: string;
  }): void {
    this.selectedSite = filters.site;
    this.selectedZone = filters.zone;
    this.selectedPost = filters.post;
    this.startedDate = filters.startedDate;
    this.endingDate = filters.endingDate;

    this.checkDisponibility();
  }

  sites: Site[] = [];

  checkDisponibility(): void {
    if (!this.startedDate || !this.endingDate || !this.selectedPost?.id) {
      this.isDisponible = true;
      return;
    }

    const search = {
      startingDate: this.startedDate,
      endingDate: this.endingDate,
      siteId: this.selectedSite?.id,
      zoneId: this.selectedZone?.id,
      postId: this.selectedPost.id,
    };

    this.reservationService.getReservationsByDate(search).subscribe({
      next: (data) => {
        this.isDisponible = data.length === 0;
      },
      error: (err) => {
        this.isDisponible = false;
        console.error(err);
      },
    });
  }

  saveReservation(): void {
    if (
      !this.selectedUser ||
      !this.startedDate ||
      !this.endingDate ||
      !this.selectedPost
    ) {
      return;
    }

    this.reservationDTO = {
      startingDate: `${this.startedDate}T08:00:00`,
      endingDate: `${this.endingDate}T18:00:00`,
      postId: this.selectedPost?.id,
      userId: this.selectedUser?.id,
    };

    this.reservationService.addReservation(this.reservationDTO).subscribe({
      next: (id: number) => {
        console.log("Réservation créée avec l'id :", id);
      },
      error: (err) => {
        console.error('Erreur lors de la réservation :', err);
      },
    });
  }
}
