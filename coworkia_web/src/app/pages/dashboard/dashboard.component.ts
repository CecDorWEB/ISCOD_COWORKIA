import { Component, OnInit } from '@angular/core';
import { SearchFilterPanelComponent } from '../Components/search-filter-panel/search-filter-panel.component';

import { Site } from '../../models/site';
import { Zone } from '../../models/zone';
import { Post } from '../../models/post';
import { User } from '../../models/user';
import { Reservation } from '../../models/reservation';

import { ReservationService } from '../../services/reservation.service';
import { SpaceService } from '../../services/space.service';
import { formatDate, NgFor, DatePipe } from '@angular/common';

import { ChartConfiguration } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-dashboard',
  imports: [SearchFilterPanelComponent, NgFor, BaseChartDirective, DatePipe],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  title = 'Tableaux de bords';

  selectedSite?: Site;
  selectedZone?: Zone;
  selectedPost?: Post;
  startedDate?: string;
  endingDate?: string;
  selectedUser?: User;

  sites: Site[] = [];
  reservations: Reservation[] = [];

  constructor(
    private reservationService: ReservationService,
    private spaceService: SpaceService,
  ) {}

  ngOnInit(): void {
    const today = new Date();

    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    this.startedDate = formatDate(firstDay, 'yyyy-MM-dd', 'fr-FR');
    this.endingDate = formatDate(lastDay, 'yyyy-MM-dd', 'fr-FR');

    this.spaceService.getSites().subscribe({
      next: (data) => {
        this.sites = data;

        if (!this.selectedSite && this.sites.length > 0) {
          this.selectedSite = this.sites[0];
        }

        this.getReservation();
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

  //Init des données nécessaires aux graphiques
  getReservation(): void {
    const search = {
      startingDate: this.startedDate,
      endingDate: this.endingDate,
      siteId: this.selectedSite?.id,
      zoneId: this.selectedZone?.id,
      postId: this.selectedPost?.id,
    };

    this.reservationService.getReservationsByDate(search).subscribe({
      next: (data) => {
        this.reservations = data;
        this.prepareOccupationChart();
        this.prepareZoneChart();
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  //Création des graphiques
  public occupationChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Bureaux occupés',
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.15)',
        fill: true,
        tension: 0.3,
      },
    ],
  };

  prepareOccupationChart(): void {
    const occupation = new Map<string, Set<number>>();

    this.reservations.forEach((reservation) => {
      const day = reservation.reservationDay;

      if (!occupation.has(day)) {
        occupation.set(day, new Set<number>());
      }

      occupation.get(day)!.add(reservation.postId);
    });

    const days = [...occupation.keys()].sort();

    this.occupationChartData = {
      ...this.occupationChartData,
      labels: days,
      datasets: [
        {
          ...this.occupationChartData.datasets[0],
          data: days.map((day) => occupation.get(day)!.size),
        },
      ],
    };
  }

  public zoneChartData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [
      {
        label: 'Journées-bureaux réservées',
        data: [],
        backgroundColor: '#38bdf8',
        borderRadius: 6,
      },
    ],
  };

  public zoneChartOptions: ChartConfiguration<'bar'>['options'] = {
    indexAxis: 'y',
    responsive: true,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: {
        beginAtZero: true,
        ticks: { precision: 0 },
      },
    },
  };

  prepareZoneChart(): void {
    const occupation = new Map<number, Set<string>>();

    this.reservations.forEach((reservation) => {
      const zoneId = reservation.zoneId;

      if (!occupation.has(zoneId)) {
        occupation.set(zoneId, new Set<string>());
      }

      occupation
        .get(zoneId)!
        .add(`${reservation.postId}-${reservation.reservationDay}`);
    });

    const zones = [...occupation.entries()].sort(
      (a, b) => b[1].size - a[1].size,
    );

    this.zoneChartData = {
      labels: zones.map(([zoneId]) => {
        const zone = this.sites
          .flatMap((site) => site.zones ?? [])
          .find((z) => z.id === zoneId);

        return zone?.name ?? `Zone ${zoneId}`;
      }),
      datasets: [
        {
          ...this.zoneChartData.datasets[0],
          data: zones.map(([, days]) => days.size),
        },
      ],
    };
  }
}
