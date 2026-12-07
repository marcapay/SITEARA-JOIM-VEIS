import { Suspense } from "react";
import Link from "next/link";
import { SearchFilter } from "@/components/SearchFilter";
import { PropertyCard } from "@/components/PropertyCard";
import { getLiveProperties, getWhatsAppLink } from "@/data/properties";
import { MapPin, MessageCircle, ShieldCheck, TrendingUp, Trees } from "lucide-react";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: "Loteamentos e Terrenos em Caratinga e Região | Araújo Imóveis",
  description: "Encontre os melhores lotes e terrenos urbanizados em Caratinga e região. Loteamentos residenciais e comerciais com infraestrutura e alto potencial de valorização.",
};

export default async function LoteamentosPage() {
  const allProperties = await getLiveProperties();
  const terrenos = allProperties.filter((p) => {
    const t = (p.type || '').toLowerCase();
    return t.includes('terreno') || t.includes('lote') || t.includes('chacara') || t.includes('rural');
  });

  return (
    <div className="py-8 sm:py-12 px-4 max-w-7xl mx-auto w-full space-y-8">
      {/* Header da Página */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950 text-white p-6 sm:p-10 rounded-3xl space-y-3 relative overflow-hidden border border-emerald-900/40 shadow-xl">
        <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs uppercase tracking-wider">
          <Trees className="w-4 h-4" /> Investimento Seguro • Loteamentos & Terrenos
        </div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
          Loteamentos em Caratinga e Região
        </h1>
        <p className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
          Invista na terra: a base mais sólida para construção do seu patrimônio ou projeto dos seus sonhos. Lotes residenciais e comerciais com topografia privilegiada e documentação 100% regularizada.
        </p>

        <div className="pt-2 flex flex-wrap gap-3">
          <a
            href={getWhatsAppLink("Olá Araújo Imóveis! Gostaria de receber informações sobre loteamentos e terrenos disponíveis em Caratinga e região.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-600/30 transition-all active:scale-95"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Consultar Loteamentos no WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Painel de Filtros */}
      <Suspense fallback={<div className="bg-white p-6 rounded-3xl h-36 animate-pulse"></div>}>
        <SearchFilter initialTransaction="loteamentos" lockedTransaction lockedLabel="Loteamentos" />
      </Suspense>

      {/* Listagem de Imóveis / Lotes */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
            {terrenos.length > 0 ? `${terrenos.length} oportunidade(s) de terrenos e loteamentos` : "Oportunidades Selecionadas"}
          </h2>
        </div>

        {terrenos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {terrenos.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="bg-white p-8 sm:p-12 rounded-3xl border border-slate-200 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <MapPin className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Novos Loteamentos em Fase de Cadastramento</h3>
            <p className="text-slate-600 max-w-md mx-auto text-sm">
              Temos loteamentos parceiros em Caratinga com condições exclusivas direto com os incorporadores. Fale com um de nossos corretores especialistas.
            </p>
            <a
              href={getWhatsAppLink("Olá! Gostaria de saber sobre novos lançamentos de loteamentos em Caratinga.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl shadow-lg transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Falar com Especialista de Loteamentos</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
