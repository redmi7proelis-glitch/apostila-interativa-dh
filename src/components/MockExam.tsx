import React, { useState } from "react";
import { Chapter, QuizQuestion } from "../types";
import { Award, CheckCircle, XCircle, ArrowRight, RotateCcw, ShieldCheck, Printer } from "lucide-react";

interface MockExamProps {
  chapters: Chapter[];
  onCompleteExam: (score: number, userName: string) => void;
}

export const MockExam: React.FC<MockExamProps> = ({ chapters, onCompleteExam }) => {
  const [userName, setUserName] = useState(() => localStorage.getItem("dh_student_name") || "");
  const [examStarted, setExamStarted] = useState(false);
  const [currentQuestions, setCurrentQuestions] = useState<(QuizQuestion & { chapterTitle: string })[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [examCompleted, setExamCompleted] = useState(false);
  const [score, setScore] = useState(0);
  const [showCertificate, setShowCertificate] = useState(false);

  // Compile and generate random 10 questions from different chapters
  const generateExam = () => {
    const list: (QuizQuestion & { chapterTitle: string })[] = [];
    chapters.forEach((ch) => {
      ch.quiz.forEach((q) => {
        list.push({ ...q, chapterTitle: ch.title });
      });
    });

    // Shuffle and pick 10
    const shuffled = [...list].sort(() => 0.5 - Math.random());
    setCurrentQuestions(shuffled.slice(0, 10));
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setExamCompleted(false);
    setShowCertificate(false);
    setExamStarted(true);
  };

  const handleSelectOption = (optionIdx: number) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestionIndex]: optionIdx,
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Calculate score
      let correctCount = 0;
      currentQuestions.forEach((q, idx) => {
        if (selectedAnswers[idx] === q.correctAnswer) {
          correctCount++;
        }
      });
      setScore(correctCount);
      setExamCompleted(true);
      
      // Persist name and score upon completion
      const trimmedName = userName.trim() || "Aluno Anônimo";
      localStorage.setItem("dh_student_name", trimmedName);
      localStorage.setItem("dh_exam_score", correctCount.toString());
      if (correctCount >= 7) {
        localStorage.setItem("dh_certificate_issued", "true");
      } else {
        localStorage.removeItem("dh_certificate_issued");
      }
      
      onCompleteExam(correctCount, trimmedName);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const scorePercentage = (score / currentQuestions.length) * 100;
  const isPassed = scorePercentage >= 70; // 70% passing grade

  return (
    <div className="bg-slate-50 rounded p-6 border border-slate-200/60 shadow-xs">
      {!examStarted && !examCompleted ? (
        <div className="text-center max-w-lg mx-auto py-8 space-y-6">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto text-blue-700">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-slate-900 font-sans">
              Simulado Geral de Direitos Humanos
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Teste seus conhecimentos gerais com uma prova de 10 questões aleatórias selecionadas de toda a apostila de Direitos Humanos.
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-100 rounded p-4 text-xs text-blue-900 text-left space-y-1">
            <p className="font-semibold">⚠️ Regras do Simulado:</p>
            <p>1. Serão exibidas 10 questões de escolha simples.</p>
            <p>2. Você receberá o feedback das explicações apenas após finalizar toda a prova.</p>
            <p>3. Alcance 70% ou mais de acerto para emitir o seu **Certificado de Estudos**.</p>
          </div>

          <div className="space-y-3 pt-2">
            <label className="block text-left text-xs font-semibold text-slate-700">
              Digite seu nome completo (para fins de certificado):
            </label>
            <input
              id="student-name-input"
              type="text"
              placeholder="Ex: Maria Da Silva de Souza"
              className="w-full px-4 py-2.5 rounded border border-slate-200 bg-white text-sm focus:outline-hidden focus:border-blue-600 text-slate-800 font-medium"
              value={userName}
              onChange={(e) => {
                const val = e.target.value;
                setUserName(val);
                localStorage.setItem("dh_student_name", val.trim());
              }}
            />
          </div>

          <button
            id="start-exam-button"
            disabled={!userName.trim()}
            onClick={generateExam}
            className={`w-full py-3 rounded text-sm font-bold transition-colors duration-200 cursor-pointer ${
              userName.trim()
                ? "bg-blue-600 hover:bg-blue-500 text-white"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
            }`}
          >
            Começar Prova
          </button>
        </div>
      ) : examStarted && !examCompleted ? (
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-205 pb-3">
            <div>
              <span className="text-[10px] uppercase tracking-wider font-mono bg-slate-200 px-2.5 py-1 text-slate-700 rounded-sm">
                Questão {currentQuestionIndex + 1} de {currentQuestions.length}
              </span>
              <p className="text-[11px] text-slate-500 mt-1 font-medium">
                Origem: <span className="font-bold text-slate-700">{currentQuestions[currentQuestionIndex].chapterTitle}</span>
              </p>
            </div>
            <div className="w-1/3 bg-slate-200 h-2 rounded overflow-hidden">
              <div
                className="bg-blue-600 h-full transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / currentQuestions.length) * 105}%` }}
              ></div>
            </div>
          </div>

          {/* Question Text */}
          <div className="space-y-4">
            <h3 className="text-base font-semibold text-slate-900 leading-relaxed">
              {currentQuestions[currentQuestionIndex].question}
            </h3>

            {/* Options List */}
            <div className="space-y-2 pt-2">
              {currentQuestions[currentQuestionIndex].options.map((option, oIdx) => {
                const isSelected = selectedAnswers[currentQuestionIndex] === oIdx;
                return (
                  <button
                    key={oIdx}
                    id={`exam-option-${oIdx}`}
                    onClick={() => handleSelectOption(oIdx)}
                    className={`w-full text-left p-3.5 rounded border text-xs leading-relaxed transition-all duration-150 cursor-pointer flex items-start gap-3 ${
                      isSelected
                        ? "bg-blue-50 border-blue-600 text-blue-955 font-medium"
                        : "bg-white border-slate-200 hover:bg-slate-50 text-slate-750"
                    }`}
                  >
                    <span className="w-5 h-5 rounded-full flex-shrink-0 bg-slate-100 flex items-center justify-center font-mono text-[10px] text-slate-650 border border-slate-200 font-bold">
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigation Control */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-200">
            <button
              id="prev-exam-button"
              disabled={currentQuestionIndex === 0}
              onClick={handlePrev}
              className={`px-4 py-2 text-xs font-semibold rounded border cursor-pointer border-slate-200 ${
                currentQuestionIndex === 0
                  ? "text-slate-300 opacity-50 cursor-not-allowed"
                  : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              Anterior
            </button>

            <button
              id="next-exam-button"
              disabled={selectedAnswers[currentQuestionIndex] === undefined}
              onClick={handleNext}
              className={`px-5 py-2 text-xs font-bold rounded text-white transition-all cursor-pointer flex items-center gap-1.5 ${
                selectedAnswers[currentQuestionIndex] === undefined
                  ? "bg-slate-250 text-slate-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-500 animate-pulse"
              }`}
            >
              <span>{currentQuestionIndex === currentQuestions.length - 1 ? "Finalizar" : "Avançar"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      ) : (
        /* Exam Completed View */
        <div className="space-y-8">
          {/* Main Results Card */}
          <div className="text-center py-6 border-b border-slate-200/80 space-y-4 max-w-xl mx-auto">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto ${
              isPassed ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-650"
            }`}>
              {isPassed ? <Award className="w-7 h-7" /> : <RotateCcw className="w-6 h-6" />}
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-950">
                {isPassed ? "Parabéns, Prova Concluída!" : "Estude um pouco mais!"}
              </h2>
              <div className="flex flex-col items-center gap-1.5 max-w-xs mx-auto">
                <label htmlFor="student-name-completed-input" className="text-xs text-slate-500 font-medium">
                  Nome do Aluno no Certificado:
                </label>
                <input
                  id="student-name-completed-input"
                  type="text"
                  placeholder="Seu nome completo"
                  className="w-full px-3 py-2 text-center text-xs border border-slate-200 rounded bg-white text-slate-850 font-bold focus:border-blue-600 focus:outline-hidden"
                  value={userName}
                  onChange={(e) => {
                    const val = e.target.value;
                    setUserName(val);
                    const trimmed = val.trim() || "Aluno Anônimo";
                    localStorage.setItem("dh_student_name", trimmed);
                    onCompleteExam(score, trimmed);
                  }}
                />
              </div>
            </div>

            <div className="flex items-center justify-center gap-6 py-2.5">
              <div className="text-center">
                <span className="text-3xl font-extrabold text-slate-900">{score} / 10</span>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider">Pontuação</p>
              </div>
              <div className="h-8 border-l border-slate-200"></div>
              <div className="text-center">
                <span className={`text-3xl font-extrabold ${isPassed ? "text-emerald-700" : "text-blue-750"}`}>
                  {scorePercentage}%
                </span>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider">Aproveitamento</p>
              </div>
            </div>

            <p className="text-xs text-slate-655 leading-relaxed max-w-md mx-auto font-medium">
              {isPassed
                ? "Excelente rendimento! Você demonstrou uma sólida base teórica e constitucional das dinâmicas e características dos Direitos Humanos."
                : "Não desista! Revise os textos teóricos, faça os flashcards e tome notas adicionais para melhorar sua retenção."}
            </p>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                id="redo-exam-button"
                onClick={generateExam}
                className="px-4 py-2.5 text-xs font-semibold rounded bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Refazer Prova
              </button>

              {isPassed && (
                <button
                  id="view-certificate-button"
                  onClick={() => setShowCertificate(!showCertificate)}
                  className="px-4 py-2.5 text-xs font-bold rounded bg-blue-600 hover:bg-blue-500 text-white transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Award className="w-4 h-4" />
                  {showCertificate ? "Ocultar Certificado" : "Visualizar Certificado"}
                </button>
              )}
            </div>
          </div>

          {/* Certificate Drawer / Section */}
          {isPassed && showCertificate && (
            <div className="border border-dashed border-blue-300 p-3 rounded max-w-2xl mx-auto bg-blue-50/25 print:border-none print:bg-white print:p-0">
              <div
                id="academic-certificate"
                className="bg-white border-8 border-double border-blue-700/70 p-8 text-center space-y-6 relative overflow-hidden shadow-xs"
              >
                {/* Vintage Vignette */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/5 rounded-full blur-2xl pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-600/5 rounded-full blur-2xl pointer-events-none"></div>

                <div className="space-y-1">
                  <span className="font-serif text-[11px] uppercase tracking-widest text-blue-800 font-bold block">
                    República Federativa do Brasil
                  </span>
                  <p className="font-sans text-[9px] text-slate-400 select-none uppercase tracking-widest">
                    AI Build Platform &bull; Human Rights Academics
                  </p>
                </div>

                <div className="w-11 h-11 border-2 border-blue-600 rounded-full flex items-center justify-center mx-auto text-blue-700 animate-pulse bg-blue-50/10">
                  <Award className="w-6 h-6" />
                </div>

                <div className="space-y-2">
                  <h1 className="font-serif text-3xl font-bold text-slate-900 tracking-tight italic">
                    Certificado de Aproveitamento
                  </h1>
                  <p className="text-slate-500 font-serif text-xs italic">
                    Certificamos, para os devidos fins de estudos e capacitação civil acadêmica, que
                  </p>
                </div>

                <div>
                  <span className="text-xl font-bold font-sans text-slate-950 border-b border-slate-200 pb-1.5 px-6 uppercase tracking-wide">
                    {userName || "Estudante Honorário"}
                  </span>
                </div>

                <div className="text-xs text-slate-650 font-sans leading-relaxed max-w-lg mx-auto space-y-2">
                  <p>
                    concluiu com êxito os testes unificados do curso de **Direitos Humanos**, acumulando aproveitamento pedagógico superior a
                    <span className="font-bold text-blue-800"> {scorePercentage}% de acertos</span> e cumprindo a carga teórica e de casos práticos dos 8 capítulos da disciplina.
                  </p>
                </div>

                <div className="flex items-end justify-between pt-5 max-w-md mx-auto text-slate-500">
                  <div className="text-center font-sans text-[10px]">
                    <span className="block border-t border-slate-300 pt-1.5 px-3 min-w-[120px]">
                      Plataforma de Estudos
                    </span>
                  </div>

                  <div className="text-center font-mono text-[9px] select-none text-blue-800/80">
                    <span className="font-bold border-2 border-blue-750 rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-1 text-blue-850">
                      OK
                    </span>
                    <span>Selo de Validação</span>
                  </div>

                  <div className="text-center font-sans text-[10px]">
                    <span className="font-mono">{new Date().toLocaleDateString("pt-BR")}</span>
                    <span className="block border-t border-slate-300 pt-1.5 px-3 min-w-[120px]">
                      Data de Emissão
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    id="print-certificate-button"
                    onClick={() => window.print()}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-250 rounded text-[10px] text-slate-605 inline-flex items-center gap-1 cursor-pointer select-none border border-slate-205"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Imprimir / Salvar PDF
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Detailed Question Review Panel */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-905 border-b border-slate-205 pb-2">
              Gabarito Comentado e Análise das Questões:
            </h3>

            <div className="space-y-3">
              {currentQuestions.map((q, idx) => {
                const userAns = selectedAnswers[idx];
                const isCorrect = userAns === q.correctAnswer;
                return (
                  <div
                    key={q.id}
                    className={`p-4 rounded border text-xs space-y-2 ${
                      isCorrect ? "bg-emerald-50/50 border-emerald-200" : "bg-red-50/50 border-red-200"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-0.5">
                        <span className="font-mono text-[10px] text-slate-500 block uppercase">
                          Questão {idx + 1} &bull; {q.chapterTitle}
                        </span>
                        <p className="font-semibold text-slate-800 text-xs leading-relaxed">
                          {q.question}
                        </p>
                      </div>
                      <div className="flex-shrink-0">
                        {isCorrect ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-sm font-semibold text-[10px]">
                            <CheckCircle className="w-3 h-3" /> Correto
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-red-700 bg-red-100 px-2 py-0.5 rounded-sm font-semibold text-[10px]">
                            <XCircle className="w-3 h-3" /> Incorreto
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="bg-white/80 rounded p-2.5 border border-slate-100 space-y-1">
                      <p className="text-[11px] text-slate-700 font-medium">
                        Sua resposta:{" "}
                        <span className="font-bold">
                          {q.options[userAns] || "Não respondida"}
                        </span>
                      </p>
                      {!isCorrect && (
                        <p className="text-[11px] text-emerald-800 font-medium">
                          Resposta correta: <span className="font-bold">{q.options[q.correctAnswer]}</span>
                        </p>
                      )}
                      <p className="text-[11px] text-slate-500 pt-1 leading-relaxed border-t border-slate-100 mt-1.5 font-sans">
                        <span className="font-bold text-slate-700 font-sans">Raciocínio Pedagógico:</span> {q.explanation}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
