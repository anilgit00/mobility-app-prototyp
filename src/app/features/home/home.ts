import { Component } from '@angular/core';

import { Header } from './components/header/header';
import { PointsSummary } from './components/points-summary/points-summary';
import { ChallengeList } from './components/challenge-list/challenge-list';
import { StatsOverview } from './components/stats-overview/stats-overview';
import { ShopBanner } from './components/shop-banner/shop-banner';
import { BottomNavigation } from './components/bottom-navigation/bottom-navigation';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    Header,
    PointsSummary,
    ChallengeList,
    StatsOverview,
    ShopBanner,
    BottomNavigation,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}