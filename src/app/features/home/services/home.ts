import { Injectable } from '@angular/core';

import { HOME_DATA } from '../data/home.mock';
import { HomeData } from '../models/home.model';

@Injectable({
  providedIn: 'root',
})
export class HomeService {
  getHomeData(): HomeData {
    return HOME_DATA;
  }
}