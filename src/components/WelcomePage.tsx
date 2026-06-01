import React, { useState } from "react";
import { motion } from "motion/react";
import { BookOpen, Award, ArrowRight, User2, ShieldAlert, Sparkles, Database } from "lucide-react";
import { setStudentNameInStorage } from "../lib/sync";

interface WelcomePageProps {
  onEnter: (studentName: string) => void;
  initialName?: string;
  isDismissable?: boolean;
  onClose?: () => void;
}

export const WelcomePage: React.FC<WelcomePageProps> = ({ 
  onEnter, 
  initialName = "", 
  isDismissable = false, 
  onClose 
}) => {
  const [name, setName] = useState(() => initialName || localStorage.getItem("dh_student_name") || "");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (trimmed.length < 3) {
      setError("Por favor, insira seu nome completo com no mínimo 3 caracteres para o registro.");
      return;
    }
    setError("");
    setStudentNameInStorage(trimmed);
    localStorage.setItem("dh_student_name", trimmed);
    onEnter(trimmed);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center items-center p-4 sm:p-6 select-none font-sans relative overflow-hidden transition-colors duration-300">
      
      {/* Background Decorative Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-100 dark:bg-blue-950/25 rounded-full blur-3xl opacity-70 pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-100 dark:bg-amber-950/20 rounded-full blur-3xl opacity-60 pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-xl p-6 sm:p-10 space-y-8 relative z-10"
      >
        {isDismissable && onClose && (
          <button 
            type="button" 
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors text-xs font-bold px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-md cursor-pointer"
          >
            Fechar ✕
          </button>
        )}

        {/* GI Faculdade Brand Header */}
        <div className="text-center space-y-4">
          <div className="relative inline-block">
            {/* The "gi" shield vector representing exactly the GI Faculdade logo */}
            <svg viewBox="0 0 200 130" className="w-40 h-auto mx-auto select-none" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Tilted black shield */}
              <g transform="rotate(-3, 100, 50)">
                <path
                  d="M55 12 C105 8, 132 8, 149 14 C153 58, 155 88, 158 114 C112 110, 77 101, 50 96 C48 72, 51 38, 55 12 Z"
                  fill="#0D0D0D"
                />
                {/* Lowercase "gi" letters */}
                <text
                  x="103"
                  y="85"
                  textAnchor="middle"
                  fontFamily="Inter, system-ui, -apple-system, sans-serif"
                  fontWeight="900"
                  fontSize="64"
                  fill="#F5B203"
                  letterSpacing="-4"
                >
                  gi
                </text>
              </g>
            </svg>
          </div>

          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-none font-sans">
              GI Faculdade
            </h1>
            <p className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400 tracking-wider uppercase">
              Graduação e Pós-Graduação
            </p>
          </div>
        </div>

        {/* Welcome Text Divider */}
        <div className="border-t border-slate-100 dark:border-slate-800 pt-6 text-center space-y-2">
          <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-wider">
            Apostila Interativa Acadêmica
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-sans tracking-tight">
            Curso de Direitos Humanos & Cidadania
          </h2>
          <p className="text-xs sm:text-sm text-slate-550 dark:text-slate-400 max-w-lg mx-auto leading-relaxed">
            Bem-vindo ao material oficial de estudos da GI Faculdade. Esta plataforma interativa acompanha sua evolução teórica, avalia seu progresso nos simulados e emite seu certificado acadêmico integrado à nuvem.
          </p>
        </div>

        {/* Dynamic Interactive Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
          <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-850 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/40 flex items-center justify-center text-blue-600 dark:text-blue-400">
              <BookOpen className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-slate-900 dark:text-white">Estudo Guiado</h3>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Consumação de conteúdo dividida em 8 capítulos doutrinários.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-850 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-900/40 flex items-center justify-center text-amber-600 dark:text-amber-400">
              <Database className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-slate-900 dark:text-white">Banco de Dados</h3>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Progresso e notas registradas em tempo real no servidor acadêmico.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-850 space-y-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
              <Award className="w-4 h-4" />
            </div>
            <h3 className="text-xs font-bold text-slate-900 dark:text-white">Certificação</h3>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Emissão automática ao cravar 70% no simulado, salva para o Drive.
            </p>
          </div>
        </div>

        {/* Name Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
              Escreva seu nome completo para emissão do certificado:
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
                <User2 className="w-4 h-4" />
              </span>
              <input
                type="text"
                placeholder="Ex: Carlos Augusto dos Santos"
                required
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm font-semibold text-slate-900 dark:text-white focus:outline-hidden focus:border-blue-600 dark:focus:border-blue-500 transition-colors"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError("");
                }}
              />
            </div>
          </div>

          {error && (
            <div className="bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900 shadow-2xs p-3 rounded-lg flex items-start gap-2 text-rose-800 dark:text-rose-400 text-xs font-medium">
              <ShieldAlert className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 px-5 text-sm font-bold bg-blue-600 hover:bg-blue-500 dark:bg-blue-600 dark:hover:bg-blue-500 text-white rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:shadow-md"
          >
            {initialName ? "Atualizar Nome e Estudar" : "Entrar na Apostila Interativa"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Small footer notice */}
        <p className="text-[10px] text-center text-slate-400 dark:text-slate-500 leading-relaxed">
          Ao prosseguir, seu progresso de leitura e desempenho no simulado serão vinculados ao seu registro e enviados ao banco de dados do professor em tempo real.
        </p>

      </motion.div>
    </div>
  );
};
