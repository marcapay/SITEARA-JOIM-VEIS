import Link from "next/link";
import { getWhatsAppLink } from "@/data/properties";
import { Gavel, ShieldCheck, TrendingUp, CheckCircle2, MessageCircle, AlertCircle, FileText, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Assessoria em Imóveis de Leilão | Araújo Imóveis Caratinga",
  description: "Arremate imóveis com descontos de 40% a 70% com total segurança jurídica. Assessoria completa em leilões judiciais e extrajudiciais da Caixa Econômica com a Araújo Imóveis.",
};

export default function LeiloesPage() {
  return (
    <div className="py-8 sm:py-12 px-4 max-w-7xl mx-auto w-full space-y-10">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-purple-950 text-white p-6 sm:p-12 rounded-3xl space-y-4 relative overflow-hidden border border-purple-900/40 shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-semibold border border-purple-400/30 backdrop-blur-md">
          <Gavel className="w-4 h-4 text-purple-400" />
          <span>Oportunidades de Alto Retorno • Leilões Judiciais & Extrajudiciais</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
          Imóveis de Leilão com Segurança Jurídica
        </h1>

        <p className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed">
          Arremate casas, apartamentos e áreas comerciais com descontos que chegam a até 60% do valor de avaliação. A Araújo Imóveis faz toda a triagem jurídica, análise de ônus e assessoria até a imissão na posse.
        </p>

        <div className="pt-2 flex flex-wrap gap-3">
          <a
            href={getWhatsAppLink("Olá Araújo Imóveis! Gostaria de uma assessoria para arrematação de Imóveis de Leilão em Caratinga e MG.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm sm:text-base shadow-xl shadow-purple-600/30 transition-all active:scale-95"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Falar com Especialista em Leilões</span>
          </a>
        </div>
      </div>

      {/* Como Funciona a Assessoria da Araújo Imóveis */}
      <div className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            Como funciona nossa consultoria de leilões
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            O leilão é um dos melhores caminhos para multiplicar patrimônio, desde que amparado por análise técnica rigorosa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xl">
              1
            </div>
            <h3 className="font-bold text-lg text-slate-900">Triagem & Oportunidades</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Monitoramos os editais da Caixa, bancos privados e varas cíveis para encontrar imóveis com valor abaixo do mercado em Caratinga e polos de MG.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xl">
              2
            </div>
            <h3 className="font-bold text-lg text-slate-900">Due Diligence Jurídica</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Examinamos dívidas de condomínio, IPTU, processos pendentes e viabilidade de imissão de posse para garantir compra 100% segura.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xl">
              3
            </div>
            <h3 className="font-bold text-lg text-slate-900">Arrematação & Regularização</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Orientamos os lances, cuidamos da emissão da carta de arrematação, registro em cartório e suporte na desocupação rápida.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Final */}
      <div className="bg-slate-900 text-white p-8 rounded-3xl text-center space-y-4">
        <h3 className="text-2xl font-bold">Quer receber a lista de leilões da semana?</h3>
        <p className="text-slate-300 max-w-xl mx-auto text-sm">
          Cadastre seu perfil de investimento e receba oportunidades filtradas de acordo com seu orçamento e localização desejada.
        </p>
        <a
          href={getWhatsAppLink("Olá! Gostaria de receber as oportunidades de leilões imobiliários selecionadas pela Araújo Imóveis.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-500 font-bold rounded-xl text-white transition-all shadow-lg"
        >
          <MessageCircle className="w-5 h-5" />
          <span>Cadastrar no WhatsApp de Oportunidades</span>
        </a>
      </div>
    </div>
  );
}
