import React, { useState, useEffect } from "react";
import { 
  Sliders, 
  Database, 
  UploadCloud, 
  Award, 
  Search, 
  LogOut, 
  ExternalLink, 
  Lock,
  ArrowUpRight,
  TrendingUp,
  FileCheck2,
  RefreshCw
} from "lucide-react";
import { 
  initAuth, 
  googleSignIn, 
  logoutUser, 
  getAllStudentRecordsFromDb, 
  StudentDbRecord 
} from "../lib/firebase";
import { syncRecordsToGoogleSheets } from "../lib/sheets";
import { User } from "firebase/auth";

export const TeacherArea: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [records, setRecords] = useState<StudentDbRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [syncLoading, setSyncLoading] = useState(false);
  const [syncUrl, setSyncUrl] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Initialize Auth state
  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, token) => {
        setUser(currentUser);
        setAccessToken(token);
        setIsAdmin(true);
        setLoading(false);
        // Automatically fetch records
        fetchRecords();
      },
      () => {
        setUser(null);
        setAccessToken(null);
        setIsAdmin(false);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const fetchRecords = async () => {
    try {
      const data = await getAllStudentRecordsFromDb();
      setRecords(data.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()));
    } catch (err) {
      console.error("Error fetching statistics:", err);
    }
  };

  const handleSignIn = async () => {
    try {
      setLoading(true);
      const res = await googleSignIn();
      if (res) {
        setUser(res.user);
        setAccessToken(res.accessToken);
        setIsAdmin(true);
        // Load records
        const data = await getAllStudentRecordsFromDb();
        setRecords(data.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()));
      }
    } catch (error) {
      console.error("Google login failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    if (window.confirm("Deseja sair da Área do Professor?")) {
      await logoutUser();
      setIsAdmin(false);
      setUser(null);
      setAccessToken(null);
    }
  };

  const handleSyncToDrive = async () => {
    if (!accessToken) return;
    
    setSyncLoading(true);
    setSyncError(null);
    setSuccessMsg(null);
    try {
      // Fetch latest from database to make sure it is completely updated
      const latestData = await getAllStudentRecordsFromDb();
      setRecords(latestData.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()));
      
      const sheetUrl = await syncRecordsToGoogleSheets(accessToken, latestData);
      setSyncUrl(sheetUrl);
      setSuccessMsg("Banco de dados sincronizado e salvo no seu Drive com sucesso!");
    } catch (err: any) {
      setSyncError(err.message || "Erro na sincronização de arquivos do Planilhas Google.");
    } finally {
      setSyncLoading(false);
    }
  };

  const filteredRecords = records.filter(rec => 
    rec.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rec.validationCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Statistics calculation helpers
  const totalStudents = records.length;
  const certificatesIssuedCount = records.filter(r => r.certificateIssued).length;
  const avgProgress = totalStudents > 0 
    ? Math.round(records.reduce((acc, curr) => acc + curr.overallProgress, 0) / totalStudents)
    : 0;

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 space-y-4">
        <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" />
        <p className="text-sm text-slate-550 font-medium">Verificando credenciais do professor...</p>
      </div>
    );
  }

  // If NOT authenticated as Professor
  if (!isAdmin || !user) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-xl border border-slate-200/80 shadow-xs p-6 space-y-6 text-center">
        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-slate-900 font-sans">Acesso Exclusivo do Professor</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Painel do Administrador para acompanhamento do progresso das turmas e emissão consolidada de certificados no Google Drive do email da publicação (<span className="font-semibold text-slate-800">redmi7proelis@gmail.com</span>).
          </p>
        </div>

        <div className="gsi-container border-t border-slate-100 pt-4">
          <p className="text-[11px] text-slate-400 mb-4 uppercase tracking-wider font-mono">Autenticação Requerida</p>
          <button 
            id="admin-google-signin-btn"
            onClick={handleSignIn}
            className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-slate-350 rounded-lg bg-white text-[13px] text-slate-700 font-bold hover:bg-slate-50 hover:border-slate-400 active:bg-slate-100 transition-all cursor-pointer shadow-xs"
          >
            <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-4 h-4 block">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
            </svg>
            <span>Entrar com Conta Google</span>
          </button>
        </div>
      </div>
    );
  }

  // If authenticated as Professor
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header and User profile */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 text-white rounded-xl p-5 border border-slate-850 shadow-sm">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-blue-400" />
            <h2 className="text-lg font-bold font-sans tracking-tight">Painel de Acompanhamento do Professor</h2>
          </div>
          <p className="text-xs text-slate-300">
            Conectado como <span className="font-semibold text-white">{user.displayName}</span> ({user.email})
          </p>
        </div>
        
        <button
          onClick={handleSignOut}
          className="px-3.5 py-1.5 text-xs rounded border border-slate-700 hover:border-slate-500 hover:bg-slate-800 text-slate-300 flex items-center justify-center gap-1.5 cursor-pointer transition-all self-start md:self-center"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sair do Painel
        </button>
      </div>

      {/* STATS JUMBOTRON BENTO GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200/80 p-5 rounded-xl shadow-xs flex items-center gap-4">
          <div className="p-3 bg-blue-50 text-blue-700 rounded-lg">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-extrabold text-slate-950 block">{totalStudents}</span>
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Alunos Cadastrados</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 p-5 rounded-xl shadow-xs flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-700 rounded-lg">
            <FileCheck2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-extrabold text-emerald-950 block">{certificatesIssuedCount}</span>
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Certificados Emitidos</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 p-5 rounded-xl shadow-xs flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-700 rounded-lg">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-extrabold text-amber-950 block">{avgProgress}%</span>
            <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Progresso Médio de Leitura</p>
          </div>
        </div>
      </div>

      {/* SYNC ACTIONS BUTTON */}
      <div className="bg-blue-50 border border-blue-200/60 p-5 rounded-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-blue-950 flex items-center gap-1.5 font-sans">
              <UploadCloud className="w-4 h-4 text-blue-600" />
              Sincronização com o Google Drive
            </h3>
            <p className="text-xs text-blue-800 leading-relaxed">
              Salve permanentemente e acompanhe as estatísticas completas, notas do simulado e os códigos dos certificados emitidos em tempo real na sua planilha Google Sheets.
            </p>
          </div>
          
          <button
            onClick={handleSyncToDrive}
            disabled={syncLoading || totalStudents === 0}
            className={`px-5 py-3 rounded-lg text-xs font-bold font-sans flex items-center justify-center gap-2 cursor-pointer transition-all self-start md:self-center shadow-xs ${
              syncLoading ? "bg-blue-400 text-white cursor-pointer" :
              totalStudents === 0 ? "bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300" :
              "bg-blue-600 hover:bg-blue-500 text-white"
            }`}
          >
            <RefreshCw className={`w-4 h-4 ${syncLoading ? "animate-spin" : ""}`} />
            {syncLoading ? "Sincronizando..." : "Gravar Notas / Atualizar Planilha"}
          </button>
        </div>

        {/* Sync Success Feedback Card */}
        {successMsg && syncUrl && (
          <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in slide-in-from-top-1 duration-200">
            <div className="space-y-1">
              <p className="text-xs font-bold text-emerald-950">{successMsg}</p>
              <p className="text-[10px] text-emerald-800">Criação da planilha 'Apostila DH - Controle de Alunos e Certificados' no seu Drive com {records.length} alunos.</p>
            </div>
            
            <a
              href={syncUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-2 text-xs font-bold rounded bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center gap-1.5 transition-all self-start sm:self-auto cursor-pointer"
            >
              Abrir Planilha
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        )}

        {/* Sync Error Feedback Card */}
        {syncError && (
          <div className="bg-rose-50 border border-rose-200 p-4 rounded-lg text-rose-955 text-xs font-semibold animate-in fade-in duration-200">
            ⚠️ {syncError}
          </div>
        )}
      </div>

      {/* STUDENTS TRACKING LOGS TABLE */}
      <div className="bg-white border border-slate-200/80 rounded-xl overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Rendimento e Progresso dos Alunos</h3>
          
          <div className="relative max-w-xs w-full">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 pointer-events-none">
              <Search className="w-3.5 h-3.5" />
            </span>
            <input
              type="text"
              placeholder="Buscar aluno ou certificado..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded border border-slate-200 focus:outline-hidden focus:border-blue-600 bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Real Table */}
        <div className="overflow-x-auto">
          {filteredRecords.length === 0 ? (
            <div className="py-12 text-center text-xs text-slate-400 font-medium">
              Nenhum registro de aluno encontrado.
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 font-mono text-[10px] text-slate-400 font-bold uppercase border-b border-slate-100">
                  <th className="py-3 px-4 font-bold">Nome do Aluno</th>
                  <th className="py-3 px-4 font-bold text-center">Progresso Teórico</th>
                  <th className="py-3 px-4 font-bold text-center">Capítulos Completos</th>
                  <th className="py-3 px-4 font-bold text-center">Média do Quiz</th>
                  <th className="py-3 px-4 font-bold text-center">Nota do Simulado</th>
                  <th className="py-3 px-4 font-bold text-center">Certificado</th>
                  <th className="py-3 px-4 font-bold text-center">Validadores</th>
                  <th className="py-3 px-4 font-bold text-right">Última Conexão</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {filteredRecords.map((rec) => (
                  <tr key={rec.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3 px-4 font-bold text-slate-900 font-sans">{rec.name}</td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <span className="font-mono">{rec.overallProgress}%</span>
                        <div className="w-12 bg-slate-100 h-1 rounded overflow-hidden">
                          <div className="bg-blue-600 h-full" style={{ width: `${rec.overallProgress}%` }}></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center font-mono">{rec.completedChaptersCount} / 8</td>
                    <td className="py-3 px-4 text-center font-bold text-slate-800 font-mono">{rec.averageQuizScore}%</td>
                    <td className="py-3 px-4 text-center">
                      {rec.examScore !== null ? (
                        <span className={`font-extrabold font-mono ${rec.passedExam ? "text-emerald-700" : "text-blue-750"}`}>
                          {rec.examScore} / 10
                        </span>
                      ) : (
                        <span className="text-[10px] font-semibold text-slate-400 italic">Pendente</span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {rec.certificateIssued ? (
                        <span className="px-2 py-0.5 rounded-xs bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-100 flex items-center justify-center gap-1 w-max mx-auto">
                          <Award className="w-3 h-3" />
                          Entregue
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-xs bg-slate-50 text-slate-400 text-[10px] font-semibold border border-slate-200">
                          Pendente
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center font-mono text-[10px] bg-slate-50/25 select-all text-slate-500 font-semibold">{rec.validationCode}</td>
                    <td className="py-3 px-4 text-right text-[10px] text-slate-400 font-mono">{new Date(rec.updatedAt).toLocaleDateString('pt-BR')} {new Date(rec.updatedAt).toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'})}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
