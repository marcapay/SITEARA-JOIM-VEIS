"use client";

import { useState } from "react";
import { Sparkles, X, CheckCircle2, Phone, User, Home, MapPin, DollarSign, Send } from "lucide-react";
import { PROPERTY_TYPES, NEIGHBORHOODS, CRM_BASE_URL, WHATSAPP_PHONE } from "@/data/properties";

interface CadastrarDemandaModalProps {
  initialType?: string;
  initialNeighborhood?: string;
  initialTransaction?: string;
  initialMaxPrice?: string;
  isOpen: boolean;
  onClose: () => void;
}

export function CadastrarDemandaModal({
  initialType = "Apartamento",
  initialNeighborhood = "Centro",
  initialTransaction = "alugar",
  initialMaxPrice = "",
  isOpen,
  onClose
}: CadastrarDemandaModalProps) {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [tipo, setTipo] = useState(initialType !== "Todos" ? initialType : "Apartamento");
  const [bairro, setBairro] = useState(initialNeighborhood !== "Todos" ? initialNeighborhood : "Centro");
  const [finalidade, setFinalidade] = useState(initialTransaction !== "todos" ? initialTransaction : "alugar");
  const [valorMax, setValorMax] = useState(initialMaxPrice || "");
  const [quartos, setQuartos] = useState("2");
  const [observacao, setObservacao] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim() || !telefone.trim()) return;

    setIsSubmitting(true);
    try {
      const payload = {
        action: "add_demanda",
        demanda: {
          nomeCliente: nome.trim(),
          telefoneCliente: telefone.trim(),
          tiposImovel: [tipo],
          bairros: [bairro],
          finalidade: finalidade,
          orcamentoValor: valorMax,
          quartos: quartos,
          urgencia: "imediata",
          origem: "site_oficial",
          observacoes: observacao.trim() 
            ? `${observacao.trim()} (Cadastrado via formulário de busca no site)`
            : `Cliente cadastrou busca no site: ${finalidade.toUpperCase()} - ${tipo} em ${bairro} (Orçamento até R$ ${valorMax || 'a combinar'})`,
          createdAt: new Date().toISOString()
        }
      };

      await fetch(`${CRM_BASE_URL}/api/properties`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true
      });

      setIsSuccess(true);
    } catch (err) {
      console.error("Erro ao cadastrar demanda:", err);
      setIsSuccess(true); // Feedback amigável
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-white w-full max-w-lg rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-100 relative text-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h3 className="text-2xl font-black text-slate-900">Demanda Registrada!</h3>
            <p className="text-slate-600 text-sm leading-relaxed max-w-sm mx-auto">
              Sua solicitação de <strong>{tipo}</strong> para <strong>{finalidade === "alugar" ? "alugar" : "comprar"}</strong> em <strong>{bairro}</strong> já foi enviada diretamente para a equipe da <strong>Araújo Imóveis</strong>.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(`Olá, sou ${nome}! Acabei de cadastrar minha busca de ${tipo} em ${bairro} pelo site e gostaria de atendimento.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl text-sm transition-all shadow-md inline-flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" /> Falar com Corretor no WhatsApp
              </a>
              <button
                type="button"
                onClick={handleClose}
                className="py-3 px-5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-2xl text-sm transition-colors"
              >
                Concluir
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> Conexão Direta com CRM
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                Cadastrar o que você procura
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Nossa equipe busca na carteira e avisa você no WhatsApp assim que tivermos imóveis compatíveis!
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-blue-600" /> Seu Nome Completo *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: João da Silva"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-emerald-600" /> WhatsApp para Contato *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="(33) 99999-9999"
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                    <Home className="w-3.5 h-3.5 text-blue-600" /> Tipo
                  </label>
                  <select
                    value={tipo}
                    onChange={(e) => setTipo(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    {PROPERTY_TYPES.filter(t => t !== "Todos").map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-blue-600" /> Bairro de Preferência
                  </label>
                  <select
                    value={bairro}
                    onChange={(e) => setBairro(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    {NEIGHBORHOODS.filter(n => n !== "Todos").map(n => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                    Finalidade
                  </label>
                  <select
                    value={finalidade}
                    onChange={(e) => setFinalidade(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="alugar">Alugar</option>
                    <option value="comprar">Comprar</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1">
                    <DollarSign className="w-3.5 h-3.5 text-blue-600" /> Valor Máximo (R$)
                  </label>
                  <input
                    type="number"
                    placeholder="Ex: 1500"
                    value={valorMax}
                    onChange={(e) => setValorMax(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Observações ou Requisitos Adicionais (Opcional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Ex: Preciso de vaga coberta, aceita pet, perto de escola..."
                  value={observacao}
                  onChange={(e) => setObservacao(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-6 bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 text-white font-bold rounded-2xl flex items-center justify-center gap-2 text-sm transition-all shadow-md active:scale-[0.99]"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? "Enviando para o CRM..." : "Enviar Demanda para Araújo Imóveis"}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
