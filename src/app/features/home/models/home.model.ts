export interface Challenge {
  id: number;

  title: string;
  description: string;

  progress: number;
  goal: number;

  reward: number;

  icon: string;
}

export interface HomeData {
  points: number;
  todayPoints: number;

  level: number;
  currentXp: number;
  requiredXp: number;

  streak: number;
  savedCo2: number;

  challenges: Challenge[];
}