"use client";

import { useState } from "react";
import { Sparkles, ArrowRight, BellRing } from "lucide-react";
import { CadastrarDemandaModal } from "./CadastrarDemandaModal";

interface DemandaBannerCTAProps {
  tipo?: string;
  bairro?: string;
  transacao?: string;
  precoMax?: string;
  className?: string;
  compact?: boolean;
}

export function DemandaBannerCTA({
  tipo = "Apartamento",
  bairro = "Centro",
  transacao = "alugar",
  precoMax = "",
  className = "",
  compact = false
}: DemandaBannerCTAProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        className={`bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-5 sm:p-6 text-white shadow-lg border border-blue-500/20 flex flex-col sm:flex-row items-center justify-between gap-4 ${className}`}
      >
        <div className="space-y-1.5 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider border border-blue-400/20">
            <BellRing className="w-3.5 h-3.5" /> Alerta de Oportunidades no CRM
          </div>
          <h3 className="text-lg sm:text-xl font-black">
            Não encontrou exatamente o que procura?
          </h3>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
            Cadastre seu perfil de busca. Nossa equipe monitora novas captações e avisa você diretamente pelo WhatsApp assim que surgir o imóvel ideal!
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="shrink-0 py-3 px-6 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl text-sm transition-all shadow-md flex items-center gap-2 group active:scale-95"
        >
          <Sparkles className="w-4 h-4 text-blue-200 group-hover:rotate-12 transition-transform" />
          <span>Cadastrar Demanda</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      <CadastrarDemandaModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        initialType={tipo}
        initialNeighborhood={bairro}
        initialTransaction={transacao}
        initialMaxPrice={precoMax}
      />
    </>
  );
}
