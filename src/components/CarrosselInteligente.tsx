"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ChevronLeft, 
  ChevronRight, 
  Pause, 
  Play, 
  ArrowRight, 
  ExternalLink, 
  ShieldCheck, 
  TrendingUp, 
  Home, 
  FileText, 
  Building2, 
  DollarSign, 
  Sparkles 
} from "lucide-react";

export interface BannerItem {
  id: string;
  position: number;
  type: "manual" | "automatic";
  category: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  ctaTarget?: string;
  badge?: string;
  template?: string;
  overlayOpacity?: number;
  imageUrl: string;
  propertyCode?: string;
  showPrice?: boolean;
  price?: number;
  source?: string;
  qualityScore?: number;
  publishedDate?: string;
  author?: string;
}

const DEFAULT_BANNERS: BannerItem[] = [
  {
    id: "pos_1",
    position: 1,
    type: "manual",
    category: "institucional_destaque",
    title: "Araújo Imóveis: Credibilidade Começa no Nome",
    subtitle: "Encontre os melhores imóveis para comprar, alugar e investir em Caratinga e região com atendimento de excelência e segurança jurídica.",
    ctaText: "Conhecer Imóveis",
    ctaLink: "/comprar",
    ctaTarget: "_self",
    badge: "Destaque Institucional",
    template: "institucional",
    overlayOpacity: 45,
    imageUrl: "https://crm.araujoimoveiscaratinga.com.br/imoveis/im-0005/foto_1.jpg",
    showPrice: false,
    author: "Araújo Imóveis"
  },
  {
    id: "pos_2",
    position: 2,
    type: "automatic",
    category: "vendas",
    title: "Mercado imobiliário em alta: procura por imóveis residenciais cresce no interior de MG",
    subtitle: "Balanço setorial aponta valorização consistente e maior liquidez para negociações em Caratinga e pólos regionais.",
    ctaText: "Ler Notícia Completa",
    ctaLink: "https://crecimg.gov.br",
    ctaTarget: "_blank",
    badge: "Corretores • Vendas",
    template: "moderno",
    overlayOpacity: 50,
    imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1200&auto=format&fit=crop",
    source: "CRECI-MG / COFECI",
    qualityScore: 94,
    publishedDate: "29/11/2026"
  },
  {
    id: "pos_3",
    position: 3,
    type: "automatic",
    category: "financeiro",
    title: "Crédito Imobiliário Caixa: novas condições e estabilidade de taxas impulsionam financiamentos",
    subtitle: "Simulações mostram redução do custo efetivo total para novos contratos habitacionais e portabilidade.",
    ctaText: "Consultar Condições",
    ctaLink: "https://www.caixa.gov.br/voce/habitacao",
    ctaTarget: "_blank",
    badge: "Mercado Financeiro",
    template: "premium",
    overlayOpacity: 50,
    imageUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop",
    source: "Banco Central / ABECIP",
    qualityScore: 96,
    publishedDate: "28/11/2026"
  },
  {
    id: "pos_4",
    position: 4,
    type: "manual",
    category: "locacoes_oportunidades",
    title: "Apartamentos e Casas para Locação em Caratinga",
    subtitle: "Aluguel descomplicado, garantias modernas e as melhores opções no Centro, Esplanada e Santa Zita.",
    ctaText: "Ver Imóveis para Alugar",
    ctaLink: "/alugar",
    ctaTarget: "_self",
    badge: "Locações Selecionadas",
    template: "comercial",
    overlayOpacity: 45,
    imageUrl: "https://crm.araujoimoveiscaratinga.com.br/imoveis/im-0004/foto_1.jpg",
    propertyCode: "IM-0004",
    showPrice: true,
    price: 800,
    author: "Araújo Imóveis"
  },
  {
    id: "pos_5",
    position: 5,
    type: "automatic",
    category: "locacoes",
    title: "Gestão Locatícia Moderna: garantias digitais superam fiador tradicional e agilizam contratos",
    subtitle: "Seguro-fiança e caução estruturada reduzem tempo médio de locação para menos de 48 horas.",
    ctaText: "Entender Garantias",
    ctaLink: "https://secovimg.com.br",
    ctaTarget: "_blank",
    badge: "Corretores • Locação",
    template: "moderno",
    overlayOpacity: 50,
    imageUrl: "https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?q=80&w=1200&auto=format&fit=crop",
    source: "Secovi-MG / Lei do Inquilinato",
    qualityScore: 91,
    publishedDate: "27/11/2026"
  },
  {
    id: "pos_6",
    position: 6,
    type: "automatic",
    category: "documentacao",
    title: "Registro Eletrônico de Imóveis: certidões e matrículas 100% digitais via ONR",
    subtitle: "Modernização dos cartórios garante maior segurança jurídica e agilidade em escrituras e averbações.",
    ctaText: "Acessar Plataforma ONR",
    ctaLink: "https://registradores.onr.org.br",
    ctaTarget: "_blank",
    badge: "Legislação & Cartórios",
    template: "minimalista",
    overlayOpacity: 50,
    imageUrl: "https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=1200&auto=format&fit=crop",
    source: "ONR / CNJ / Cartórios MG",
    qualityScore: 93,
    publishedDate: "29/11/2026"
  }
];

