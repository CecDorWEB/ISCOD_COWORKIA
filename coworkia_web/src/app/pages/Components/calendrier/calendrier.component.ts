import { Component, Input } from '@angular/core';
import { Site } from '../../../models/site';
import { Zone } from '../../../models/zone';
import { Post } from '../../../models/post';
import { NgFor, DatePipe } from '@angular/common';

@Component({
  selector: 'app-calendrier',
  imports: [DatePipe, NgFor],
  templateUrl: './calendrier.component.html',
  styleUrl: './calendrier.component.css',
})
export class CalendrierComponent {
  @Input() selectedSite?: Site;
  @Input() selectedZone?: Zone;
  @Input() selectedPost?: Post;
  @Input() startedDate?: Date;
  @Input() endingDate?: Date;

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
}
