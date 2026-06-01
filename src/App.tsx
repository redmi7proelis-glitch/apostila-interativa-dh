import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Bookmark,
  Award,
  ChevronRight,
  ShieldAlert,
  Sliders,
  Type,
  Plus,
  Minus,
  Play,
  Square,
  HelpCircle,
  FileText,
  BookmarkCheck,
  CheckCircle,
  FolderOpen,
  Volume2,
  Trash2,
  Lightbulb,
  Search,
  Sparkles,
  RefreshCw,
  Library
} from "lucide-react";
import { Chapter, UserProgress, ChapterSection, Flashcard } from "./types";
import { defaultChapters } from "./data/chaptersData";
import { Glossary } from "./components/Glossary";
import { MockExam } from "./components/MockExam";
import { ChapterEditor } from "./components/ChapterEditor";
import { TeacherArea } from "./components/TeacherArea";
import { WelcomePage } from "./components/WelcomePage";
import { syncProgressToFirestore } from "./lib/sync";

// Styled custom dialog for adding notes inline
interface NoteModalProps {
  sectionId: string;
  initialText: string;
  onSave: (text: string) => void;
  onClose: () => void;
}

const NoteModal: React.FC<NoteModalProps> = ({ sectionId, initialText, onSave, onClose }) => {
  const [text, setText] = useState(initialText);
  return (
    <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-lg border border-stone-200 w-full max-w-md p-5 space-y-4 animate-in fade-in zoom-in-95 duration-150">
        <div>
          <h3 className="text-sm font-bold text-stone-900">Bloco de Notas Pessoais</h3>
          <p className="text-[10px] text-stone-500">Escreva anotações ou resumos para esta seção. Salva localmente.</p>
        </div>
        <textarea
          rows={5}
          className="w-full text-xs p-3 border border-stone-200 rounded-lg bg-stone-50 focus:bg-white focus:outline-hidden text-stone-800 leading-relaxed font-sans"
          placeholder="Digite seus resumos, macetes de memorização ou comentários..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="flex items-center justify-end gap-2 pt-2 border-t border-stone-100">
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg border border-stone-200 hover:bg-stone-50 text-[11px] font-semibold text-stone-600 transition-colors cursor-pointer"
          >
            Cancelar
          </button>
          <button
            onClick={() => {
              onSave(text);
              onClose();
            }}
            className="px-4 py-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-[11px] font-semibold transition-colors cursor-pointer"
          >
            Salvar Nota
          </button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  // Theme state: 'light' (clean white/stone) | 'dark' (slate colors) | 'sepia' (soft book color)
  const [theme, setTheme] = useState<"light" | "sepia" | "dark">("light");

  // Font family: 'sans' (Inter) | 'serif' (classic reading)
  const [serifFont, setSerifFont] = useState(false);

  // Font size multiplier
  const [fontSize, setFontSize] = useState<number>(16);

  // Chapters list (either loaded from local preservation or defaultChapters)
  const [chapters, setChapters] = useState<Chapter[]>([]);

  // User persistent progress
  const [progress, setProgress] = useState<UserProgress>({
    viewedSections: [],
    completedChapters: [],
    quizScores: {},
    bookmarks: [],
    notes: {},
    flashcardProficiency: {},
    quizAnswers: {}
  });

  // Active view control
  // 'dashboard' | 'chapter' | 'simulado' | 'glossary' | 'editor' | 'annotations' | 'professor'
  const [activeTab, setActiveTab] = useState<"dashboard" | "chapter" | "simulado" | "glossary" | "editor" | "annotations" | "professor">("dashboard");

  // Welcome page gateway overlay state
  const [showWelcome, setShowWelcome] = useState<boolean>(() => {
    return localStorage.getItem("dh_student_name") === null;
  });

  // Selected Chapter (for the Chapter View)
  const [activeChapterId, setActiveChapterId] = useState<number>(1);
  const [activeSectionId, setActiveSectionId] = useState<string>("");
  const [activeChapterTab, setActiveChapterTab] = useState<"theory" | "quiz" | "cases" | "flashcards">("theory");

  // Highlight word search in active chapter
  const [searchText, setSearchText] = useState("");

  // Quiz evaluation state (just for visual selection feedback)
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<Record<string, number>>({});
  const [isQuizSubmitted, setIsQuizSubmitted] = useState<Record<string, boolean>>({});

  // Audio / Speech State
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Note editor popup state
  const [editingNoteForSection, setEditingNoteForSection] = useState<string | null>(null);

  // Stats computation
  const overallReadCount = progress.viewedSections.length;
  // Dynamic total sections count
  const totalSectionsCount = chapters.reduce((acc, c) => acc + c.sections.length, 0);
  const readingProgressPercent = totalSectionsCount > 0 ? Math.round((overallReadCount / totalSectionsCount) * 100) : 0;

  // Initial data bootstrap matching localStorage
  useEffect(() => {
    try {
      const cachedChapters = localStorage.getItem("dh_chapters");
      if (cachedChapters) {
        setChapters(JSON.parse(cachedChapters));
      } else {
        setChapters(defaultChapters);
        localStorage.setItem("dh_chapters", JSON.stringify(defaultChapters));
      }

      const cachedProgress = localStorage.getItem("dh_progress");
      if (cachedProgress) {
        const parsed = JSON.parse(cachedProgress);
        setProgress(parsed);
        // Sync to Firestore on mount
        const totalCount = (JSON.parse(cachedChapters || "[]") as Chapter[]).reduce(
          (acc, c) => acc + (c.sections?.length || 0),
          0
        ) || 53;
        syncProgressToFirestore(parsed, totalCount).catch((err) => {
          console.warn("Initial sync to database failed:", err);
        });
      }
    } catch (e) {
      console.error("Erro ao resgatar histórico local:", e);
      setChapters(defaultChapters);
    }
  }, []);

  // Update default first section when chapterId changes
  useEffect(() => {
    const activeCh = chapters.find((c) => c.id === activeChapterId);
    if (activeCh && activeCh.sections.length > 0) {
      setActiveSectionId(activeCh.sections[0].id);
    }
    // Cancel any active Speech when changing chapters
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
    // Load existing answers if any
    const answersForCh = progress.quizAnswers[activeChapterId] || {};
    setSelectedQuizAnswers(answersForCh);
    setIsQuizSubmitted({ ...isQuizSubmitted, [activeChapterId]: progress.quizScores[activeChapterId]?.completed || false });
  }, [activeChapterId, chapters]);

  // Save Progress wrapper
  const saveProgressState = (newProgress: UserProgress) => {
    setProgress(newProgress);
    localStorage.setItem("dh_progress", JSON.stringify(newProgress));
    // Asynchronously synchronize online progress to Firestore database
    syncProgressToFirestore(newProgress, totalSectionsCount).catch((err) => {
      console.warn("Failed to sync progress to database:", err);
    });
  };

  // Mark / Toggle section read
  const toggleSectionRead = (sectionId: string, chId: number) => {
    const readList = [...progress.viewedSections];
    const isAlreadyRead = readList.includes(sectionId);

    if (isAlreadyRead) {
      const idx = readList.indexOf(sectionId);
      readList.splice(idx, 1);
    } else {
      readList.push(sectionId);
    }

    // Check if all sections in this chapter are read to auto-mark chapter complete
    const ch = chapters.find((c) => c.id === chId);
    let completedChapters = [...progress.completedChapters];
    if (ch) {
      const allSecsRead = ch.sections.every((s) => s.id === sectionId ? !isAlreadyRead : readList.includes(s.id));
      const hasCh = completedChapters.includes(chId);
      if (allSecsRead && !hasCh) {
        completedChapters.push(chId);
      } else if (!allSecsRead && hasCh) {
        completedChapters = completedChapters.filter((id) => id !== chId);
      }
    }

    saveProgressState({
      ...progress,
      viewedSections: readList,
      completedChapters,
    });
  };

  // Toggle bookmark / favorites
  const toggleBookmark = (sectionId: string) => {
    let bookmarkList = [...progress.bookmarks];
    if (bookmarkList.includes(sectionId)) {
      bookmarkList = bookmarkList.filter((b) => b !== sectionId);
    } else {
      bookmarkList.push(sectionId);
    }
    saveProgressState({ ...progress, bookmarks: bookmarkList });
  };

  // Handle Note Save
  const handleSaveNote = (sectionId: string, noteText: string) => {
    const updatedNotes = { ...progress.notes };
    if (!noteText.trim()) {
      delete updatedNotes[sectionId];
    } else {
      updatedNotes[sectionId] = noteText;
    }
    saveProgressState({ ...progress, notes: updatedNotes });
  };

  // Speech synthesizer audiobook toggling
  const handleToggleTextToSpeech = (textToRead: string) => {
    if (!("speechSynthesis" in window)) {
      alert("Seu navegador não possui suporte nativo para leitura de áudio.");
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      const plainText = textToRead.replace(/[*#`_\-]/g, ""); // Strip markdown tags for clean vocal audio
      const utterance = new SpeechSynthesisUtterance(plainText);
      utterance.lang = "pt-BR";
      utterance.rate = 1.0;

      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      setIsSpeaking(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  // Handle chapter grading
  const handleSubmitChapterQuiz = (chId: number) => {
    const ch = chapters.find((c) => c.id === chId);
    if (!ch) return;

    let correctCount = 0;
    ch.quiz.forEach((q) => {
      if (selectedQuizAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const isSubmittedList = { ...isQuizSubmitted, [chId]: true };
    setIsQuizSubmitted(isSubmittedList);

    const scoresUpdate = { ...progress.quizScores };
    scoresUpdate[chId] = {
      score: correctCount,
      total: ch.quiz.length,
      completed: true,
    };

    const quizAnswerList = { ...progress.quizAnswers };
    quizAnswerList[chId] = selectedQuizAnswers;

    saveProgressState({
      ...progress,
      quizScores: scoresUpdate,
      quizAnswers: quizAnswerList,
    });
  };

  // Retake quiz trigger
  const handleRetakeQuiz = (chId: number) => {
    setIsQuizSubmitted({ ...isQuizSubmitted, [chId]: false });
    const clearedAnswers = { ...selectedQuizAnswers };
    const ch = chapters.find((c) => c.id === chId);
    if (ch) {
      ch.quiz.forEach((q) => {
        delete clearedAnswers[q.id];
      });
    }
    setSelectedQuizAnswers(clearedAnswers);

    const scoresUpdate = { ...progress.quizScores };
    delete scoresUpdate[chId];

    saveProgressState({
      ...progress,
      quizScores: scoresUpdate,
    });
  };

  // Flashcards mastery toggling
  const handleToggleFlashcardProficiency = (cardId: string, stat: "learnt" | "learning") => {
    const prof = { ...progress.flashcardProficiency };
    if (prof[cardId] === stat) {
      prof[cardId] = "unviewed";
    } else {
      prof[cardId] = stat;
    }
    saveProgressState({ ...progress, flashcardProficiency: prof });
  };

  // Handle Custom Chapters Save from editor
  const handleSaveChaptersFromEditor = (updatedChapters: Chapter[]) => {
    setChapters(updatedChapters);
    localStorage.setItem("dh_chapters", JSON.stringify(updatedChapters));
  };

  const handleResetToOriginalChapters = () => {
    setChapters(defaultChapters);
    localStorage.setItem("dh_chapters", JSON.stringify(defaultChapters));
    // Clear progress to prevent invalid IDs
    setProgress({
      viewedSections: [],
      completedChapters: [],
      quizScores: {},
      bookmarks: [],
      notes: {},
      flashcardProficiency: {},
      quizAnswers: {}
    });
    localStorage.removeItem("dh_progress");
  };

  // Select first active chapter structure
  const activeChapterObj = chapters.find((c) => c.id === activeChapterId);
  const activeSectionObj = activeChapterObj?.sections.find((s) => s.id === activeSectionId);

  // Search filter query indicator
  const highlightSearchTextInContent = (text: string, search: string) => {
    if (!search.trim()) return text;
    const parts = text.split(new RegExp(`(${search})`, "gi"));
    return parts.map((part, index) =>
      part.toLowerCase() === search.toLowerCase() ? (
        <mark key={index} className="bg-yellow-200 text-stone-900 rounded-xs px-0.5 font-bold">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  // App Theme Styling Class mapper
  const getThemeClasses = () => {
    switch (theme) {
      case "dark":
        return "bg-slate-950 text-slate-100 selection:bg-blue-500/30 selection:text-white";
      case "sepia":
        return "bg-[#f5ebd7] text-[#4d3725] selection:bg-blue-650/20";
      default:
        return "bg-[#f8fafc] text-slate-900 selection:bg-blue-100";
    }
  };

  const getCardClasses = () => {
    switch (theme) {
      case "dark":
        return "bg-slate-900 border-slate-800 text-slate-200 shadow-none";
      case "sepia":
        return "bg-[#fcf8f0] border-[#e8dac0] text-[#553b26] shadow-none";
      default:
        return "bg-white border-slate-200 text-slate-800 shadow-[0_1px_3px_rgba(0,0,0,0.05)]";
    }
  };

  const getInputClasses = () => {
    switch (theme) {
      case "dark":
        return "bg-slate-950 border-slate-850 text-slate-100 focus:border-blue-500";
      case "sepia":
        return "bg-[#faf6ed] border-[#ebdcb9] text-[#4c3420] focus:border-blue-750";
      default:
        return "bg-slate-50 border-slate-200 text-slate-900 focus:border-blue-600 focus:bg-white";
    }
  };

  if (showWelcome) {
    return (
      <WelcomePage
        onEnter={(studentName) => {
          setShowWelcome(false);
          // Sync immediately with the new student name in the cloud database
          syncProgressToFirestore(progress, totalSectionsCount).catch((err) => {
            console.error("Failed to sync progress after welcome page name save:", err);
          });
        }}
        initialName={localStorage.getItem("dh_student_name") || ""}
        isDismissable={localStorage.getItem("dh_student_name") !== null}
        onClose={() => setShowWelcome(false)}
      />
    );
  }

  return (
    <div className={`min-h-screen ${getThemeClasses()} font-sans transition-colors duration-300 pb-12`}>
      {/* High Density Top Navigation / Progress Bar */}
      <header className="h-14 bg-slate-900 text-white flex items-center justify-between px-6 border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-3 select-none">
          <div 
            className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-lg italic text-white cursor-pointer" 
            onClick={() => setActiveTab("dashboard")}
          >
            DH
          </div>
          <h1 className="text-sm font-semibold tracking-wide uppercase hidden sm:block">Apostila Interativa: Direitos Humanos</h1>
          <h1 className="text-sm font-semibold tracking-wide uppercase sm:hidden">Apostila: DH</h1>
        </div>
        <div className="flex items-center gap-4 sm:gap-8">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase opacity-60 font-bold leading-none mb-1">Progresso do Curso</span>
            <div className="flex items-center gap-3 w-36 sm:w-48">
              <div className="flex-1 h-1.5 bg-slate-700 rounded-full">
                <div 
                  className="h-full bg-blue-500 rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)] transition-all duration-300" 
                  style={{ width: `${readingProgressPercent}%` }}
                ></div>
              </div>
              <span className="text-xs font-mono">{progress.completedChapters.length}/8</span>
            </div>
          </div>
          <button 
            onClick={() => {
              setActiveTab("simulado");
            }}
            className="bg-blue-600 hover:bg-blue-500 px-4 py-1.5 rounded text-xs font-bold transition-colors uppercase tracking-tight cursor-pointer text-white"
          >
            Certificado
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* Readings and Appearance Controls Strip */}
        <div className={`p-3 rounded-xl border ${getCardClasses()} flex flex-wrap items-center justify-between gap-4 mb-4`}>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-bold uppercase rounded">Ajustes de Leitura</span>
            <span className="text-slate-300">/</span>
            <span className="text-slate-500 text-[10px] font-medium uppercase">Personalização Visual</span>
          </div>

          <div className="flex items-center flex-wrap gap-2.5">
            {/* Quick Themes */}
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-md border border-slate-200 dark:border-slate-800 select-none">
              <button
                id="theme-light"
                onClick={() => setTheme("light")}
                className={`px-2.5 py-1 text-[10px] uppercase font-bold rounded transition-all cursor-pointer ${
                  theme === "light" ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]" : "text-slate-500 dark:text-slate-400"
                }`}
              >
                Claro
              </button>
              <button
                id="theme-sepia"
                onClick={() => setTheme("sepia")}
                className={`px-2.5 py-1 text-[10px] uppercase font-bold rounded transition-all cursor-pointer ${
                  theme === "sepia" ? "bg-[#fcf8f0] text-[#5c3e21] shadow-[0_1px_2px_rgba(0,0,0,0.05)]" : "text-slate-500 dark:text-slate-400"
                }`}
              >
                Sepia
              </button>
              <button
                id="theme-dark"
                onClick={() => setTheme("dark")}
                className={`px-2.5 py-1 text-[10px] uppercase font-bold rounded transition-all cursor-pointer ${
                  theme === "dark" ? "bg-slate-900 text-white shadow-[0_1px_2px_rgba(0,0,0,0.1)]" : "text-slate-500 dark:text-slate-400"
                }`}
              >
                Escuro
              </button>
            </div>

            {/* Serif Toggler */}
            <button
              id="serif-family-toggle"
              onClick={() => setSerifFont(!serifFont)}
              title="Mudar estilo de fonte"
              className={`p-1.5 rounded border border-slate-200 cursor-pointer flex items-center justify-center ${
                serifFont ? "bg-blue-100/60 border-blue-300 text-blue-900" : "bg-slate-50 text-slate-650 dark:text-slate-350 dark:border-slate-800 hover:bg-slate-100"
              }`}
            >
              <Type className="w-3.5 h-3.5" />
            </button>

            {/* Font Size controls */}
            <div className="flex items-center border border-slate-200 dark:border-slate-850 rounded p-0.5 select-none text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900">
              <button
                id="font-reduce-button"
                onClick={() => setFontSize(Math.max(12, fontSize - 1))}
                className="p-1 px-1.5 hover:bg-slate-200 dark:hover:bg-slate-800 rounded text-xs font-bold cursor-pointer"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="text-xs font-mono font-bold px-1.5 inline-block min-w-8 text-center">{fontSize}px</span>
              <button
                id="font-increase-button"
                onClick={() => setFontSize(Math.min(26, fontSize + 1))}
                className="p-1 px-1.5 hover:bg-slate-200 dark:hover:bg-slate-800 rounded text-xs font-bold cursor-pointer"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Global Progress Statistics Jumbotron */}
        <section className={`p-4 sm:p-5 mt-2 rounded-xl border ${getCardClasses()} flex flex-col md:flex-row md:items-center justify-between gap-4`}>
          <div className="space-y-1.5">
            <h2 className="text-[11px] font-bold uppercase tracking-widest text-slate-400">Progresso de Rendimento</h2>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-extrabold font-sans text-slate-900 dark:text-white">{readingProgressPercent}%</span>
              <div className="flex-1 max-w-sm w-32 sm:w-48 bg-slate-200 dark:bg-slate-850 h-1.5 rounded-full overflow-hidden">
                <div className="bg-blue-600 h-full transition-all duration-300" style={{ width: `${readingProgressPercent}%` }}></div>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Você leu <span className="font-bold text-slate-700 dark:text-white">{overallReadCount}</span> de <span className="font-bold text-slate-700 dark:text-white">{totalSectionsCount}</span> seções doutrinárias e concluiu <span className="font-bold text-slate-700 dark:text-white">{progress.completedChapters.length}</span> capítulos.
            </p>
          </div>

          {/* Quick Metrics Badge Grid */}
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-2 bg-slate-50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800 rounded">
              <span className="text-xs font-extrabold block text-slate-900 dark:text-white">{progress.completedChapters.length}</span>
              <span className="text-[9px] uppercase font-bold text-slate-400">Concluídos</span>
            </div>
            <div className="text-center p-2 bg-slate-50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800 rounded">
              <span className="text-xs font-extrabold block text-slate-900 dark:text-white">
                {Object.keys(progress.quizScores).length}
              </span>
              <span className="text-[9px] uppercase font-bold text-slate-400">Quizzes</span>
            </div>
            <div className="text-center p-2 bg-slate-50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800 rounded">
              <span className="text-xs font-extrabold block text-slate-900 dark:text-white">{progress.bookmarks.length}</span>
              <span className="text-[9px] uppercase font-bold text-slate-400">Salvos</span>
            </div>
          </div>
        </section>

        {/* Global Navigation Tabs Row */}
        <nav className="flex items-center gap-1.5 overflow-x-auto py-3 border-b border-slate-205 dark:border-slate-900 scrollbar-none">
          <button
            id="tab-dashboard"
            onClick={() => setActiveTab("dashboard")}
            className={`px-4 py-2 rounded text-xs font-semibold cursor-pointer whitespace-nowrap transition-all ${
              activeTab === "dashboard"
                ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
            }`}
          >
            Índice Geral (8 Capítulos)
          </button>
          <button
            id="tab-chapter"
            onClick={() => setActiveTab("chapter")}
            className={`px-4 py-2 rounded text-xs font-semibold cursor-pointer whitespace-nowrap transition-all ${
              activeTab === "chapter"
                ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
            }`}
          >
            Leitura Ativa do Capítulo
          </button>
          <button
            id="tab-simulado"
            onClick={() => setActiveTab("simulado")}
            className={`px-4 py-2 rounded text-xs font-semibold cursor-pointer whitespace-nowrap transition-all flex items-center gap-1.5 ${
              activeTab === "simulado"
                ? "bg-blue-600 text-white font-bold shadow-[0_1px_3px_rgba(37,99,235,0.2)]"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            Simulado Final & Certificado
          </button>
          <button
            id="tab-glossary"
            onClick={() => setActiveTab("glossary")}
            className={`px-4 py-2 rounded text-xs font-semibold cursor-pointer whitespace-nowrap transition-all ${
              activeTab === "glossary"
                ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
            }`}
          >
            Glossário Doutrinário
          </button>
          <button
            id="tab-annotations"
            onClick={() => setActiveTab("annotations")}
            className={`px-4 py-2 rounded text-xs font-semibold cursor-pointer whitespace-nowrap transition-all flex items-center gap-1 ${
              activeTab === "annotations"
                ? "bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-bold shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
            }`}
          >
            <BookmarkCheck className="w-3.5 h-3.5" />
            Meus Salvos/Notas ({progress.bookmarks.length + Object.keys(progress.notes).length})
          </button>
          
          <button
            id="tab-professor"
            onClick={() => setActiveTab("professor")}
            className={`px-4 py-2 rounded text-xs font-semibold cursor-pointer whitespace-nowrap transition-all flex items-center gap-1.5 border border-slate-200 dark:border-slate-800 ${
              activeTab === "professor"
                ? "bg-blue-600 text-white font-bold shadow-[0_1px_2px_rgba(0,0,0,0.05)] border-blue-600"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900"
            }`}
          >
            <Sliders className="w-3.5 h-3.5" />
            Área do Professor
          </button>

          <button
            onClick={() => setShowWelcome(true)}
            className="px-4 py-2 rounded text-xs font-semibold cursor-pointer whitespace-nowrap transition-all flex items-center gap-1.5 border border-dashed border-slate-300 dark:border-slate-800 text-slate-500 dark:text-slate-405 hover:bg-slate-100 dark:hover:bg-slate-900 mb-0.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Boas-vindas (GI)
          </button>
        </nav>

        {/* Global Tab Content Engine */}
        <main className="mt-5">
          {/* Index / Dashboard View */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              {/* Introduction Bento Overview */}
              <div className={`p-6 rounded-xl border ${getCardClasses()} grid grid-cols-1 md:grid-cols-3 gap-6 items-center`}>
                <div className="md:col-span-2 space-y-3">
                  <span className="px-2.5 py-1 text-[9px] uppercase tracking-wider font-mono font-bold bg-blue-105 dark:bg-blue-950 text-blue-800 dark:text-blue-200 rounded-sm">
                    Estudo Organizado
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white font-sans tracking-tight">
                    Domine os Direitos Humanos de modo Estruturado
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl font-sans">
                    Nossa apostila foi metodologicamente dividida em exatamente <strong>8 capítulos progressivos</strong>. Cada nível oferece material teórico consagrado, testes de memorização imediata com avaliação explicada linha por linha, estudos de caso sob dilemas jurídicos reais e flashcards de revisão rápida no formato internacional de memorização ativa.
                  </p>
                </div>
                <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200/50 dark:border-slate-800 space-y-3 text-center md:text-left">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300">Resumo de Rendimento</h4>
                  <div className="space-y-1 text-xs">
                    <p className="flex justify-between">
                      <span className="text-slate-500">Módulos Concluídos:</span>
                      <span className="font-semibold">{progress.completedChapters.length} / 8</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-slate-500">Notas Adicionadas:</span>
                      <span className="font-semibold">{Object.keys(progress.notes).length} resumos</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-slate-500">Respostas Corretas:</span>
                      <span className="font-semibold">
                        {Object.values(progress.quizScores).reduce((acc: number, q: any) => acc + (q?.score || 0), 0)} acertos
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Grid of the 8 chapters */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 font-sans">
                  Sumário da Disciplina (8 Capítulos)
                </h3>
                {chapters.length === 0 ? (
                  <div className="text-center py-12 text-stone-400 text-xs">Aguardando carregamento da apostila...</div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {chapters.map((ch) => {
                      const isCompleted = progress.completedChapters.includes(ch.id);
                      const isReading = progress.viewedSections.some((secId) => secId.startsWith(`ch${ch.id}_`)) && !isCompleted;
                      const quizStats = progress.quizScores[ch.id];

                      return (
                        <div
                          key={ch.id}
                          className={`rounded border ${getCardClasses()} p-5 flex flex-col justify-between hover:border-blue-500/50 transition-all duration-200 group relative shadow-[0_1px_3px_rgba(0,0,0,0.05)]`}
                        >
                          {/* Top Tag & Status */}
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <span className="text-[10px] text-slate-400 font-mono tracking-wider font-bold">
                              #MÓDULO 0{ch.id}
                            </span>

                            {isCompleted ? (
                              <span className="px-2 py-0.5 rounded-sm bg-emerald-100 text-emerald-800 text-[9px] font-bold">
                                Concluído ✅
                              </span>
                            ) : isReading ? (
                              <span className="px-2 py-0.5 rounded-sm bg-blue-105 text-blue-900 text-[9px] font-bold animate-pulse">
                                Lendo
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-sm bg-slate-100 text-slate-600 dark:bg-slate-900 dark:text-slate-400 text-[9px] font-semibold">
                                Pendente
                              </span>
                            )}
                          </div>

                          {/* Body Content */}
                          <div className="space-y-2 flex-grow">
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight font-sans tracking-tight group-hover:text-blue-600 transition-colors">
                              {ch.title}
                            </h4>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed font-sans">
                              {ch.subtitle}
                            </p>
                          </div>

                          {/* Meta attributes */}
                          <div className="border-t border-slate-200/50 dark:border-slate-800/65 mt-4 pt-3 space-y-2 text-[10px] text-slate-500">
                            <div className="flex justify-between items-center">
                              <span>Categoria:</span>
                              <span className="font-semibold text-slate-700 dark:text-slate-300">{ch.category}</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span>Dificuldade:</span>
                              <span
                                className={`font-bold px-1.5 py-0.5 rounded-xs ${
                                  ch.difficulty === "Fácil"
                                    ? "text-emerald-700 bg-emerald-50"
                                    : ch.difficulty === "Médio"
                                    ? "text-blue-800 bg-blue-50"
                                    : "text-red-700 bg-red-50"
                                }`}
                              >
                                {ch.difficulty}
                              </span>
                            </div>
                            <div className="flex justify-between items-center text-[10px]">
                              <span>Tempo estimado:</span>
                              <span className="font-bold text-slate-650 dark:text-slate-300">{ch.estimatedTime}</span>
                            </div>

                            {/* Quiz result status */}
                            {quizStats && (
                              <div className="bg-slate-50 dark:bg-slate-900/60 p-1.5 rounded text-[9px] flex items-center justify-between text-slate-650 dark:text-slate-400 border border-slate-200/40">
                                <span>Quiz Resolvido:</span>
                                <span className="font-bold text-blue-700">
                                  {quizStats.score} / {quizStats.total} Acertos
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Action Button */}
                          <button
                            id={`study-chapter-${ch.id}`}
                            onClick={() => {
                              setActiveChapterId(ch.id);
                              setActiveChapterTab("theory");
                              setActiveTab("chapter");
                            }}
                            className="mt-4 w-full py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded text-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <span>Estudar Capítulo</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Active Reader & Chapter View */}
          {activeTab === "chapter" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column Navigation pane of Chapter sections */}
              <div className="lg:col-span-3 space-y-4">
                <div className={`p-4 rounded-xl border ${getCardClasses()} space-y-4 shadow-[0_1px_3px_rgba(0,0,0,0.05)]`}>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                      Estudo Ativo
                    </span>
                    <select
                      id="select-chapter-dropdown"
                      className="w-full mt-1.5 p-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded text-xs font-bold text-slate-850 dark:text-white focus:border-blue-500"
                      value={activeChapterId}
                      onChange={(e) => setActiveChapterId(Number(e.target.value))}
                    >
                      {chapters.map((ch) => (
                        <option key={ch.id} value={ch.id}>
                          Capítulo {ch.id}: {ch.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Sidebar list of sections in active Chapter */}
                  <div className="space-y-1 pt-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Seções Teóricas:</span>
                    {activeChapterObj?.sections.map((sec) => {
                      const isSectionRead = progress.viewedSections.includes(sec.id);
                      const isBookmarked = progress.bookmarks.includes(sec.id);
                      const hasNote = progress.notes[sec.id] !== undefined;

                      return (
                        <button
                          key={sec.id}
                          id={`sidebar-select-section-${sec.id}`}
                          onClick={() => {
                            setActiveSectionId(sec.id);
                            setActiveChapterTab("theory");
                          }}
                          className={`w-full text-left p-2.5 rounded text-xs leading-snug flex items-center justify-between gap-1.5 transition-all text-slate-700 cursor-pointer ${
                            activeSectionId === sec.id && activeChapterTab === "theory"
                              ? "bg-blue-50 border-l-4 border-l-blue-600 text-blue-900 font-bold"
                              : "hover:bg-slate-50 dark:hover:bg-slate-800 border-l-4 border-l-transparent text-slate-650 dark:text-slate-300"
                          }`}
                        >
                          <span className="truncate">{sec.title}</span>
                          <div className="flex items-center gap-1 flex-shrink-0">
                            {isBookmarked && <Bookmark className="w-3 h-3 text-blue-600 fill-blue-600" />}
                            {hasNote && <FileText className="w-3 h-3 text-slate-500" />}
                            {isSectionRead ? (
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Sidebar Quick Tabs for Quizzes/Flashcards */}
                  <div className="border-t border-slate-200/50 dark:border-slate-800/65 pt-3 space-y-1.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                      Dinâmicas do Módulo:
                    </span>

                    <button
                      id="sidebar-select-quiz"
                      onClick={() => setActiveChapterTab("quiz")}
                      className={`w-full text-left p-2.5 rounded text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                        activeChapterTab === "quiz" 
                          ? "bg-blue-50 border-l-4 border-l-blue-600 text-blue-905 font-bold" 
                          : "hover:bg-slate-50 dark:hover:bg-slate-800 border-l-4 border-l-transparent text-slate-650 dark:text-slate-300"
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <HelpCircle className="w-3.5 h-3.5" /> Quiz Gramatical
                      </span>
                      {progress.quizScores[activeChapterId]?.completed && (
                        <span className="bg-emerald-100 text-emerald-800 text-[8px] font-extrabold px-1.5 py-0.5 rounded-sm">
                          {progress.quizScores[activeChapterId].score} ACERTOS
                        </span>
                      )}
                    </button>

                    <button
                      id="sidebar-select-cases"
                      onClick={() => setActiveChapterTab("cases")}
                      className={`w-full text-left p-2.5 rounded text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                        activeChapterTab === "cases" 
                          ? "bg-blue-50 border-l-4 border-l-blue-600 text-blue-905 font-bold" 
                          : "hover:bg-slate-50 dark:hover:bg-slate-800 border-l-4 border-l-transparent text-slate-650 dark:text-slate-300"
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <ShieldAlert className="w-3.5 h-3.5" /> Caso Prático
                      </span>
                    </button>

                    <button
                      id="sidebar-select-flashcards"
                      onClick={() => setActiveChapterTab("flashcards")}
                      className={`w-full text-left p-2.5 rounded text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
                        activeChapterTab === "flashcards" 
                          ? "bg-blue-50 border-l-4 border-l-blue-600 text-blue-905 font-bold" 
                          : "hover:bg-slate-50 dark:hover:bg-slate-800 border-l-4 border-l-transparent text-slate-650 dark:text-slate-300"
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <Volume2 className="w-3.5 h-3.5" /> Flashcards
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Center/Right Column Reader Pane */}
              <div className="lg:col-span-9 space-y-6">
                {/* Visual Tab Selection for Chapters (Duplicates sidebar for UX accessibility) */}
                <div className={`p-1 rounded-xl border border-slate-200/50 bg-slate-100/60 dark:bg-slate-900/40 grid grid-cols-4 select-none`}>
                  <button
                    id="subtab-theory"
                    onClick={() => setActiveChapterTab("theory")}
                    className={`py-2 text-[11px] font-bold uppercase rounded-lg transition-all cursor-pointer text-center ${
                      activeChapterTab === "theory" ? "bg-white dark:bg-slate-800 shadow-xs text-slate-950 dark:text-white" : "text-slate-500"
                    }`}
                  >
                    Estudo Teórico
                  </button>
                  <button
                    id="subtab-quiz"
                    onClick={() => setActiveChapterTab("quiz")}
                    className={`py-2 text-[11px] font-bold uppercase rounded-lg transition-all cursor-pointer text-center ${
                      activeChapterTab === "quiz" ? "bg-white dark:bg-slate-800 shadow-xs text-slate-950 dark:text-white" : "text-slate-500"
                    }`}
                  >
                    Questionário
                  </button>
                  <button
                    id="subtab-cases"
                    onClick={() => setActiveChapterTab("cases")}
                    className={`py-2 text-[11px] font-bold uppercase rounded-lg transition-all cursor-pointer text-center ${
                      activeChapterTab === "cases" ? "bg-white dark:bg-slate-800 shadow-xs text-slate-950 dark:text-white" : "text-slate-500"
                    }`}
                  >
                    Estudo de Caso
                  </button>
                  <button
                    id="subtab-flashcards"
                    onClick={() => setActiveChapterTab("flashcards")}
                    className={`py-2 text-[11px] font-bold uppercase rounded-lg transition-all cursor-pointer text-center ${
                      activeChapterTab === "flashcards" ? "bg-white dark:bg-slate-800 shadow-xs text-slate-950 dark:text-white" : "text-slate-500"
                    }`}
                  >
                    Flashcards
                  </button>
                </div>

                {activeChapterObj && (
                  <div>
                    {/* STUDY THEORY TAB */}
                    {activeChapterTab === "theory" && activeSectionObj && (
                      <div className="space-y-6 animate-in fade-in duration-300">
                        {/* Section Header Card */}
                        <div className={`p-5 rounded-xl border ${getCardClasses()} space-y-4`}>
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400">
                                Capítulo {activeChapterObj.id} &bull; {activeChapterObj.category}
                              </span>
                              <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                                {activeSectionObj.title}
                              </h2>
                            </div>

                            {/* Section bookmarks/speaker floating action tray */}
                            <div className="flex items-center gap-1.5 flex-shrink-0">
                              {/* Audio Reader Play Toggler */}
                              <button
                                id="narrate-section-button"
                                onClick={() => handleToggleTextToSpeech(activeSectionObj.content)}
                                className={`p-2.5 rounded-lg border cursor-pointer ${
                                  isSpeaking
                                    ? "bg-red-50 hover:bg-red-100 border-red-200 text-red-700 animate-pulse"
                                    : "bg-surface text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:border-slate-800"
                                }`}
                                title={isSpeaking ? "Interromper Narrador" : "Ouvir Seção (Narrador)"}
                              >
                                {isSpeaking ? <Square className="w-4 h-4 fill-red-700" /> : <Play className="w-4 h-4 fill-slate-600 dark:fill-slate-350" />}
                              </button>

                              {/* Flag as Bookmarked */}
                              <button
                                id="bookmark-section-button"
                                onClick={() => toggleBookmark(activeSectionObj.id)}
                                className={`p-2.5 rounded-lg border cursor-pointer ${
                                  progress.bookmarks.includes(activeSectionObj.id)
                                    ? "bg-blue-50 border-blue-300 text-blue-700"
                                    : "bg-surface text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:border-slate-800"
                                }`}
                                title="Salvar como Favorito"
                              >
                                <Bookmark className="w-4 h-4" />
                              </button>

                              {/* Open Notepad Modal */}
                              <button
                                id="add-note-section-button"
                                onClick={() => setEditingNoteForSection(activeSectionObj.id)}
                                className={`p-2.5 rounded-lg border cursor-pointer ${
                                  progress.notes[activeSectionObj.id]
                                    ? "bg-slate-900 border-slate-800 text-white"
                                    : "bg-surface text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:border-slate-800"
                                }`}
                                title="Fazer Anotação"
                              >
                                <FileText className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Words Highlighting Box */}
                          <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-400" />
                            <input
                              id="text-highlight-search"
                              type="text"
                              placeholder="Filtro rápido de termos no texto..."
                              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-205 rounded-md text-[11px] focus:outline-hidden focus:border-blue-500 text-slate-700"
                              value={searchText}
                              onChange={(e) => setSearchText(e.target.value)}
                            />
                          </div>
                        </div>

                        {/* Text reader block */}
                        <div
                          className={`p-6 sm:p-8 rounded-xl border ${getCardClasses()} font-sans leading-relaxed`}
                          style={{
                            fontFamily: serifFont ? "Georgia, Cambria, 'Times New Roman', serif" : "inherit",
                            fontSize: `${fontSize}px`,
                          }}
                        >
                          {/* Render and clean the text content split with highlights */}
                          <div className="space-y-4">
                            {activeSectionObj.content.split("\n\n").map((para, pIdx) => {
                              // If paragraph is a markdown bullet/list
                              if (para.trim().startsWith("* ") || para.trim().startsWith("- ")) {
                                return (
                                  <ul key={pIdx} className="list-disc pl-5 space-y-1 my-3">
                                    {para.split("\n").map((li, lIdx) => (
                                      <li key={lIdx}>
                                        {highlightSearchTextInContent(li.replace(/^[\s*-]+/, ""), searchText)}
                                      </li>
                                    ))}
                                  </ul>
                                );
                              }

                              // Bold styling parser
                              const boldRegex = /\*\*(.*?)\*\*/g;
                              if (boldRegex.test(para)) {
                                const parts = para.split(boldRegex);
                                return (
                                  <p key={pIdx} className="leading-relaxed font-sans">
                                    {parts.map((pSub, sIdx) => {
                                      const isBold = sIdx % 2 !== 0;
                                      const rawText = highlightSearchTextInContent(pSub, searchText);
                                      return isBold ? <strong key={sIdx} className="font-extrabold text-blue-900 dark:text-blue-300">{rawText}</strong> : rawText;
                                    })}
                                  </p>
                                );
                              }

                              return (
                                <p key={pIdx} className="leading-relaxed font-sans">
                                  {highlightSearchTextInContent(para, searchText)}
                                </p>
                              );
                            })}
                          </div>

                          {/* Extra callouts/tips */}
                          {activeSectionObj.extraTip && (
                            <div className="mt-8 p-4 rounded bg-blue-50 border-l-4 border-blue-650 text-blue-950 font-sans text-xs space-y-1 dark:bg-slate-900 dark:border-blue-500 dark:text-slate-200">
                              {activeSectionObj.extraTip.split("\n").map((line, lIdx) => (
                                <p key={lIdx} className="font-sans">
                                  {line}
                                </p>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Persistent Student Notebook (inline view) */}
                        {progress.notes[activeSectionObj.id] && (
                          <div className="p-4 rounded border border-slate-200 bg-slate-50/50 dark:bg-slate-940 text-xs text-slate-700 dark:text-slate-350 space-y-2 relative">
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-slate-500 uppercase tracking-wider block text-[10px]">
                                📝 Meu resumo salvo de estudo:
                              </span>
                              <button
                                id="delete-note-inline"
                                onClick={() => handleSaveNote(activeSectionObj.id, "")}
                                className="text-slate-400 hover:text-red-600 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <p className="italic font-sans leading-relaxed">{progress.notes[activeSectionObj.id]}</p>
                          </div>
                        )}

                        {/* Section Actions / Nav controls */}
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-slate-200/55 dark:border-slate-800">
                          {/* Finish Section Toggle */}
                          <button
                            id="toggle-section-read-state"
                            onClick={() => toggleSectionRead(activeSectionObj.id, activeChapterId)}
                            className={`px-5 py-3 rounded text-xs font-semibold select-none flex items-center justify-center gap-2 transition-all cursor-pointer leading-none ${
                              progress.viewedSections.includes(activeSectionObj.id)
                                ? "bg-emerald-100 hover:bg-emerald-200 text-emerald-800 border border-emerald-300"
                                : "bg-blue-600 hover:bg-blue-500 text-white font-bold"
                            }`}
                          >
                            <CheckCircle className="w-4 h-4" />
                            {progress.viewedSections.includes(activeSectionObj.id)
                              ? "Marcar como Seção não Lida"
                              : "Marcar Seção como Lida ✅"}
                          </button>

                          {/* Quick Navigation Panel */}
                          <div className="flex items-center gap-2">
                            {/* Previous Chapter Section Button */}
                            <button
                              id="btn-prev-section"
                              disabled={activeChapterObj.sections[0].id === activeSectionId}
                              onClick={() => {
                                const activeIdx = activeChapterObj.sections.findIndex((s) => s.id === activeSectionId);
                                if (activeIdx > 0) setActiveSectionId(activeChapterObj.sections[activeIdx - 1].id);
                              }}
                              className={`px-3 py-2 border rounded text-xs leading-none cursor-pointer ${
                                activeChapterObj.sections[0].id === activeSectionId
                                  ? "text-slate-300 bg-slate-50 dark:bg-slate-900/20 cursor-not-allowed border-slate-100"
                                  : "text-slate-700 bg-white hover:bg-slate-50 border-slate-205 dark:border-slate-800 dark:text-slate-300 dark:bg-slate-900"
                              }`}
                            >
                              Anterior
                            </button>

                            {/* Next Section Button */}
                            <button
                              id="btn-next-section"
                              disabled={activeChapterObj.sections[activeChapterObj.sections.length - 1].id === activeSectionId}
                              onClick={() => {
                                const activeIdx = activeChapterObj.sections.findIndex((s) => s.id === activeSectionId);
                                if (activeIdx < activeChapterObj.sections.length - 1) {
                                  setActiveSectionId(activeChapterObj.sections[activeIdx + 1].id);
                                }
                              }}
                              className={`px-3 py-2 border rounded text-xs leading-none cursor-pointer ${
                                activeChapterObj.sections[activeChapterObj.sections.length - 1].id === activeSectionId
                                  ? "text-slate-300 bg-slate-50 dark:bg-slate-900/20 cursor-not-allowed border-slate-100"
                                  : "text-slate-700 bg-white hover:bg-slate-50 border-slate-205 dark:border-slate-800 dark:text-slate-300 dark:bg-slate-900"
                              }`}
                            >
                              Próxima Seção
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* INTERACTIVE QUIZ TAB */}
                    {activeChapterTab === "quiz" && (
                      <div className="space-y-6 animate-in fade-in duration-300">
                        <div className={`p-5 rounded-xl border ${getCardClasses()} space-y-2`}>
                          <h3 className="text-base font-bold text-slate-900 dark:text-white">
                            Questionário do Capítulo {activeChapterObj.id}
                          </h3>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            Responda a estas questões de simulação oficial da Doutrina Nacional Brasileira para validar seu aproveitamento e absorver feedback comentados.
                          </p>
                        </div>

                        {/* Questions list */}
                        <div className="space-y-4">
                          {activeChapterObj.quiz.map((q, idx) => {
                            const selectedAnswer = selectedQuizAnswers[q.id];
                            const isSubmitted = isQuizSubmitted[activeChapterId];
                            const isOptionCorrect = selectedAnswer === q.correctAnswer;

                            return (
                              <div key={q.id} className={`p-5 rounded-xl border ${getCardClasses()} space-y-4`}>
                                <div className="flex items-start justify-between gap-3">
                                  <span className="text-[10px] bg-slate-200 px-2 py-0.5 rounded-sm font-mono font-bold text-slate-750">
                                    Questão {idx + 1}
                                  </span>
                                  {isSubmitted && (
                                    <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-sm ${
                                      isOptionCorrect ? "text-emerald-700 bg-emerald-50" : "text-red-700 bg-red-50"
                                    }`}>
                                      {isOptionCorrect ? "Acerto ✅" : "Erro ❌"}
                                    </span>
                                  )}
                                </div>

                                <p className="text-xs sm:text-sm font-semibold text-slate-950 dark:text-slate-100 leading-relaxed font-sans">
                                  {q.question}
                                </p>

                                {/* Options */}
                                <div className="space-y-2">
                                  {q.options.map((opt, optIdx) => {
                                    const isSelected = selectedAnswer === optIdx;
                                    const showAsCorrect = isSubmitted && optIdx === q.correctAnswer;
                                    const showAsError = isSubmitted && isSelected && optIdx !== q.correctAnswer;

                                    return (
                                      <button
                                        key={optIdx}
                                        id={`quiz-${activeChapterId}-q-${idx}-opt-${optIdx}`}
                                        disabled={isSubmitted}
                                        onClick={() => setSelectedQuizAnswers({ ...selectedQuizAnswers, [q.id]: optIdx })}
                                        className={`w-full text-left p-3 rounded border text-xs leading-relaxed transition-all cursor-pointer flex items-start gap-2.5 ${
                                          showAsCorrect
                                            ? "bg-emerald-50 border-emerald-600 text-emerald-950 font-medium"
                                            : showAsError
                                            ? "bg-red-50 border-red-500 text-red-950"
                                            : isSelected
                                            ? "bg-blue-50 border-blue-600 text-blue-950 font-medium"
                                            : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700"
                                        }`}
                                      >
                                        <span className="w-5 h-5 rounded-full bg-white flex items-center justify-center font-bold text-[10px] flex-shrink-0 border border-slate-200 text-slate-500 font-mono">
                                          {String.fromCharCode(65 + optIdx)}
                                        </span>
                                        <span>{opt}</span>
                                      </button>
                                    );
                                  })}
                                </div>

                                {/* Explanation block after submission */}
                                {isSubmitted && (
                                  <div className="bg-slate-50 p-3.5 rounded border border-slate-100 text-[11px] leading-relaxed text-slate-650 font-sans space-y-1">
                                    <p className="font-bold text-slate-900 font-sans">Gabarito Factual Comentado:</p>
                                    <p className="font-sans text-slate-600">{q.explanation}</p>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {/* Quiz Controls */}
                        <div className="flex items-center gap-3">
                          {!isQuizSubmitted[activeChapterId] ? (
                            <button
                              id="submit-chapter-quiz"
                              disabled={Object.keys(selectedQuizAnswers).length < activeChapterObj.quiz.length}
                              onClick={() => handleSubmitChapterQuiz(activeChapterId)}
                              className={`px-5 py-3 rounded text-xs font-semibold select-none flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                                Object.keys(selectedQuizAnswers).length < activeChapterObj.quiz.length
                                  ? "bg-slate-200 text-slate-400 cursor-not-allowed border-slate-200/50"
                                  : "bg-blue-600 hover:bg-blue-500 text-white font-bold"
                              }`}
                            >
                              Enviar Respostas
                            </button>
                          ) : (
                            <button
                              id="retake-chapter-quiz"
                              onClick={() => handleRetakeQuiz(activeChapterId)}
                              className="px-4 py-2.5 rounded border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
                            >
                              <RefreshCw className="w-3.5 h-3.5" />
                              Refazer Questionário
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    {/* INTERACTIVE CASE STUDY TAB */}
                    {activeChapterTab === "cases" && activeChapterObj.cases.map((cSession) => {
                      const userChoice = progress.quizAnswers[activeChapterId]?.[`case_${cSession.id}`];
                      const isSubmitted = userChoice !== undefined;

                      return (
                        <div key={cSession.id} className="space-y-6 animate-in fade-in duration-300">
                          {/* Case intro card */}
                          <div className={`p-6 rounded-xl border ${getCardClasses()} space-y-3`}>
                            <span className="text-[10px] font-mono tracking-widest font-bold text-slate-400 uppercase">
                              Dilema Constitucional Ativo
                            </span>
                            <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                              {cSession.title}
                            </h3>
                            <p className="text-xs text-slate-650 dark:text-slate-400 leading-relaxed font-sans">
                              {cSession.description}
                            </p>
                          </div>

                          {/* Interactive question panel */}
                          <div className={`p-6 rounded-xl border ${getCardClasses()} space-y-4`}>
                            <p className="text-xs sm:text-sm font-semibold text-slate-850 dark:text-slate-100 leading-relaxed">
                              {cSession.question}
                            </p>

                            <div className="space-y-2">
                              {cSession.options.map((option, oIdx) => {
                                const isSelected = userChoice === oIdx;
                                const showAsCorrect = isSubmitted && oIdx === cSession.correctAnswer;
                                const showAsError = isSubmitted && isSelected && oIdx !== cSession.correctAnswer;

                                return (
                                  <button
                                    key={oIdx}
                                    id={`case-${cSession.id}-opt-${oIdx}`}
                                    disabled={isSubmitted}
                                    onClick={() => {
                                      // Save case answer directly in persistent state
                                      const answersForCh = progress.quizAnswers[activeChapterId] || {};
                                      answersForCh[`case_${cSession.id}`] = oIdx;
                                      saveProgressState({
                                        ...progress,
                                        quizAnswers: { ...progress.quizAnswers, [activeChapterId]: answersForCh },
                                      });
                                    }}
                                    className={`w-full text-left p-3.5 rounded border text-xs leading-relaxed transition-all cursor-pointer flex items-start gap-2.5 ${
                                      showAsCorrect
                                        ? "bg-emerald-50 border-emerald-600 text-emerald-950 font-medium"
                                        : showAsError
                                        ? "bg-red-50 border-red-500 text-red-950"
                                        : isSelected
                                        ? "bg-blue-50 border-blue-600 text-blue-955 font-semibold"
                                        : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700"
                                    }`}
                                  >
                                    <span className="w-5 h-5 rounded-full flex-shrink-0 bg-white border border-slate-300 flex items-center justify-center font-bold font-mono text-[9px] text-slate-650">
                                      {String.fromCharCode(65 + oIdx)}
                                    </span>
                                    <span>{option}</span>
                                  </button>
                                );
                              })}
                            </div>

                            {/* Response Explanation */}
                            {isSubmitted && (
                              <div className="bg-blue-55 border border-blue-100/60 p-4 rounded text-xs text-slate-700 space-y-2 leading-relaxed">
                                <div className="flex items-center gap-1.5 text-blue-950 font-bold">
                                  <Lightbulb className="w-4 h-4 text-blue-700 animate-pulse" />
                                  <span>Gabarito e Jurisprudência Aplicada:</span>
                                </div>
                                <p className="font-sans text-slate-600">{cSession.explanation}</p>

                                <button
                                  id="reset-case-study"
                                  onClick={() => {
                                    const answersForCh = { ...progress.quizAnswers[activeChapterId] };
                                    delete answersForCh[`case_${cSession.id}`];
                                    saveProgressState({
                                      ...progress,
                                      quizAnswers: { ...progress.quizAnswers, [activeChapterId]: answersForCh },
                                    });
                                  }}
                                  className="mt-3 px-3 py-1.5 rounded-md bg-slate-100 hover:bg-slate-200 text-[10px] font-bold text-slate-700 transition cursor-pointer"
                                >
                                  Tentar Outra Escolha
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}

                    {/* INTERACTIVE FLASHCARDS TAB */}
                    {activeChapterTab === "flashcards" && (
                      <div className="space-y-6 animate-in fade-in duration-300">
                        <div className={`p-4 rounded-xl border ${getCardClasses()} space-y-2`}>
                          <h3 className="text-base font-bold text-slate-900 dark:text-white">
                            Flashcards de Memorização Ativa
                          </h3>
                          <p className="text-xs text-slate-500">
                            Clique na carta para virá-la e classifique seu nível de retenção acadêmica.
                          </p>
                        </div>

                        {/* Rendering list of cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {activeChapterObj.flashcards.map((fc) => {
                            const proficiency = progress.flashcardProficiency[fc.id] || "unviewed";
                            return (
                              <FlashcardView
                                key={fc.id}
                                card={fc}
                                state={proficiency}
                                onRate={(rate) => handleToggleFlashcardProficiency(fc.id, rate)}
                              />
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* SIMULADO TAB DIRECT CALL */}
          {activeTab === "simulado" && (
            <div className="max-w-4xl mx-auto">
              <MockExam
                chapters={chapters}
                onCompleteExam={(examScore, studentName) => {
                  console.log("Mock exam finished score:", examScore, studentName);
                  if (studentName) {
                    localStorage.setItem("dh_student_name", studentName);
                  }
                  localStorage.setItem("dh_exam_score", examScore.toString());
                  if (examScore >= 7) {
                    localStorage.setItem("dh_certificate_issued", "true");
                  } else {
                    localStorage.removeItem("dh_certificate_issued");
                  }
                  
                  // Trigger Firestore sync asynchronously
                  syncProgressToFirestore(progress, totalSectionsCount).catch((err) => {
                    console.error("Failed to sync completed exam statistics:", err);
                  });
                }}
              />
            </div>
          )}

          {/* GLOSSARY TAB DIRECT CALL */}
          {activeTab === "glossary" && (
            <div className="max-w-4xl mx-auto">
              <Glossary />
            </div>
          )}

          {/* ANNOTATIONS / NOTES TAB DIRECT CALL */}
          {activeTab === "annotations" && (
            <div className="space-y-6 max-w-4xl mx-auto">
              {/* Header Box */}
              <div className={`p-5 rounded-xl border ${getCardClasses()} space-y-2`}>
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-1.5 font-sans">
                  <BookmarkCheck className="w-5 h-5 text-blue-600" /> Meus Dados e Salvamentos Interativos
                </h3>
                <p className="text-xs text-slate-500">
                  Resumo consolidado de todas as seções e anotações pessoais gravados localmente em seu navegador.
                </p>
              </div>

              {/* Favorites list */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Seções Favoritadas ({progress.bookmarks.length})
                </h4>
                {progress.bookmarks.length === 0 ? (
                  <div className="p-6 text-center text-slate-400 border border-slate-200/40 rounded text-xs leading-relaxed">
                    Você ainda não favoritou nenhuma seção teórica. Durante as leituras do capítulo, clique no ícone de marcador para guardá-la aqui.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {progress.bookmarks.map((bookmarkId) => {
                      // Attempt lookup
                      let matchedCh: Chapter | undefined;
                      let matchedSec: ChapterSection | undefined;

                      for (const ch of chapters) {
                        const sec = ch.sections.find((s) => s.id === bookmarkId);
                        if (sec) {
                          matchedCh = ch;
                          matchedSec = sec;
                          break;
                        }
                      }

                      if (!matchedCh || !matchedSec) return null;

                      return (
                        <div
                          key={bookmarkId}
                          className="bg-white dark:bg-slate-900 p-4 rounded border border-slate-200/60 dark:border-slate-800 flex items-center justify-between gap-3 text-xs"
                        >
                          <div className="space-y-1">
                            <span className="text-[9px] uppercase tracking-wider font-mono text-blue-600 font-bold block">
                              Módulo {matchedCh.id} &bull; {matchedCh.title}
                            </span>
                            <span className="font-bold text-slate-900 dark:text-white leading-snug">
                              {matchedSec.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              id={`bookmark-view-direct-${bookmarkId}`}
                              onClick={() => {
                                if (matchedCh) {
                                  setActiveChapterId(matchedCh.id);
                                  setActiveSectionId(bookmarkId);
                                  setActiveChapterTab("theory");
                                  setActiveTab("chapter");
                                }
                              }}
                              className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-white text-[10px] font-bold rounded"
                            >
                              Ir para Leitura
                            </button>
                            <button
                              id={`bookmark-delete-bookmark-${bookmarkId}`}
                              onClick={() => toggleBookmark(bookmarkId)}
                              className="text-slate-300 hover:text-red-650 transition cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Notes list */}
              <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Minhas Notas Teóricas ({Object.keys(progress.notes).length})
                </h4>
                {Object.keys(progress.notes).length === 0 ? (
                  <div className="p-6 text-center text-slate-400 border border-slate-200/40 rounded text-xs leading-relaxed">
                    Você ainda não escreveu nenhuma anotação pessoal. Clique no ícone de anotação de qualquer parágrafo de leitura para adicionar comentários.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {Object.entries(progress.notes).map(([secId, noteText]) => {
                      let matchedCh: Chapter | undefined;
                      let matchedSec: ChapterSection | undefined;

                      for (const ch of chapters) {
                        const sec = ch.sections.find((s) => s.id === secId);
                        if (sec) {
                          matchedCh = ch;
                          matchedSec = sec;
                          break;
                        }
                      }

                      if (!matchedCh || !matchedSec) return null;

                      return (
                        <div
                          key={secId}
                          className="bg-white dark:bg-slate-900 p-4 rounded border border-slate-200/60 dark:border-slate-800 text-xs space-y-2"
                        >
                          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                            <div>
                              <span className="text-[9px] uppercase tracking-wider font-mono text-blue-600 font-bold block">
                                Capítulo {matchedCh.id} &bull; {matchedCh.title}
                              </span>
                              <span className="font-bold text-slate-900 dark:text-slate-200 font-sans">
                                {matchedSec.title}
                              </span>
                            </div>
                            <button
                              id={`annotation-delete-note-${secId}`}
                              onClick={() => handleSaveNote(secId, "")}
                              className="text-slate-300 hover:text-red-600 transition cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="italic text-slate-600 dark:text-slate-400 leading-relaxed font-sans font-medium">
                            {noteText}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* EDIT CHAPTERS VIEW */}
          {activeTab === "editor" && (
            <div className="max-w-5xl mx-auto">
              <ChapterEditor
                chapters={chapters}
                onSaveChapters={handleSaveChaptersFromEditor}
                onResetToDefaults={handleResetToOriginalChapters}
              />
            </div>
          )}

          {/* TEACHER/ADMIN PANEL VIEW */}
          {activeTab === "professor" && (
            <div className="max-w-6xl mx-auto">
              <TeacherArea />
            </div>
          )}
        </main>
      </div>

      {/* Floating Notes Modal Drawer */}
      {editingNoteForSection !== null && (
        <NoteModal
          sectionId={editingNoteForSection}
          initialText={progress.notes[editingNoteForSection] || ""}
          onSave={(text) => handleSaveNote(editingNoteForSection, text)}
          onClose={() => setEditingNoteForSection(null)}
        />
      )}
    </div>
  );
}

// Visual individual Flashcard Component (3D flip logic in standard state)
interface FlashcardViewProps {
  card: Flashcard;
  state: "learnt" | "learning" | "unviewed";
  onRate: (rate: "learnt" | "learning") => void;
}

const FlashcardView: React.FC<FlashcardViewProps> = ({ card, state, onRate }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="relative h-64 w-full select-none perspektiv group">
      {/* Container card toggler */}
      <div
        onClick={() => setIsFlipped(!isFlipped)}
        className={`w-full h-full cursor-pointer rounded border relative shadow-xs transition-all duration-300 ease-in-out transform flex flex-col justify-between p-5 text-center ${
          state === "learnt"
            ? "border-emerald-200 bg-emerald-50/50"
            : state === "learning"
            ? "border-blue-205 bg-blue-50/40"
            : "border-slate-200 bg-white"
        }`}
      >
        {/* Top Tag */}
        <div className="flex items-center justify-between text-[9px] uppercase font-bold tracking-wider text-slate-400">
          <span>{card.category}</span>
          <span className="bg-slate-100 text-slate-500 font-semibold px-2 py-0.5 rounded-sm">
            {isFlipped ? "Verso" : "Frente"}
          </span>
        </div>

        {/* Dynamic Card Content toggle */}
        <div className="flex-1 flex items-center justify-center py-4">
          <p className="text-xs sm:text-sm font-semibold font-sans text-slate-900 leading-relaxed max-w-xs">
            {isFlipped ? card.back : card.front}
          </p>
        </div>

        {/* Toggling rating and action buttons */}
        <div
          className="flex items-center justify-center gap-1 border-t border-slate-200/70 pt-3"
          onClick={(e) => e.stopPropagation() /* Prevent flipping when grading the master level */}
        >
          <button
            id={`fc-rate-learning-${card.id}`}
            onClick={() => onRate("learning")}
            className={`px-3 py-1 text-[9px] uppercase font-bold rounded cursor-pointer transition ${
              state === "learning" ? "bg-blue-100 text-blue-900" : "bg-slate-55 text-slate-500 hover:bg-slate-100"
            }`}
          >
            Revisar 🔄
          </button>
          <button
            id={`fc-rate-learnt-${card.id}`}
            onClick={() => onRate("learnt")}
            className={`px-3 py-1 text-[9px] uppercase font-bold rounded cursor-pointer transition ${
              state === "learnt" ? "bg-emerald-100 text-emerald-900" : "bg-slate-55 text-slate-500 hover:bg-slate-100"
            }`}
          >
            Dominei ✅
          </button>
        </div>
      </div>
    </div>
  );
};
