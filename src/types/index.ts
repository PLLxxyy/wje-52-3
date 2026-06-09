export type SkillStatus = 'locked' | 'in-progress' | 'mastered';

export interface SkillNode {
  id: string;
  name: string;
  description: string;
  status: SkillStatus;
  category: string;
  dependencies?: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  icon: string;
  collapsed: boolean;
  skills: SkillNode[];
}

export interface Sport {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
  categories: SkillCategory[];
  isCustom?: boolean;
}

export interface TrainingRecord {
  id: string;
  sportId: string;
  date: string;
  duration: number;
  location: string;
  content: string;
  notes: string;
  skillIds: string[];
  createdAt: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  condition: (sport: Sport, records: TrainingRecord[]) => boolean;
  unlocked: boolean;
  unlockedAt?: number;
}

export type AppView = 'select' | 'detail';
