import { Component, inject } from '@angular/core';

import { HomeService } from '../../services/home';

@Component({
  selector: 'app-stats-overview',
  standalone: true,
  imports: [],
  templateUrl: './stats-overview.html',
  styleUrl: './stats-overview.scss',
})
export class StatsOverview {
  private readonly homeService = inject(HomeService);

  protected readonly homeData = this.homeService.getHomeData();
}