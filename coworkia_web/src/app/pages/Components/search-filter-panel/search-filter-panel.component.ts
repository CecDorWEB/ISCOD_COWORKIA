import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf, DatePipe } from '@angular/common';
import { Site } from '../../../models/site';
import { Post } from '../../../models/post';
import { Zone } from '../../../models/zone';
import { SpaceService } from '../../../services/space.service';

@Component({
  selector: 'app-search-filter-panel',
  imports: [FormsModule, NgFor, NgIf, DatePipe],
  templateUrl: './search-filter-panel.component.html',
  styleUrl: './search-filter-panel.component.css',
})
export class SearchFilterPanelComponent {
  @Input() selectedSite?: Site;
  @Input() selectedZone?: Zone;
  @Input() selectedPost?: Post;
  @Input() startedDate?: Date;
  @Input() endingDate?: Date;

  sites: Site[] = [];

  constructor(private spaceService: SpaceService) {}

  ngOnInit(): void {
    this.spaceService.getSites().subscribe({
      next: (data) => {
        this.sites = data;

        if (this.selectedSite) {
          this.selectedSite = this.sites.find(
            (site) => site.id === this.selectedSite?.id,
          );

          if (this.selectedZone) {
            this.selectedZone = this.selectedSite?.zones?.find(
              (zone) => zone.id === this.selectedZone?.id,
            );
          }

          if (this.selectedPost) {
            this.selectedPost = this.selectedZone?.posts?.find(
              (post) => post.id === this.selectedPost?.id,
            );
          }
        }
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  get datesBetween(): Date[] {
    if (!this.startedDate || !this.endingDate) {
      return [];
    }

    const dates: Date[] = [];
    const current = new Date(this.startedDate);
    const end = new Date(this.endingDate);

    while (current <= end) {
      dates.push(new Date(current));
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

  @Output() sitesLoaded = new EventEmitter<Site[]>();

  @Output() filtersChange = new EventEmitter<{
    site?: Site;
    zone?: Zone;
    post?: Post;
    startedDate?: Date;
    endingDate?: Date;
  }>();

  emitFilters(): void {
    this.filtersChange.emit({
      site: this.selectedSite,
      zone: this.selectedZone,
      post: this.selectedPost,
      startedDate: this.startedDate,
      endingDate: this.endingDate,
    });
  }
}
