// lib/project/store.ts

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CreateProjectFormValues } from "./project-schema";

interface ProjectDraftState {
  data: Partial<CreateProjectFormValues>;
  currentStep: number;

  // NEW: image URL storage
  projectImageUrls: string[];
  rewardImageUrls: Record<string, string>;

  // actions
  setStep: (step: number) => void;
  updateData: (values: Partial<CreateProjectFormValues>) => void;
  reset: () => void;

  // NEW: image url setters
  setProjectImageUrls: (urls: string[]) => void;
  setRewardImageUrl: (rewardId: string, url: string) => void;
}

export const useProjectDraftStore = create<ProjectDraftState>()(
  persist(
    (set) => ({
      data: {},
      currentStep: 1,

      // NEW
      projectImageUrls: [],
      rewardImageUrls: {},

      setStep: (step) => set({ currentStep: step }),

      updateData: (values) =>
        set((state) => ({
          data: { ...state.data, ...values },
        })),

      setProjectImageUrls: (urls) =>
        set(() => ({
          projectImageUrls: urls,
        })),

      setRewardImageUrl: (rewardId, url) =>
        set((state) => ({
          rewardImageUrls: {
            ...state.rewardImageUrls,
            [rewardId]: url,
          },
        })),

      reset: () =>
        set({
          data: {},
          currentStep: 1,
          projectImageUrls: [],
          rewardImageUrls: {},
        }),
    }),
    {
      name: "project-draft",
      partialize: (state) => ({
        data: state.data,
        currentStep: state.currentStep,

        // NEW — we do want to persist the URLs (safe)
        projectImageUrls: state.projectImageUrls,
        rewardImageUrls: state.rewardImageUrls,
      }),
    }
  )
);
