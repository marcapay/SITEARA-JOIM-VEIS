"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, MapPin, Home, DollarSign, Bed, Car, RefreshCw } from "lucide-react";
import { PROPERTY_TYPES, CITIES, NEIGHBORHOODS, CRM_BASE_URL } from "@/data/properties";

interface SearchFilterProps {
  initialTransaction?: string;
  lockedTransaction?: boolean;
  lockedLabel?: string;
  className?: string;
}

export function SearchFilter({
  initialTransaction = "todos",
  lockedTransaction = false,
  lockedLabel,
  className = ""
}: SearchFilterProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const isLocked = lockedTransaction || searchParams.get("locked") === "1";
  const [transaction, setTransaction] = useState<string>(
    lockedTransaction ? initialTransaction : (searchParams.get("transacao") || initialTransaction)
  );
  const [type, setType] = useState<string>(searchParams.get("tipo") || "Todos");
  const [city, setCity] = useState<string>(searchParams.get("cidade") || "Todas");
  const [neighborhood, setNeighborhood] = useState<string>(searchParams.get("bairro") || "Todos");
  const [maxPrice, setMaxPrice] = useState<string>(searchParams.get("precoMax") || "");
  const [bedrooms, setBedrooms] = useState<string>(searchParams.get("quartos") || "");
  const [parking, setParking] = useState<string>(searchParams.get("vagas") || "");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    if (transaction === "vender") {
      router.push("/anunciar");
      return;
    }

    const params = new URLSearchParams();
    if (transaction && transaction !== "todos") params.set("transacao", transaction);
    if (isLocked) params.set("locked", "1");
    if (type && type !== "Todos") params.set("tipo", type);
    if (city && city !== "Todas") params.set("cidade", city);
    if (neighborhood && neighborhood !== "Todos") params.set("bairro", neighborhood);
    if (maxPrice) params.set("precoMax", maxPrice);
    if (bedrooms) params.set("quartos", bedrooms);
    if (parking) params.set("vagas", parking);

    // Conecta a busca em tempo real à Demanda de Locação do CRM
    try {
      const hasCriteria = (transaction && transaction !== "todos") ||
                          (type && type !== "Todos") ||
                          (neighborhood && neighborhood !== "Todos") ||
                          maxPrice || bedrooms || parking;

      if (hasCriteria) {
        fetch(`${CRM_BASE_URL}/api/properties`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "log_site_search",
            search: {
              transacao: transaction,
              tipo: type,
              cidade: city,
              bairro: neighborhood,
              orcamentoValor: maxPrice,
              quartos: bedrooms,
              vagas: parking,
              createdAt: new Date().toISOString()
            }
          }),
          keepalive: true
        }).catch(() => {});
      }
    } catch {}

    router.push(`/imoveis?${params.toString()}`);
  };

  const handleReset = () => {
    setType("Todos");
    setCity("Todas");
    setNeighborhood("Todos");
    setMaxPrice("");
    setBedrooms("");
    setParking("");
    if (isLocked) {
      setTransaction(lockedTransaction ? initialTransaction : (searchParams.get("transacao") || initialTransaction));
      if (!lockedTransaction) {
        const lockedTx = searchParams.get("transacao") || initialTransaction;
        router.push(lockedTx && lockedTx !== "todos" ? `/imoveis?transacao=${encodeURIComponent(lockedTx)}&locked=1` : "/imoveis");
      }
      return;
    }
    setTransaction("todos");
    router.push("/imoveis");
  };

  const showTab = (key: string) => !isLocked || transaction === key;

  return (
    <form
      onSubmit={handleSearch}
      className={`w-full bg-white rounded-3xl p-6 sm:p-8 lg:p-9 shadow-xl border border-slate-100 ${className}`}
    >
      {/* Abas: exibe apenas a aba correspondente quando vindo de uma opção específica do cabeçalho */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-6 border-b border-slate-100 pb-4">
        {/* 1. Comprar */}
        {showTab("comprar") && (
          <button
            type="button"
            onClick={() => setTransaction("comprar")}
            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all min-h-[42px] flex items-center justify-center ${
              transaction === "comprar"
                ? "bg-blue-700 text-white shadow-md scale-[1.02]"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {lockedLabel && transaction === "comprar" ? lockedLabel : "Comprar"}
          </button>
        )}

        {/* 2. Alugar */}
        {showTab("alugar") && (
          <button
            type="button"
            onClick={() => setTransaction("alugar")}
            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all min-h-[42px] flex items-center justify-center ${
              transaction === "alugar"
                ? "bg-emerald-600 text-white shadow-md scale-[1.02]"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {lockedLabel && transaction === "alugar" ? lockedLabel : "Alugar"}
          </button>
        )}

        {/* 3. Imóvel na Planta */}
        {showTab("lancamento") && (
          <button
            type="button"
            onClick={() => setTransaction("lancamento")}
            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all min-h-[42px] flex items-center justify-center ${
              transaction === "lancamento"
                ? "bg-amber-500 text-white shadow-md scale-[1.02]"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {lockedLabel && transaction === "lancamento" ? lockedLabel : "Imóvel na Planta"}
          </button>
        )}

        {/* 3B. Loteamentos (quando selecionado no cabeçalho) */}
        {isLocked && transaction === "loteamentos" && (
          <button
            type="button"
            onClick={() => setTransaction("loteamentos")}
            className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all min-h-[42px] flex items-center justify-center bg-emerald-600 text-white shadow-md scale-[1.02]"
          >
            {lockedLabel || "Loteamentos"}
          </button>
        )}

        {/* 4. Vender */}
        {showTab("vender") && (
          <button
            type="button"
            onClick={() => {
              setTransaction("vender");
              router.push("/anunciar");
            }}
            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all min-h-[42px] flex items-center justify-center gap-1 ${
              transaction === "vender"
                ? "bg-emerald-600 text-white shadow-md scale-[1.02]"
                : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200/60"
            }`}
            title="Anunciar seu imóvel para venda na Araújo Imóveis"
          >
            Vender
          </button>
        )}

        {/* 5. Investimento */}
        {showTab("investimento") && (
          <button
            type="button"
            onClick={() => setTransaction("investimento")}
            className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all min-h-[42px] flex items-center justify-center ${
              transaction === "investimento"
                ? "bg-purple-700 text-white shadow-md scale-[1.02]"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Investimento
          </button>
        )}

        {/* 6. Todos */}
        {showTab("todos") && (
          <button
            type="button"
            onClick={() => setTransaction("todos")}
            className={`px-4 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all min-h-[42px] flex items-center justify-center ${
              transaction === "todos"
                ? "bg-slate-900 text-white shadow-md scale-[1.02]"
                : "text-slate-500 hover:bg-slate-100"
            }`}
          >
            Todos
          </button>
        )}
      </div>

      {/* Inputs de Filtro */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-6">
        {/* Tipo de Imóvel */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center gap-1">
            <Home className="w-3.5 h-3.5 text-blue-600" /> Tipo do Imóvel
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors min-h-[48px]"
          >
            {PROPERTY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t === "Todos" ? "Todos os Tipos" : t}
              </option>
            ))}
          </select>
        </div>

        {/* Cidade */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-blue-600" /> Cidade
          </label>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors min-h-[48px]"
          >
            {CITIES.map((c) => (
              <option key={c} value={c}>
                {c === "Todas" ? "Todas as Cidades" : c}
              </option>
            ))}
          </select>
        </div>

        {/* Bairro */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-blue-600" /> Bairro
          </label>
          <select
            value={neighborhood}
            onChange={(e) => setNeighborhood(e.target.value)}
            className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors min-h-[48px]"
          >
            {NEIGHBORHOODS.map((n) => (
              <option key={n} value={n}>
                {n === "Todos" ? "Todos os Bairros" : n}
              </option>
            ))}
          </select>
        </div>

        {/* Preço Máximo */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center gap-1">
            <DollarSign className="w-3.5 h-3.5 text-blue-600" /> Valor Máximo
          </label>
          <select
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors min-h-[48px]"
          >
            <option value="">Qualquer Preço</option>
            {transaction === "alugar" ? (
              <>
                <option value="1500">Até R$ 1.500/mês</option>
                <option value="2500">Até R$ 2.500/mês</option>
                <option value="4000">Até R$ 4.000/mês</option>
                <option value="6000">Até R$ 6.000/mês</option>
              </>
            ) : (
              <>
                <option value="300000">Até R$ 300.000</option>
                <option value="500000">Até R$ 500.000</option>
                <option value="800000">Até R$ 800.000</option>
                <option value="1200000">Até R$ 1.200.000</option>
                <option value="2000000">Acima de R$ 1.200.000</option>
              </>
            )}
          </select>
        </div>

        {/* Quartos */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center gap-1">
            <Bed className="w-3.5 h-3.5 text-blue-600" /> Mínimo de Quartos
          </label>
          <select
            value={bedrooms}
            onChange={(e) => setBedrooms(e.target.value)}
            className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors min-h-[48px]"
          >
            <option value="">Qualquer quantidade</option>
            <option value="1">1+ quarto</option>
            <option value="2">2+ quartos</option>
            <option value="3">3+ quartos</option>
            <option value="4">4+ quartos</option>
          </select>
        </div>

        {/* Vagas de Garagem */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1 flex items-center gap-1">
            <Car className="w-3.5 h-3.5 text-blue-600" /> Vagas de Garagem
          </label>
          <select
            value={parking}
            onChange={(e) => setParking(e.target.value)}
            className="w-full px-3.5 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 transition-colors min-h-[48px]"
          >
            <option value="">Qualquer quantidade</option>
            <option value="1">1+ vaga</option>
            <option value="2">2+ vagas</option>
            <option value="3">3+ vagas</option>
          </select>
        </div>
      </div>

      {/* Botões de Ação */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 py-4 px-6 bg-blue-700 hover:bg-blue-800 text-white font-bold rounded-2xl flex items-center justify-center gap-2 text-base transition-all shadow-md active:scale-[0.99] min-h-[52px]"
        >
          <Search className="w-5 h-5" />
          <span>Buscar Imóveis</span>
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold rounded-2xl flex items-center justify-center gap-2 text-sm transition-colors min-h-[48px]"
          title="Limpar Filtros"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Limpar</span>
        </button>
      </div>
    </form>
  );
}
