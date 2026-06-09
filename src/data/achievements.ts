import type { Achievement, Sport, TrainingRecord } from '@/types';

const countMasteredSkills = (sport: Sport): number => {
  return sport.categories.reduce(
    (sum, cat) => sum + cat.skills.filter((s) => s.status === 'mastered').length,
    0
  );
};

const countInProgressSkills = (sport: Sport): number => {
  return sport.categories.reduce(
    (sum, cat) => sum + cat.skills.filter((s) => s.status === 'in-progress').length,
    0
  );
};

const countTotalSkills = (sport: Sport): number => {
  return sport.categories.reduce((sum, cat) => sum + cat.skills.length, 0);
};

const getTotalTrainingHours = (records: TrainingRecord[]): number => {
  return records.reduce((sum, r) => sum + r.duration, 0) / 60;
};

const getTrainingCount = (records: TrainingRecord[]): number => {
  return records.length;
};

const isCategoryMastered = (sport: Sport, categoryId: string): boolean => {
  const category = sport.categories.find((c) => c.id === categoryId);
  if (!category) return false;
  return category.skills.every((s) => s.status === 'mastered');
};

export const achievementDefinitions: Omit<Achievement, 'unlocked' | 'unlockedAt'>[] = [
  {
    id: 'first-step',
    name: '迈出第一步',
    description: '标记第一个技能为进行中',
    icon: 'Footprints',
    condition: (sport: Sport) => countInProgressSkills(sport) >= 1,
  },
  {
    id: 'first-master',
    name: '初次掌握',
    description: '掌握第一个技能',
    icon: 'Trophy',
    condition: (sport: Sport) => countMasteredSkills(sport) >= 1,
  },
  {
    id: 'skill-5',
    name: '技能达人',
    description: '掌握 5 个技能',
    icon: 'Star',
    condition: (sport: Sport) => countMasteredSkills(sport) >= 5,
  },
  {
    id: 'skill-10',
    name: '技能大师',
    description: '掌握 10 个技能',
    icon: 'Award',
    condition: (sport: Sport) => countMasteredSkills(sport) >= 10,
  },
  {
    id: 'progress-25',
    name: '四分之一',
    description: '完成 25% 的技能树',
    icon: 'TrendingUp',
    condition: (sport: Sport) => {
      const total = countTotalSkills(sport);
      const mastered = countMasteredSkills(sport);
      return total > 0 && mastered / total >= 0.25;
    },
  },
  {
    id: 'progress-50',
    name: '半途而废？不存在的',
    description: '完成 50% 的技能树',
    icon: 'Target',
    condition: (sport: Sport) => {
      const total = countTotalSkills(sport);
      const mastered = countMasteredSkills(sport);
      return total > 0 && mastered / total >= 0.5;
    },
  },
  {
    id: 'progress-75',
    name: '即将登顶',
    description: '完成 75% 的技能树',
    icon: 'Mountain',
    condition: (sport: Sport) => {
      const total = countTotalSkills(sport);
      const mastered = countMasteredSkills(sport);
      return total > 0 && mastered / total >= 0.75;
    },
  },
  {
    id: 'progress-100',
    name: '全知全能',
    description: '完成 100% 的技能树',
    icon: 'Crown',
    condition: (sport: Sport) => {
      const total = countTotalSkills(sport);
      const mastered = countMasteredSkills(sport);
      return total > 0 && mastered / total >= 1;
    },
  },
  {
    id: 'first-training',
    name: '首次训练',
    description: '记录第一次训练',
    icon: 'Calendar',
    condition: (_sport: Sport, records: TrainingRecord[]) => getTrainingCount(records) >= 1,
  },
  {
    id: 'training-5',
    name: '坚持不懈',
    description: '记录 5 次训练',
    icon: 'Flame',
    condition: (_sport: Sport, records: TrainingRecord[]) => getTrainingCount(records) >= 5,
  },
  {
    id: 'training-10',
    name: '训练狂人',
    description: '记录 10 次训练',
    icon: 'Zap',
    condition: (_sport: Sport, records: TrainingRecord[]) => getTrainingCount(records) >= 10,
  },
  {
    id: 'hours-5',
    name: '5小时俱乐部',
    description: '累计训练时长达到 5 小时',
    icon: 'Clock',
    condition: (_sport: Sport, records: TrainingRecord[]) => getTotalTrainingHours(records) >= 5,
  },
  {
    id: 'hours-20',
    name: '20小时大师',
    description: '累计训练时长达到 20 小时',
    icon: 'Timer',
    condition: (_sport: Sport, records: TrainingRecord[]) => getTotalTrainingHours(records) >= 20,
  },
  {
    id: 'category-basic',
    name: '基础扎实',
    description: '掌握基础分类的所有技能',
    icon: 'Home',
    condition: (sport: Sport) => {
      const basicCategory = sport.categories.find((c) => c.id.includes('basic'));
      return basicCategory ? isCategoryMastered(sport, basicCategory.id) : false;
    },
  },
  {
    id: 'category-technique',
    name: '技术流',
    description: '掌握技术分类的所有技能',
    icon: 'Settings',
    condition: (sport: Sport) => {
      const techniqueCategory = sport.categories.find(
        (c) => c.id.includes('technique') || c.id.includes('maneuver') || c.id.includes('flat') || c.id.includes('casting') || c.id.includes('accuracy')
      );
      return techniqueCategory ? isCategoryMastered(sport, techniqueCategory.id) : false;
    },
  },
  {
    id: 'all-rounded',
    name: '全面发展',
    description: '每个分类至少掌握一个技能',
    icon: 'Layers',
    condition: (sport: Sport) => {
      return sport.categories.every((cat) =>
        cat.skills.some((s) => s.status === 'mastered')
      );
    },
  },
];

export const createAchievements = (): Achievement[] => {
  return achievementDefinitions.map((a) => ({
    ...a,
    unlocked: false,
  }));
};
