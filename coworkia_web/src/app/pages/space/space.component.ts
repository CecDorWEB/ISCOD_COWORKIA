import { Component, OnInit } from '@angular/core';
import { Site } from '../../models/site';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf, DatePipe } from '@angular/common';
import { Zone } from '../../models/zone';
import { Post } from '../../models/post';
import { CalendrierComponent } from '../Components/calendrier/calendrier.component';
import { SearchFilterPanelComponent } from '../Components/search-filter-panel/search-filter-panel.component';
import { FilterService } from '../../services/filter.service';

@Component({
  selector: 'app-space',
  imports: [
    FormsModule,
    NgFor,
    NgIf,
    DatePipe,
    CalendrierComponent,
    SearchFilterPanelComponent,
  ],
  templateUrl: './space.component.html',
  styleUrl: './space.component.css',
})
export class SpaceComponent implements OnInit {
  title = 'Consulter les espaces de coworking';

  selectedSite?: Site;
  selectedZone?: Zone;
  selectedPost?: Post;
  startedDate?: string;
  endingDate?: string;

  sites: Site[] = [];

  constructor(private filterService: FilterService) {}

  ngOnInit(): void {}

  onFiltersChange(filters: {
    site?: Site;
    zone?: Zone;
    post?: Post;
    startedDate?: string;
    endingDate?: string;
  }): void {
    console.log('Parent - Filtres reçus', filters);
    this.selectedSite = filters.site;
    this.selectedZone = filters.zone;
    this.selectedPost = filters.post;
    this.startedDate = filters.startedDate;
    this.endingDate = filters.endingDate;

    this.filterService.setFilters(
      filters.site,
      filters.zone,
      filters.post,
      filters.startedDate,
      filters.endingDate,
    );
  }

  get displayedPosts(): Post[] {
    if (this.selectedPost) {
      return [this.selectedPost];
    }

    if (this.selectedZone) {
      return this.selectedZone.posts ?? [];
    }

    return this.sites.flatMap(
      (site) => site.zones?.flatMap((zone) => zone.posts ?? []) ?? [],
    );
  }
}
