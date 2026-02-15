import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Goal, GoalCategory, GoalFrequency } from '@/types';

interface GoalsState {
  goals: Goal[];
  addGoal: (goal: Omit<Goal, 'id' | 'userId' | 'createdAt' | 'updatedAt'>) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  incrementGoalProgress: (id: string, amount: number) => void;
  getGoalsByCategory: (category: GoalCategory) => Goal[];
  getActiveGoals: () => Goal[];
  getCompletedGoals: () => Goal[];
}

export const useGoalsStore = create<GoalsState>()(
  persist(
    (set, get) => ({
      goals: [],

      addGoal: (goalData) => {
        const newGoal: Goal = {
          ...goalData,
          id: `goal-${Date.now()}`,
          userId: '1', // TODO: Get from auth store
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        
        set((state) => ({
          goals: [...state.goals, newGoal],
        }));
      },

      updateGoal: (id, updates) => {
        set((state) => ({
          goals: state.goals.map((goal) =>
            goal.id === id
              ? { ...goal, ...updates, updatedAt: new Date() }
              : goal
          ),
        }));
      },

      deleteGoal: (id) => {
        set((state) => ({
          goals: state.goals.filter((goal) => goal.id !== id),
        }));
      },

      incrementGoalProgress: (id, amount) => {
        set((state) => ({
          goals: state.goals.map((goal) => {
            if (goal.id === id) {
              const newValue = goal.currentValue + amount;
              const isCompleted = newValue >= goal.targetValue;
              return {
                ...goal,
                currentValue: newValue,
                isCompleted,
                updatedAt: new Date(),
              };
            }
            return goal;
          }),
        }));
      },

      getGoalsByCategory: (category) => {
        return get().goals.filter((goal) => goal.category === category);
      },

      getActiveGoals: () => {
        const now = new Date();
        return get().goals.filter(
          (goal) => !goal.isCompleted && goal.endDate >= now
        );
      },

      getCompletedGoals: () => {
        return get().goals.filter((goal) => goal.isCompleted);
      },
    }),
    {
      name: 'goals-storage',
    }
  )
);
