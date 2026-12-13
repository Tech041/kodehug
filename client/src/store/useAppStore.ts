import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type DemoUser = {
  username: string;
  email: string;
};

export type AssessmentMode = "mcq" | "theory";

type State = {
  menuOpen: boolean;
  bannerOpen: boolean;
  user: DemoUser | null;
  assessmentMode: AssessmentMode;
  assessmentIndex: number;
  assessmentAnswers: Record<string, number>;
  theoryResponses: Record<string, string>;
  remainingSeconds: number;
  assessmentDeadline: number | null;
  assessmentComplete: boolean;
  toggleMenu: () => void;
  closeMenu: () => void;
  closeBanner: () => void;
  setUser: (user: DemoUser) => void;
  logout: () => void;
  setAssessmentMode: (mode: AssessmentMode) => void;
  setAssessmentIndex: (index: number) => void;
  chooseAnswer: (questionId: string, answer: number) => void;
  writeTheoryResponse: (questionId: string, response: string) => void;
  startAssessmentTimer: () => void;
  tickAssessmentTimer: () => void;
  completeAssessment: () => void;
  resetAssessment: () => void;
};

const assessmentDuration = 60 * 60;

export const useAppStore = create<State>()(
  persist<State, [], [], Pick<State, "user">>(
    (set) => ({
      menuOpen: false,
      bannerOpen: true,
      user: null,
      assessmentMode: "mcq",
      assessmentIndex: 0,
      assessmentAnswers: {},
      theoryResponses: {},
      remainingSeconds: assessmentDuration,
      assessmentDeadline: null,
      assessmentComplete: false,
      toggleMenu: () => set((state) => ({ menuOpen: !state.menuOpen })),
      closeMenu: () => set({ menuOpen: false }),
      closeBanner: () => set({ bannerOpen: false }),
      setUser: (user) => set({ user }),
      logout: () => set({ user: null }),
      setAssessmentMode: (assessmentMode) =>
        set({
          assessmentMode,
          assessmentIndex: 0,
          assessmentAnswers: {},
          theoryResponses: {},
          remainingSeconds: assessmentDuration,
          assessmentDeadline: null,
          assessmentComplete: false,
        }),
      setAssessmentIndex: (assessmentIndex) => set({ assessmentIndex }),
      chooseAnswer: (questionId, answer) =>
        set((state) => ({
          assessmentAnswers: {
            ...state.assessmentAnswers,
            [questionId]: answer,
          },
        })),
      writeTheoryResponse: (questionId, response) =>
        set((state) => ({
          theoryResponses: {
            ...state.theoryResponses,
            [questionId]: response,
          },
        })),
      startAssessmentTimer: () =>
        set((state) =>
          state.assessmentDeadline
            ? {}
            : {
                assessmentDeadline: Date.now() + state.remainingSeconds * 1000,
              },
        ),
      tickAssessmentTimer: () =>
        set((state) => {
          if (state.assessmentComplete || !state.assessmentDeadline) return {};
          const remainingSeconds = Math.max(
            0,
            Math.ceil((state.assessmentDeadline - Date.now()) / 1000),
          );
          if (remainingSeconds === 0) {
            return { remainingSeconds, assessmentComplete: true };
          }
          return { remainingSeconds };
        }),
      completeAssessment: () => set({ assessmentComplete: true }),
      resetAssessment: () =>
        set({
          assessmentIndex: 0,
          assessmentAnswers: {},
          theoryResponses: {},
          remainingSeconds: assessmentDuration,
          assessmentDeadline: null,
          assessmentComplete: false,
        }),
    }),
    {
      name: "kodehug-demo-session",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user }),
    },
  ),
);
