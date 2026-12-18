import { Component, OnInit } from '@angular/core';
import { Site } from '../../models/site';
import { Zone } from '../../models/zone';
import { Post } from '../../models/post';
import { SearchFilterPanelComponent } from '../Components/search-filter-panel/search-filter-panel.component';
import { FilterService } from '../../services/filter.service';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-reservation',
  imports: [SearchFilterPanelComponent, FormsModule, NgFor, NgIf],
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

  constructor(
    private filterService: FilterService,
    private userService: UserService,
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
  }

  sites: Site[] = [];
}
