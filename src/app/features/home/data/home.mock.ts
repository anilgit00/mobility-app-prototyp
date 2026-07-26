import { HomeData } from '../models/home.model';

export const HOME_DATA: HomeData = {
  points: 3250,
  todayPoints: 120,

  level: 12,
  currentXp: 2150,
  requiredXp: 3000,

  streak: 12,

  savedCo2: 12.4,

  challenges: [
    {
      id: 1,
      title: 'Radfahrer',
      description: 'Nutze 15x das Fahrrad',
      progress: 12,
      goal: 15,
      reward: 250,
      icon: 'assets/icons/bike.svg'
    },
    {
      id: 2,
      title: 'ÖPNV Pro',
      description: 'Nutze 10x den ÖPNV',
      progress: 6,
      goal: 10,
      reward: 200,
      icon: 'assets/icons/bus.svg'
    },
    {
      id: 3,
      title: 'Zu Fuß',
      description: 'Gehe 20.000 Schritte',
      progress: 12450,
      goal: 20000,
      reward: 150,
      icon: 'assets/icons/fuß.svg'
    },
  ],
};