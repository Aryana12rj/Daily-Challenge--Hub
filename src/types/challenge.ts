export type Category = 'kids' | 'students' | 'adults' | 'professionals';

export interface Challenge {
  id: number;
  category: Category;
  title: string;
  description: string;
  duration: string;
  icon: string;
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface UserProgress {
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate: string | null;
  totalCompleted: number;
  completedChallenges: number[];
}