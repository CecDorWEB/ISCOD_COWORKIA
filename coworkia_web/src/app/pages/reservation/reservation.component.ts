import { Component } from '@angular/core';
import { Site } from '../../models/site';
import { Zone } from '../../models/zone';
import { Post } from '../../models/post';
import { SearchFilterPanelComponent } from '../Components/search-filter-panel/search-filter-panel.component';

@Component({
  selector: 'app-reservation',
  imports: [SearchFilterPanelComponent],
  templateUrl: './reservation.component.html',
  styleUrl: './reservation.component.css',
})
export class ReservationComponent {
  title = 'Enregistrer une réservation';

  selectedSite?: Site;
  selectedZone?: Zone;
  selectedPost?: Post;
  startedDate?: Date;
  endingDate?: Date;

  onFiltersChange(filters: {
    site?: Site;
    zone?: Zone;
    post?: Post;
    startedDate?: Date;
    endingDate?: Date;
  }): void {
    this.selectedSite = filters.site;
    this.selectedZone = filters.zone;
    this.selectedPost = filters.post;
    this.startedDate = filters.startedDate;
    this.endingDate = filters.endingDate;
  }

  sites: Site[] = [];
}
