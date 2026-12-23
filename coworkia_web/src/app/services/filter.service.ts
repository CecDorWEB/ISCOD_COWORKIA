import { Injectable, signal } from '@angular/core';
import { Site } from '../models/site';
import { Zone } from '../models/zone';
import { Post } from '../models/post';

@Injectable({
  providedIn: 'root',
})
export class FilterService {
  selectedSite = signal<Site | undefined>(undefined);
  selectedZone = signal<Zone | undefined>(undefined);
  selectedPost = signal<Post | undefined>(undefined);
  startedDate = signal<string | undefined>(undefined);
  endingDate = signal<string | undefined>(undefined);

  setFilters(
    site?: Site,
    zone?: Zone,
    post?: Post,
    start?: string,
    end?: string,
  ) {
    console.log('FilterService - Modification des filtres');
    this.selectedSite.set(site);
    this.selectedZone.set(zone);
    this.selectedPost.set(post);
    this.startedDate.set(start);
    this.endingDate.set(end);
  }
}
