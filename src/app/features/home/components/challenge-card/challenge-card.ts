import { Component, input } from '@angular/core';

import { Challenge } from '../../models/home.model';

@Component({
  selector: 'app-challenge-card',
  standalone: true,
  imports: [],
  templateUrl: './challenge-card.html',
  styleUrl: './challenge-card.scss',
})
export class ChallengeCard {
  readonly challenge = input.required<Challenge>();
}