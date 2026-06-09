import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Sport, TrainingRecord, Achievement, AppView, SkillStatus, SkillCategory, SkillNode } from '@/types';
import { defaultSports } from '@/data/sports';
import { achievementDefinitions } from '@/data/achievements';

interface AppState {
  view: AppView;
  selectedSportId: string | null;
  sports: Sport[];
  trainingRecords: TrainingRecord[];
  achievements: Achievement[];
  newlyUnlockedAchievements: Achievement[];
  setView: (view: AppView) => void;
  selectSport: (sportId: string) => void;
  goBack: () => void;
  addCustomSport: (sport: Omit<Sport, 'id' | 'isCustom'>) => void;
  updateSkillStatus: (sportId: string, categoryId: string, skillId: string, status: SkillStatus) => void;
  toggleCategoryCollapse: (sportId: string, categoryId: string) => void;
  addTrainingRecord: (record: Omit<TrainingRecord, 'id' | 'createdAt'>) => void;
  deleteTrainingRecord: (recordId: string) => void;
  checkAchievements: () => void;
  clearNewAchievements: () => void;
  getSelectedSport: () => Sport | undefined;
  getSportRecords: (sportId: string) => TrainingRecord[];
  getProgressPercentage: (sport: Sport) => number;
  getCategoryProgress: (category: SkillCategory) => number;
  areSkillDependenciesMet: (sportId: string, skill: SkillNode) => boolean;
  getSkillById: (sportId: string, skillId: string) => SkillNode | undefined;
  resetAllData: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      view: 'select',
      selectedSportId: null,
      sports: defaultSports,
      trainingRecords: [],
      achievements: achievementDefinitions.map((a) => ({ ...a, unlocked: false })),
      newlyUnlockedAchievements: [],

      setView: (view) => set({ view }),

      selectSport: (sportId) => set({ selectedSportId: sportId, view: 'detail' }),

      goBack: () => set({ view: 'select', selectedSportId: null }),

      addCustomSport: (sportData) => {
        const newSport: Sport = {
          ...sportData,
          id: `custom-${Date.now()}`,
          isCustom: true,
        };
        set((state) => ({ sports: [...state.sports, newSport] }));
      },

      getSkillById: (sportId, skillId) => {
        const state = get();
        const sport = state.sports.find((s) => s.id === sportId);
        if (!sport) return undefined;
        for (const cat of sport.categories) {
          const skill = cat.skills.find((s) => s.id === skillId);
          if (skill) return skill;
        }
        return undefined;
      },

      areSkillDependenciesMet: (sportId, skill) => {
        if (!skill.dependencies || skill.dependencies.length === 0) return true;
        const state = get();
        return skill.dependencies.every((depId) => {
          const depSkill = state.getSkillById(sportId, depId);
          return depSkill && depSkill.status === 'mastered';
        });
      },

      updateSkillStatus: (sportId, categoryId, skillId, status) => {
        const state = get();
        const skill = state.getSkillById(sportId, skillId);
        if (!skill) return;

        if (status !== 'locked' && !state.areSkillDependenciesMet(sportId, skill)) {
          return;
        }

        set((state) => {
          const updatedSports = state.sports.map((sport) => {
            if (sport.id !== sportId) return sport;
            return {
              ...sport,
              categories: sport.categories.map((cat) => {
                if (cat.id !== categoryId) return cat;
                return {
                  ...cat,
                  skills: cat.skills.map((s) => {
                    if (s.id !== skillId) return s;
                    return { ...s, status };
                  }),
                };
              }),
            };
          });
          return { sports: updatedSports };
        });
        setTimeout(() => get().checkAchievements(), 100);
      },

      toggleCategoryCollapse: (sportId, categoryId) => {
        set((state) => ({
          sports: state.sports.map((sport) => {
            if (sport.id !== sportId) return sport;
            return {
              ...sport,
              categories: sport.categories.map((cat) => {
                if (cat.id !== categoryId) return cat;
                return { ...cat, collapsed: !cat.collapsed };
              }),
            };
          }),
        }));
      },

      addTrainingRecord: (record) => {
        const newRecord: TrainingRecord = {
          ...record,
          id: `record-${Date.now()}`,
          createdAt: Date.now(),
        };
        set((state) => ({ trainingRecords: [...state.trainingRecords, newRecord] }));
        setTimeout(() => get().checkAchievements(), 100);
      },

      deleteTrainingRecord: (recordId) => {
        set((state) => ({
          trainingRecords: state.trainingRecords.filter((r) => r.id !== recordId),
        }));
      },

      checkAchievements: () => {
        const state = get();
        const selectedSport = state.getSelectedSport();
        if (!selectedSport) return;

        const sportRecords = state.getSportRecords(selectedSport.id);
        const newUnlocked: Achievement[] = [];

        const updatedAchievements = state.achievements.map((achievement) => {
          if (achievement.unlocked) return achievement;
          try {
            if (achievement.condition(selectedSport, sportRecords)) {
              const unlocked = { ...achievement, unlocked: true, unlockedAt: Date.now() };
              newUnlocked.push(unlocked);
              return unlocked;
            }
          } catch (e) {
            console.error('Error checking achievement:', achievement.id, e);
          }
          return achievement;
        });

        if (newUnlocked.length > 0) {
          set({
            achievements: updatedAchievements,
            newlyUnlockedAchievements: [...state.newlyUnlockedAchievements, ...newUnlocked],
          });
        }
      },

      clearNewAchievements: () => set({ newlyUnlockedAchievements: [] }),

      getSelectedSport: () => {
        const state = get();
        return state.sports.find((s) => s.id === state.selectedSportId);
      },

      getSportRecords: (sportId) => {
        return get().trainingRecords.filter((r) => r.sportId === sportId).sort((a, b) => b.createdAt - a.createdAt);
      },

      getProgressPercentage: (sport) => {
        const total = sport.categories.reduce((sum, cat) => sum + cat.skills.length, 0);
        if (total === 0) return 0;
        const mastered = sport.categories.reduce(
          (sum, cat) => sum + cat.skills.filter((s) => s.status === 'mastered').length,
          0
        );
        return Math.round((mastered / total) * 100);
      },

      getCategoryProgress: (category) => {
        const total = category.skills.length;
        if (total === 0) return 0;
        const mastered = category.skills.filter((s) => s.status === 'mastered').length;
        return Math.round((mastered / total) * 100);
      },

      resetAllData: () => {
        set({
          sports: defaultSports,
          trainingRecords: [],
          achievements: achievementDefinitions.map((a) => ({ ...a, unlocked: false })),
          newlyUnlockedAchievements: [],
          view: 'select',
          selectedSportId: null,
        });
      },
    }),
    {
      name: 'sport-progress-tracker-storage',
    }
  )
);
