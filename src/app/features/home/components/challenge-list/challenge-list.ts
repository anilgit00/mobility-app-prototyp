import { Component, inject } from '@angular/core';

import { HomeService } from '../../services/home';
import { ChallengeCard } from '../challenge-card/challenge-card';

@Component({
  selector: 'app-challenge-list',
  standalone: true,
  imports: [ChallengeCard],
  templateUrl: './challenge-list.html',
  styleUrl: './challenge-list.scss',
})
export class ChallengeList {
  private readonly homeService = inject(HomeService);

  protected readonly challenges = this.homeService.getHomeData().challenges;
}