export function CarrosselInteligente() {
  const [banners, setBanners] = useState<BannerItem[]>(DEFAULT_BANNERS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [rotationInterval, setRotationInterval] = useState(4500); // 4.5 segundos (mais rápido e dinâmico)
  const [pauseOnHover, setPauseOnHover] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);

  // Carregar banners ao vivo da API do CRM
  useEffect(() => {
    async function fetchBanners() {
      try {
        const crmUrl = process.env.NEXT_PUBLIC_CRM_URL || "https://crm.araujoimoveiscaratinga.com.br";
        const res = await fetch(`${crmUrl}/api/site-banners`, { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data.banners) && data.banners.length > 0) {
            setBanners(data.banners);
          }
          if (data.settings?.rotationInterval) {
            setRotationInterval(data.settings.rotationInterval);
          }
          if (data.settings?.pauseOnHover !== undefined) {
            setPauseOnHover(data.settings.pauseOnHover);
          }
        }
      } catch (err) {
        console.warn("Aviso ao sincronizar carrossel com CRM:", err);
      }
    }

    fetchBanners();
  }, []);

  // Rotação Automática do Carrossel
  useEffect(() => {
    if (!isPlaying || (pauseOnHover && isHovered) || banners.length <= 1) {
      return;
    }

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, rotationInterval);

    return () => clearInterval(timer);
  }, [isPlaying, isHovered, pauseOnHover, rotationInterval, banners.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  // Suporte a Touch Swipe Mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartXRef.current || !touchEndXRef.current) return;
    const distance = touchStartXRef.current - touchEndXRef.current;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }

    touchStartXRef.current = null;
    touchEndXRef.current = null;
  };

  const activeBanner = banners[currentIndex] || DEFAULT_BANNERS[0];
  const overlayAlpha = (activeBanner.overlayOpacity ?? 45) / 100;

  // Ícone por categoria
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "financeiro":
        return <DollarSign className="w-3.5 h-3.5 text-amber-300" />;
      case "vendas":
        return <TrendingUp className="w-3.5 h-3.5 text-blue-300" />;
      case "locacoes":
      case "locacoes_oportunidades":
        return <Home className="w-3.5 h-3.5 text-emerald-300" />;
      case "documentacao":
        return <FileText className="w-3.5 h-3.5 text-purple-300" />;
      default:
        return <ShieldCheck className="w-3.5 h-3.5 text-blue-300" />;
    }
  };

  return (
    <div
      className="relative w-full overflow-hidden bg-slate-950 text-white min-h-[360px] sm:min-h-[400px] md:min-h-[440px] h-[360px] sm:h-[400px] md:h-[440px] flex items-start select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Carrossel Inteligente Araújo Imóveis"
    >
      {/* Imagem de Fundo com Transição Suave */}
      {banners.map((banner, index) => {
        const isCurrent = index === currentIndex;
        return (
          <div
            key={banner.id || index}
            className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
              isCurrent ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <img
              src={banner.imageUrl || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1400&auto=format&fit=crop"}
              alt={banner.title}
              className="w-full h-full object-cover object-center transform scale-105 transition-transform duration-7000"
            />
            {/* Sobreposição escura parametrizável */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-slate-950/40"
              style={{ backgroundColor: `rgba(2, 6, 23, ${overlayAlpha})` }}
            />
          </div>
        );
      })}

      {/* Conteúdo Central do Banner Ativo */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-6 sm:pt-8 md:pt-10 pb-24 sm:pb-28">
        <div className="max-w-2xl sm:max-w-3xl">
          {/* Top Badge: Categoria / Identificação */}
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-600/35 text-blue-300 text-[11px] sm:text-xs font-semibold border border-blue-400/30 backdrop-blur-md">
              {getCategoryIcon(activeBanner.category)}
              <span>{activeBanner.badge || "Destaque Araújo Imóveis"}</span>
            </span>

            {/* Selo de Preço se ativado */}
            {activeBanner.showPrice && activeBanner.price && activeBanner.price > 0 && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-500/30 text-emerald-300 text-[11px] sm:text-xs font-bold border border-emerald-400/30 backdrop-blur-md">
                R$ {activeBanner.price.toLocaleString("pt-BR")}{activeBanner.category.includes("locac") ? "/mês" : ""}
              </span>
            )}

            {/* Posição no Carrossel */}
            <span className="text-[11px] text-slate-400 font-mono ml-auto hidden sm:inline-block">
              {String(currentIndex + 1).padStart(2, "0")} / {String(banners.length).padStart(2, "0")}
            </span>
          </div>

          {/* Título Principal */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-snug mb-2 line-clamp-2 drop-shadow-md">
            {activeBanner.title}
          </h2>

          {/* Subtítulo / Descrição */}
          <p className="text-slate-200 text-xs sm:text-sm mb-3.5 leading-relaxed max-w-2xl line-clamp-2 drop-shadow">
            {activeBanner.subtitle}
          </p>

          {/* Botão de Ação (CTA) e Origem */}
          <div className="flex flex-wrap items-center gap-3">
            {activeBanner.ctaTarget === "_blank" ? (
              <a
                href={activeBanner.ctaLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-600/30 transition-all active:scale-95 group"
              >
                <span>{activeBanner.ctaText || "Saiba Mais"}</span>
                <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            ) : (
              <Link
                href={activeBanner.ctaLink || "/comprar"}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-600/30 transition-all active:scale-95 group"
              >
                <span>{activeBanner.ctaText || "Conhecer Imóveis"}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            )}

            {/* Informação de Origem / Fonte */}
            {activeBanner.source && (
              <span className="text-[11px] sm:text-xs text-slate-300/80 bg-slate-900/60 px-2.5 py-1 rounded-md border border-slate-700/50 backdrop-blur-sm">
                Fonte: <strong>{activeBanner.source}</strong>
              </span>
            )}
            {activeBanner.author && !activeBanner.source && (
              <span className="text-[11px] sm:text-xs text-slate-300/80 bg-slate-900/60 px-2.5 py-1 rounded-md border border-slate-700/50 backdrop-blur-sm">
                Exclusividade: <strong>{activeBanner.author}</strong>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Setas Laterais de Navegação */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Banner anterior"
        className="absolute left-2 sm:left-4 top-1/3 -translate-y-1/2 z-30 p-2 sm:p-2.5 rounded-full bg-slate-900/50 hover:bg-slate-900/80 text-white border border-white/10 backdrop-blur-md transition-all hover:scale-105 active:scale-95"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      <button
        type="button"
        onClick={handleNext}
        aria-label="Próximo banner"
        className="absolute right-2 sm:right-4 top-1/3 -translate-y-1/2 z-30 p-2 sm:p-2.5 rounded-full bg-slate-900/50 hover:bg-slate-900/80 text-white border border-white/10 backdrop-blur-md transition-all hover:scale-105 active:scale-95"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
      </button>

      {/* Barra Inferior de Navegação e Bullets (Posicionada acima da sobreposição) */}
      <div className="absolute bottom-24 sm:bottom-28 left-0 right-0 z-30 flex items-center justify-center gap-2 px-4">
        {/* Play / Pause Toggle */}
        <button
          type="button"
          onClick={() => setIsPlaying(!isPlaying)}
          aria-label={isPlaying ? "Pausar carrossel" : "Iniciar rotação automática"}
          className="p-1 rounded bg-slate-900/40 hover:bg-slate-900/70 text-slate-300 border border-white/10 backdrop-blur-sm mr-2 transition-colors"
          title={isPlaying ? "Pausar rotação" : "Iniciar rotação"}
        >
          {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
        </button>

        {/* Indicadores Bullets */}
        {banners.map((b, idx) => {
          const isActive = idx === currentIndex;
          return (
            <button
              key={b.id || idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Ir para banner ${idx + 1}: ${b.title}`}
              aria-current={isActive ? "true" : "false"}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                isActive
                  ? "w-8 bg-blue-500 shadow-sm shadow-blue-500/50"
                  : "w-2 bg-white/40 hover:bg-white/70"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
