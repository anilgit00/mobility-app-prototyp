import { Component, inject } from '@angular/core';

import { HomeService } from '../../services/home';

@Component({
  selector: 'app-points-summary',
  standalone: true,
  imports: [],
  templateUrl: './points-summary.html',
  styleUrl: './points-summary.scss',
})
export class PointsSummary {
  private readonly homeService = inject(HomeService);

  protected readonly homeData = this.homeService.getHomeData();
}