import React, { useState } from "react";
import { Search, BookOpen, ChevronDown, ChevronUp } from "lucide-react";

interface GlossaryItem {
  term: string;
  definition: string;
  context: string;
}

const GLOSSARY_ITEMS: GlossaryItem[] = [
  {
    term: "Jus Cogens",
    definition: "Normas peremptórias imperativas de Direito Internacional geral, aceitas e reconhecidas pela comunidade internacional como um todo, das quais nenhuma derrogação é permitida e que só podem ser modificadas por norma subsequente de igual status.",
    context: "Tratados de direitos humanos fundamentais contra tortura e escravidão são considerados jus cogens, aplicando-se sobre todas as nações."
  },
  {
    term: "Controle de Convencionalidade",
    definition: "Exame de compatibilidade das leis internas (códigos, leis federais ou decretos nacionais) em face de tratados de Direitos Humanos ratificados e em vigor no país.",
    context: "Aplicado pelo STF ao declarar inválida a prisão civil do depositário infiel no Brasil."
  },
  {
    term: "Efeito Cliquet (Não-Retrocesso)",
    definition: "Metáfora do alpinismo francês que descreve o princípio da vedação ao retrocesso dos direitos sociais. Significa que uma vez conquistada uma proteção humanitária, ela não pode ser eliminada pelo legislador.",
    context: "Proíbe um governo de extinguir programas básicos de saúde pública ou previdência social sem justas e extremas compensações."
  },
  {
    term: "Reserva do Possível",
    definition: "Tese limitadora econômica do Estado que aponta que as prestações de direitos sociais positivos (saúde, moradia) dependem do limite orçamentário real dos cofres públicos.",
    context: "O STF preceitua que a reserva do possível não funciona contra as agressões ao 'Mínimo Existencial'."
  },
  {
    term: "Mínimo Existencial",
    definition: "Sub-núcleo vital da dignidade da pessoa humana que reúne as condições materiais mais básicas indisponíveis para a sobrevivência decorosa (alimentação básica, saneamento, vacina, teto).",
    context: "Constitui o limite intransponível das desculpas estatais financeiras corporativas."
  },
  {
    term: "Doutrina de Proteção Integral",
    definition: "Modelo jurídico do Estatuto da Criança e do Adolescente que substituiu a antiga retórica policial menorista repressiva, entendendo o menor como sujeito central absoluto de direitos fundamentais prioritários.",
    context: "Impõe responsabilidade irrevogável partilhada entre Família, Sociedade e Estado."
  },
  {
    term: "Supralegalidade",
    definition: "Status intermediário concedido pelo STF aos tratados internacionais comuns de Direitos Humanos. Eles situam-se acima das leis comuns portuguesas/brasileiras, porém abaixo da própria Constituição.",
    context: "Aplica-se aos acordos e convenções de direitos humanos assinados sem o quórum qualificado do Art. 5º § 3º."
  },
  {
    term: "Efeito de Irradiação",
    definition: "A força que os direitos humanos possuem de incidir e guiar a interpretação de todas as outras áreas do direito comum (Direito Civil, Contratos, Relações Trabalhistas, Família).",
    context: "Justifica por que mesmo contratos comerciais privados particulares devem respeitar a integridade moral e de não-discriminação racial de funcionários e consumidores."
  },
  {
    term: "Ecocídio",
    definition: "Destruição generalizada e sistemática de ecossistemas locais, cometida de forma intencional ou negligência extrema de indústrias estatais. Atualmente discutido como crime no Tribunal Penal Internacional.",
    context: "Aplicável na repressão humanitária transgeracional internacional de preservação dos oceanos e florestas."
  },
  {
    term: "Audiência de Custódia",
    definition: "Direito processual que assegura que qualquer indivíduo detido em flagrante seja apresentado em até 24 horas a um juiz, visando averiguar violência criminal na sua detenção e legalidade da custódia.",
    context: "Originada de determinação impositiva do Pacto de San José da Costa Rica."
  }
];

export const Glossary: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const filteredItems = GLOSSARY_ITEMS.filter(
    (item) =>
      item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="bg-white rounded shadow-xs border border-slate-200/80 p-5 mt-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-blue-50 rounded text-blue-700">
          <BookOpen className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-slate-900 font-sans tracking-tight">
            Glossário de Direitos Humanos
          </h2>
          <p className="text-xs text-slate-500">
            Termos em latim, teses de cortes e jargões doutrinários essenciais
          </p>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
        <input
          id="glossary-search"
          type="text"
          placeholder="Buscar termo ou expressão (ex: jus cogens, cliquet...)"
          className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded focus:outline-hidden focus:border-blue-500 text-slate-800"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Grid List */}
      <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
        {filteredItems.length > 0 ? (
          filteredItems.map((item, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <div
                key={item.term}
                className="border border-slate-200 rounded overflow-hidden transition-all duration-200"
              >
                <button
                  id={`glossary-term-${idx}`}
                  onClick={() => toggleExpand(idx)}
                  className="w-full flex items-center justify-between p-3 bg-slate-50/50 hover:bg-slate-50 text-left transition-colors cursor-pointer"
                >
                  <span className="font-mono text-sm font-semibold text-blue-850">
                    {item.term}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400" />
                  )}
                </button>
                {isExpanded && (
                  <div className="p-3 bg-white text-xs text-slate-600 border-t border-slate-100 space-y-2">
                    <p className="leading-relaxed font-sans text-slate-700 font-medium">
                      {item.definition}
                    </p>
                    <div className="bg-blue-50/50 rounded p-2 text-[11px] text-blue-950 font-sans border border-blue-100/50">
                      <span className="font-bold text-blue-800">Exemplo prático:</span>{" "}
                      {item.context}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="text-center py-6 text-slate-400 text-xs font-sans">
            Nenhum termo encontrado para sua busca.
          </div>
        )}
      </div>
    </div>
  );
};
