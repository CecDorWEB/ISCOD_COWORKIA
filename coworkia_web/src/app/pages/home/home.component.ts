import { Component, ElementRef, ViewChild } from '@angular/core';
import { Site } from '../../models/site';
import { SpaceService } from '../../services/space.service';
import { NgFor } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [NgFor, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  title = 'Bienvenue sur Coworkia';

  sites: Site[] = [];

  constructor(
    private spaceService: SpaceService,
    public authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.spaceService.getSitesPublic().subscribe({
      next: (data) => {
        this.sites = data;
        console.log('liste des sites : ', this.sites);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  @ViewChild('carrousel')
  carrousel!: ElementRef<HTMLDivElement>;

  scrollCarousel(direction: number): void {
    const element = this.carrousel.nativeElement;

    element.scrollBy({
      left: direction * 300,
      behavior: 'smooth',
    });
  }
}
