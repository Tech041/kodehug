import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type LessonState = {
  completedLessonIds: string[];
  completeLesson: (lessonId: string) => void;
};

export const useLessonStore = create<LessonState>()(
  persist(
    (set) => ({
      completedLessonIds: [],
      completeLesson: (lessonId) =>
        set((state) =>
          state.completedLessonIds.includes(lessonId)
            ? state
            : { completedLessonIds: [...state.completedLessonIds, lessonId] },
        ),
    }),
    {
      name: "kodehug-lesson-progress",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        completedLessonIds: state.completedLessonIds,
      }),
    },
  ),
);
