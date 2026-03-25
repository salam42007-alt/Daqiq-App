import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { 
  SummarizeResponse, 
  GenerateQuizResponse, 
  SubmitQuizResponse 
} from "@workspace/api-client-react";

interface AppState {
  currentSummary: SummarizeResponse | null;
  setCurrentSummary: (summary: SummarizeResponse | null) => void;
  
  currentQuiz: GenerateQuizResponse | null;
  setCurrentQuiz: (quiz: GenerateQuizResponse | null) => void;
  
  quizResult: SubmitQuizResponse | null;
  setQuizResult: (result: SubmitQuizResponse | null) => void;
  
  clearSession: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentSummary: null,
      setCurrentSummary: (summary) => set({ currentSummary: summary }),
      
      currentQuiz: null,
      setCurrentQuiz: (quiz) => set({ currentQuiz: quiz }),
      
      quizResult: null,
      setQuizResult: (result) => set({ quizResult: result }),
      
      clearSession: () => set({ currentSummary: null, currentQuiz: null, quizResult: null }),
    }),
    {
      name: "daqiq-storage",
    }
  )
);
