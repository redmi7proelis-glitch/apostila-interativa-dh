export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  description: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  category: string;
}

export interface ChapterSection {
  id: string;
  title: string;
  content: string;
  extraTip?: string; // Dica de prova / Atenção
}

export interface Chapter {
  id: number;
  title: string;
  subtitle: string;
  category: string;
  estimatedTime: string;
  difficulty: "Fácil" | "Médio" | "Difícil";
  sections: ChapterSection[];
  quiz: QuizQuestion[];
  cases: CaseStudy[];
  flashcards: Flashcard[];
}

export interface UserProgress {
  viewedSections: string[]; // List of chapter_section IDs read
  completedChapters: number[]; // List of Chapter IDs completed
  quizScores: Record<string, { score: number; total: number; completed: boolean }>; // chapterId -> score
  bookmarks: string[]; // List of Chapter ID + Section ID bookmarked
  notes: Record<string, string>; // Section ID -> note text
  flashcardProficiency: Record<string, "learnt" | "learning" | "unviewed">; // cardId -> state
  quizAnswers: Record<string, Record<string, number>>; // chapterId -> { questionId -> selectedIndex }
}
