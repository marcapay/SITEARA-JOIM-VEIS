"use client";

import { useState } from "react";
import { TrendingUp, CheckCircle2, MessageCircle } from "lucide-react";
import Link from "next/link";
import { getWhatsAppLink, sendSiteLeadToCrm } from "@/data/properties";

export default function Avaliacao() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [tipoImovel, setTipoImovel] = useState("Casa");
  const [endereco, setEndereco] = useState("");
  const [finalidadeAvaliacao, setFinalidadeAvaliacao] = useState("Avaliação Comercial");
  const [prazo, setPrazo] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendSiteLeadToCrm({
      nome,
      telefone,
      origem: "site_avaliacao",
      tipoImovel,
      cidade: "Caratinga",
      bairro: endereco,
      finalidade: "avaliacao",
      assunto: `Avaliação de Imóveis — ${finalidadeAvaliacao}`,
      opcoesSelecionadas: {
        tipoImovel,
        finalidadeAvaliacao,
        prazo: prazo || "A combinar",
      },
      mensagem: `Solicitação de ${finalidadeAvaliacao} para ${tipoImovel} em ${endereco}. Prazo: ${prazo || "A combinar"}.`,
    });
    setSubmitted(true);
  };

  const whatsappSummary = `Olá Araújo Imóveis! Solicitei uma avaliação pelo site [Ref: AVALIACAO].\nNome: ${nome}\nTipo: ${tipoImovel}\nLocalização: ${endereco}\nFinalidade: ${finalidadeAvaliacao}\nPrazo: ${prazo || "A combinar"}`;

  return (
    <div className="bg-gray-50 min-h-screen text-gray-900 pb-12">
      <div className="bg-blue-600 py-16 px-4 text-center text-white">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Avaliação de Imóveis com Rigor Técnico</h1>
          <p className="text-xl text-blue-100 mb-8">
            Avaliação comercial, parecer técnico (PTAM) e demandas judiciais em Caratinga e região.
          </p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 mt-[-40px]">
        <div className="bg-white p-8 sm:p-12 rounded-3xl shadow-xl border border-gray-100 text-center">
          <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <TrendingUp className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold mb-3">Solicite sua avaliação</h2>
          <p className="text-gray-600 mb-6 text-sm max-w-2xl mx-auto">
            Informe os dados básicos do imóvel para direcionarmos ao especialista responsável. Estimativas preliminares não substituem avaliação técnica profissional ou laudo pericial.
          </p>

          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 max-w-xl mx-auto space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="text-lg font-bold text-emerald-900">Solicitação registrada com sucesso!</h3>
              <p className="text-sm text-emerald-800">
                Recebemos os dados no nosso CRM. Se preferir agilizar pelo WhatsApp, clique abaixo para iniciar a conversa já com sua referência.
              </p>
              <a
                href={getWhatsAppLink(whatsappSummary)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-xl transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Continuar no WhatsApp</span>
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Seu Nome *</label>
                <input
                  type="text"
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Nome completo"
                  className="w-full p-3 border border-gray-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Telefone / WhatsApp *</label>
                <input
                  type="tel"
                  required
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                  placeholder="(33) 99999-9999"
                  className="w-full p-3 border border-gray-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Imóvel</label>
                <select
                  value={tipoImovel}
                  onChange={(e) => setTipoImovel(e.target.value)}
                  className="w-full p-3 border border-gray-200 rounded-lg bg-white"
                >
                  <option value="Casa">Casa</option>
                  <option value="Apartamento">Apartamento</option>
                  <option value="Cobertura">Cobertura</option>
                  <option value="Terreno">Terreno / Lote</option>
                  <option value="Comercial">Comercial</option>
                  <option value="Rural">Imóvel Rural / Chácara</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Finalidade da Avaliação</label>
                <select
                  value={finalidadeAvaliacao}
                  onChange={(e) => setFinalidadeAvaliacao(e.target.value)}
                  className="w-full p-3 border border-gray-200 rounded-lg bg-white"
                >
                  <option value="Avaliação Comercial">Avaliação Comercial (Venda/Locação)</option>
                  <option value="Parecer Técnico (PTAM)">Parecer Técnico (PTAM)</option>
                  <option value="Demanda Judicial">Demanda Judicial / Inventário</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cidade / Bairro / Endereço *</label>
                <input
                  type="text"
                  required
                  value={endereco}
                  onChange={(e) => setEndereco(e.target.value)}
                  placeholder="Ex: Centro, Caratinga - MG"
                  className="w-full p-3 border border-gray-200 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Prazo Desejado</label>
                <input
                  type="text"
                  value={prazo}
                  onChange={(e) => setPrazo(e.target.value)}
                  placeholder="Ex: Esta semana, 15 dias..."
                  className="w-full p-3 border border-gray-200 rounded-lg"
                />
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl mt-2 transition-colors"
                >
                  Solicitar Avaliação
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
      <div className="mt-12 text-center">
        <Link href="/" className="text-blue-600 hover:underline">
          Voltar para o início
        </Link>
      </div>
    </div>
  );
}
