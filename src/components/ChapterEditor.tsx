import React, { useState } from "react";
import { Chapter, ChapterSection } from "../types";
import { Edit3, CheckCircle, RefreshCcw, Plus, Trash2 } from "lucide-react";

interface ChapterEditorProps {
  chapters: Chapter[];
  onSaveChapters: (updatedChapters: Chapter[]) => void;
  onResetToDefaults: () => void;
}

export const ChapterEditor: React.FC<ChapterEditorProps> = ({
  chapters,
  onSaveChapters,
  onResetToDefaults,
}) => {
  const [selectedChapterId, setSelectedChapterId] = useState<number>(chapters[0]?.id || 1);
  const [editChapters, setEditChapters] = useState<Chapter[]>(JSON.parse(JSON.stringify(chapters)));
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Sync edits if chapters list from outside changes (e.g. on reset)
  const activeChapter = editChapters.find((c) => c.id === selectedChapterId);

  const handleUpdateChapterMeta = (field: keyof Chapter, value: any) => {
    const updated = editChapters.map((ch) => {
      if (ch.id === selectedChapterId) {
        return { ...ch, [field]: value };
      }
      return ch;
    });
    setEditChapters(updated);
  };

  const handleUpdateSection = (sectionId: string, field: keyof ChapterSection, value: string) => {
    const updated = editChapters.map((ch) => {
      if (ch.id === selectedChapterId) {
        const sectionsUpdated = ch.sections.map((sec) => {
          if (sec.id === sectionId) {
            return { ...sec, [field]: value };
          }
          return sec;
        });
        return { ...ch, sections: sectionsUpdated };
      }
      return ch;
    });
    setEditChapters(updated);
  };

  const handleAddSection = () => {
    if (!activeChapter) return;
    const newId = `ch${activeChapter.id}_sec${activeChapter.sections.length + 1}_custom`;
    const newSection: ChapterSection = {
      id: newId,
      title: `Nova Seção ${activeChapter.sections.length + 1}`,
      content: "Insira o conteúdo doutrinário ou as discussões desta seção aqui.",
      extraTip: "Insira uma dica ou lembrete de prova opcional aqui.",
    };

    const updated = editChapters.map((ch) => {
      if (ch.id === selectedChapterId) {
        return { ...ch, sections: [...ch.sections, newSection] };
      }
      return ch;
    });
    setEditChapters(updated);
  };

  const handleDeleteSection = (sectionId: string) => {
    const updated = editChapters.map((ch) => {
      if (ch.id === selectedChapterId) {
        return { ...ch, sections: ch.sections.filter((s) => s.id !== sectionId) };
      }
      return ch;
    });
    setEditChapters(updated);
  };

  const handleSave = () => {
    onSaveChapters(editChapters);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 3000);
  };

  const handleReset = () => {
    if (confirm("Tem certeza que deseja restaurar a apostila para o formato padrão original? Isso apagará todas as suas edições locais de textos e estruturas.")) {
      onResetToDefaults();
      // Wait for props update
      setTimeout(() => {
        setEditChapters(JSON.parse(JSON.stringify(chapters)));
      }, 50);
    }
  };

  if (!activeChapter) {
    return <div className="text-slate-400 text-center py-6 text-xs">Nenhum capítulo disponível.</div>;
  }

  return (
    <div className="bg-white rounded shadow-xs border border-slate-200/80 p-5 mt-6 space-y-6">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 bg-slate-100 rounded text-slate-700">
            <Edit3 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900 font-sans tracking-tight">
              Editor de Conteúdo da Apostila
            </h2>
            <p className="text-xs text-slate-500">
              Personalize os capítulos padrão ou adapte-os com suas próprias notas e bibliografia!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="reset-chapters-button"
            onClick={handleReset}
            className="px-3 py-1.5 rounded border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 transition-colors text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCcw className="w-3.5 h-3.5" />
            Restaurar Originais
          </button>

          <button
            id="save-chapters-button"
            onClick={handleSave}
            className="px-4 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white transition-colors text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            Salvar Alterações
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-3 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded text-xs font-semibold flex items-center gap-2 animate-bounce">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>Alterações gravadas no navegador com sucesso! Todo o conteúdo atualizado da apostila já está em vigor.</span>
        </div>
      )}

      {/* Editor Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Navigation / Selection List */}
        <div className="lg:col-span-1 space-y-2">
          <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            Selecione o Capítulo:
          </label>
          <div className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {editChapters.map((ch) => (
              <button
                key={ch.id}
                id={`editor-select-chapter-${ch.id}`}
                onClick={() => setSelectedChapterId(ch.id)}
                className={`w-full text-left p-2.5 rounded text-xs transition-all flex-shrink-0 lg:flex-shrink-auto truncate cursor-pointer ${
                  selectedChapterId === ch.id
                    ? "bg-blue-50 text-blue-900 font-semibold border-l-4 border-blue-600"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                }`}
                style={{ minWidth: "160px" }}
              >
                Capítulo {ch.id}: {ch.title}
              </button>
            ))}
          </div>
        </div>

        {/* Editing Inputs Area */}
        <div className="lg:col-span-3 space-y-6 border-l border-slate-100 lg:pl-6">
          {/* Chapter Level Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div className="sm:col-span-2 space-y-1">
              <label className="block text-[11px] font-semibold text-slate-500">Título do Capítulo:</label>
              <input
                id="chapter-title-edit"
                type="text"
                className="w-full text-xs p-2.5 border border-slate-200 rounded bg-slate-50 focus:bg-white focus:outline-hidden focus:border-blue-600 font-bold text-slate-900"
                value={activeChapter.title}
                onChange={(e) => handleUpdateChapterMeta("title", e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[11px] font-semibold text-slate-500">Dificuldade:</label>
              <select
                id="chapter-difficulty-edit"
                className="w-full text-xs p-2.5 border border-slate-200 rounded bg-slate-50 focus:bg-white focus:outline-hidden focus:border-blue-600 font-semibold text-slate-700"
                value={activeChapter.difficulty}
                onChange={(e) => handleUpdateChapterMeta("difficulty", e.target.value as any)}
              >
                <option value="Fácil">Fácil</option>
                <option value="Médio">Médio</option>
                <option value="Difícil">Difícil</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-[11px] font-semibold text-slate-500">Tempo Estimado:</label>
              <input
                id="chapter-time-edit"
                type="text"
                className="w-full text-xs p-2.5 border border-slate-200 rounded bg-slate-50 focus:bg-white focus:outline-hidden focus:border-blue-600 text-slate-700 font-medium"
                value={activeChapter.estimatedTime}
                onChange={(e) => handleUpdateChapterMeta("estimatedTime", e.target.value)}
              />
            </div>

            <div className="sm:col-span-2 space-y-1">
              <label className="block text-[11px] font-semibold text-slate-500">Subtítulo / Descrição Rápida:</label>
              <input
                id="chapter-subtitle-edit"
                type="text"
                className="w-full text-xs p-2.5 border border-slate-200 rounded bg-slate-50 focus:bg-white focus:outline-hidden focus:border-blue-600 text-slate-700 font-medium"
                value={activeChapter.subtitle}
                onChange={(e) => handleUpdateChapterMeta("subtitle", e.target.value)}
              />
            </div>

            <div className="sm:col-span-2 space-y-1">
              <label className="block text-[11px] font-semibold text-slate-500">Categoria:</label>
              <input
                id="chapter-category-edit"
                type="text"
                className="w-full text-xs p-2.5 border border-slate-200 rounded bg-slate-50 focus:bg-white focus:outline-hidden focus:border-blue-600 text-slate-700 font-semibold"
                value={activeChapter.category}
                onChange={(e) => handleUpdateChapterMeta("category", e.target.value)}
              />
            </div>
          </div>

          {/* Section Editors List */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                Seções do Texto Teórico ({activeChapter.sections.length})
              </h3>
              <button
                id="add-section-button"
                onClick={handleAddSection}
                className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Plus className="w-3.5 h-3.5" /> Adicionar Seção
              </button>
            </div>

            <div className="space-y-4">
              {activeChapter.sections.map((section, sIdx) => (
                <div
                  key={section.id}
                  className="p-4 bg-slate-50 rounded border border-slate-200/80 space-y-3 relative group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] font-bold text-slate-400 bg-slate-200/65 px-2 py-0.5 rounded-sm">
                      Seção {sIdx + 1}
                    </span>
                    <button
                      id={`delete-section-${section.id}`}
                      onClick={() => handleDeleteSection(section.id)}
                      className="text-slate-350 hover:text-red-650 transition-colors cursor-pointer"
                      title="Excluir Seção"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Section Title */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-semibold text-slate-400 uppercase">Título da Seção:</label>
                    <input
                      id={`section-title-edit-${section.id}`}
                      type="text"
                      className="w-full text-xs p-2 border border-slate-200 rounded bg-white focus:outline-hidden focus:border-blue-600 font-semibold text-slate-800"
                      value={section.title}
                      onChange={(e) => handleUpdateSection(section.id, "title", e.target.value)}
                    />
                  </div>

                  {/* Section Content */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-semibold text-slate-400 uppercase">Conteúdo Teórico (Markdown-friendly):</label>
                    <textarea
                      id={`section-content-edit-${section.id}`}
                      rows={6}
                      className="w-full text-xs p-2.5 border border-slate-200 rounded bg-white focus:outline-hidden focus:border-blue-600 text-slate-700 font-sans leading-relaxed"
                      placeholder="Cole ou redija o texto da apostilas aqui..."
                      value={section.content}
                      onChange={(e) => handleUpdateSection(section.id, "content", e.target.value)}
                    />
                  </div>

                  {/* Section Callout Card */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-semibold text-slate-400 uppercase">Dica de Prova / Alerta:</label>
                    <input
                      id={`section-tip-edit-${section.id}`}
                      type="text"
                      className="w-full text-xs p-2 border border-slate-200 rounded bg-white focus:outline-hidden focus:border-blue-600 text-blue-900 border-l-4 border-l-blue-500 font-sans text-[11px]"
                      placeholder="⚠️ Dica rápida de prova..."
                      value={section.extraTip || ""}
                      onChange={(e) => handleUpdateSection(section.id, "extraTip", e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Prompt Message */}
          <div className="text-[10px] p-3 text-slate-500 bg-slate-50 border border-slate-200 rounded text-center leading-relaxed">
            💡 <strong>Nota sobre Quizzes e Estudos de Casos:</strong> Este editor gerencia perfeitamente a estrutura dos textos teóricos e metadados de leitura. Para os testes e questionários técnicos correlatos do capítulo, o aplicativo utiliza o gabarito dinâmico para garantir que o seu Simulado Final e Certificado sejam gerados sem falhas lógicas de pontuação.
          </div>
        </div>
      </div>
    </div>
  );
};
