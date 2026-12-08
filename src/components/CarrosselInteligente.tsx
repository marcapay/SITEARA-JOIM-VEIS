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
  fontFamily?: string;
  fontSize?: string;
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

interface CarrosselInteligenteProps {
  onHideBannersChange?: (hidden: boolean) => void;
}

export function CarrosselInteligente({ onHideBannersChange }: CarrosselInteligenteProps = {}) {
  const [banners, setBanners] = useState<BannerItem[]>(DEFAULT_BANNERS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [rotationInterval, setRotationInterval] = useState(4500); // 4.5 segundos (mais rápido e dinâmico)
  const [pauseOnHover, setPauseOnHover] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);

  // Carregar banners ao vivo da API do CRM (com invalidação de cache)
  useEffect(() => {
    let active = true;
    async function fetchBanners() {
      try {
        const crmUrl = process.env.NEXT_PUBLIC_CRM_URL || "https://crm.araujoimoveiscaratinga.com.br";
        const res = await fetch(`${crmUrl}/api/site-banners?_t=${Date.now()}`, { cache: "no-store" });
        if (res.ok && active) {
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
          if (typeof data.settings?.hideBanners === "boolean") {
            setIsHidden(data.settings.hideBanners);
            onHideBannersChange?.(data.settings.hideBanners);
          }
        }
      } catch (err) {
        console.warn("Aviso ao sincronizar carrossel com CRM:", err);
      }
    }

    fetchBanners();
    const handleFocus = () => fetchBanners();
    window.addEventListener("focus", handleFocus);
    return () => {
      active = false;
      window.removeEventListener("focus", handleFocus);
    };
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

  if (isHidden) {
    return null;
  }

  const activeBanner = banners[currentIndex] || DEFAULT_BANNERS[0];
  const overlayAlpha = (activeBanner.overlayOpacity ?? 45) / 100;
  const activeTemplate = activeBanner.template || "institucional";

  // Estilos dinâmicos conforme o Modelo de Layout selecionado no Estúdio Araújo
  const getLayoutClasses = (tpl: string) => {
    switch (tpl) {
      case "moderno":
        return {
          overlayBg: `linear-gradient(135deg, rgba(2, 6, 23, ${Math.min(0.88, overlayAlpha + 0.15)}) 0%, rgba(15, 23, 42, ${overlayAlpha * 0.55}) 100%)`,
          wrapperAlign: "max-w-2xl sm:max-w-3xl bg-slate-950/60 backdrop-blur-md border border-sky-400/30 rounded-2xl p-4 sm:p-6 shadow-2xl",
          badgeRow: "flex flex-wrap items-center gap-2 mb-2.5",
          badgeClass: "inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-sky-500/25 text-sky-300 text-[11px] sm:text-xs font-semibold border border-sky-400/50 backdrop-blur-md",
          priceClass: "inline-flex items-center px-2.5 py-0.5 rounded-full bg-emerald-500/25 text-emerald-300 text-[11px] sm:text-xs font-bold border border-emerald-400/40",
          titleClass: "text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-snug mb-2 line-clamp-2 drop-shadow-md",
          subtitleClass: "text-slate-200 text-xs sm:text-sm mb-3.5 leading-relaxed max-w-2xl line-clamp-2 drop-shadow",
          ctaRow: "flex flex-wrap items-center gap-3",
          ctaClass: "inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/30 transition-all active:scale-95 group",
          showGoldFrame: false,
          topAccent: ""
        };
      case "premium":
        return {
          overlayBg: `radial-gradient(circle at center, rgba(12, 10, 9, ${overlayAlpha * 0.72}) 0%, rgba(5, 5, 8, ${Math.min(0.92, overlayAlpha + 0.35)}) 100%)`,
          wrapperAlign: "max-w-3xl mx-auto text-center flex flex-col items-center pt-2",
          badgeRow: "flex flex-wrap items-center justify-center gap-2 mb-3",
          badgeClass: "inline-flex items-center gap-1.5 px-3 py-0.5 rounded-sm bg-amber-600/20 text-amber-200 text-[11px] sm:text-xs font-semibold uppercase tracking-widest border border-amber-400/50 backdrop-blur-md",
          priceClass: "inline-flex items-center px-3 py-0.5 rounded-sm bg-slate-950/85 text-amber-300 text-[11px] sm:text-xs font-bold border border-amber-400/50",
          titleClass: "text-xl sm:text-2xl md:text-3xl font-serif font-bold text-amber-50 tracking-wide leading-snug mb-2.5 line-clamp-2 drop-shadow-md",
          subtitleClass: "text-amber-100/85 text-xs sm:text-sm mb-4 leading-relaxed max-w-2xl line-clamp-2 drop-shadow",
          ctaRow: "flex flex-wrap items-center justify-center gap-3",
          ctaClass: "inline-flex items-center gap-1.5 px-5 py-2 rounded bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-md shadow-amber-600/30 transition-all active:scale-95 group",
          showGoldFrame: true,
          topAccent: ""
        };
      case "comercial":
        return {
          overlayBg: `linear-gradient(110deg, rgba(15, 10, 20, ${Math.min(0.92, overlayAlpha + 0.3)}) 0%, rgba(124, 45, 18, ${overlayAlpha * 0.6}) 55%, rgba(0, 0, 0, ${overlayAlpha * 0.2}) 100%)`,
          wrapperAlign: "max-w-2xl sm:max-w-3xl",
          badgeRow: "flex flex-wrap items-center gap-2 mb-2",
          badgeClass: "inline-flex items-center gap-1.5 px-3 py-0.5 rounded bg-orange-500 text-white text-[11px] sm:text-xs font-extrabold uppercase tracking-wide shadow-sm",
          priceClass: "inline-flex items-center px-3 py-0.5 rounded bg-emerald-600 text-white text-[11px] sm:text-xs font-extrabold shadow-sm",
          titleClass: "text-xl sm:text-2xl md:text-3xl font-black uppercase text-white tracking-tight leading-tight mb-2 line-clamp-2 drop-shadow-md",
          subtitleClass: "text-orange-50/90 text-xs sm:text-sm mb-3.5 leading-relaxed max-w-2xl line-clamp-2 drop-shadow",
          ctaRow: "flex flex-wrap items-center gap-3",
          ctaClass: "inline-flex items-center gap-1.5 px-5 py-2 rounded-md bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-orange-600/30 transition-all active:scale-95 group",
          showGoldFrame: false,
          topAccent: "border-t-4 border-orange-500"
        };
      case "minimalista":
        return {
          overlayBg: `linear-gradient(180deg, rgba(0, 0, 0, ${overlayAlpha * 0.12}) 0%, rgba(0, 0, 0, ${Math.min(0.88, overlayAlpha + 0.28)}) 100%)`,
          wrapperAlign: "max-w-2xl sm:max-w-3xl pt-4 sm:pt-6",
          badgeRow: "flex flex-wrap items-center gap-2 mb-2.5",
          badgeClass: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-transparent text-white text-[11px] sm:text-xs font-medium uppercase tracking-widest border border-white/60",
          priceClass: "inline-flex items-center px-2.5 py-0.5 rounded-sm bg-white/15 text-white text-[11px] sm:text-xs font-semibold border border-white/30 backdrop-blur-sm",
          titleClass: "text-xl sm:text-2xl md:text-3xl font-semibold text-white tracking-tight leading-snug mb-2 line-clamp-2 drop-shadow",
          subtitleClass: "text-white/85 text-xs sm:text-sm mb-4 leading-relaxed max-w-2xl line-clamp-2",
          ctaRow: "flex flex-wrap items-center gap-3",
          ctaClass: "inline-flex items-center gap-1.5 px-5 py-2 rounded-sm bg-white hover:bg-slate-100 text-slate-950 font-bold text-xs sm:text-sm shadow transition-all active:scale-95 group",
          showGoldFrame: false,
          topAccent: ""
        };
      case "institucional":
      default:
        return {
          overlayBg: `linear-gradient(90deg, rgba(10, 20, 45, ${Math.min(0.92, overlayAlpha + 0.32)}) 0%, rgba(15, 23, 42, ${overlayAlpha * 0.78}) 60%, rgba(15, 23, 42, ${overlayAlpha * 0.25}) 100%)`,
          wrapperAlign: "max-w-2xl sm:max-w-3xl border-l-4 border-blue-500 pl-4 sm:pl-5",
          badgeRow: "flex flex-wrap items-center gap-2 mb-2",
          badgeClass: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-blue-600 text-white text-[11px] sm:text-xs font-semibold shadow-sm",
          priceClass: "inline-flex items-center px-2.5 py-0.5 rounded bg-emerald-500/90 text-white text-[11px] sm:text-xs font-bold",
          titleClass: "text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-snug mb-2 line-clamp-2 drop-shadow-md",
          subtitleClass: "text-slate-200 text-xs sm:text-sm mb-3.5 leading-relaxed max-w-2xl line-clamp-2 drop-shadow",
          ctaRow: "flex flex-wrap items-center gap-3",
          ctaClass: "inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-600/30 transition-all active:scale-95 group",
          showGoldFrame: false,
          topAccent: ""
        };
    }
  };

  const layout = getLayoutClasses(activeTemplate);

  const getCustomFontFamily = (fontKey?: string): string | undefined => {
    switch (fontKey) {
      case "inter":
        return "'Inter', sans-serif";
      case "montserrat":
        return "'Montserrat', sans-serif";
      case "playfair":
        return "'Playfair Display', Georgia, serif";
      case "poppins":
        return "'Poppins', sans-serif";
      case "oswald":
        return "'Oswald', sans-serif";
      case "merriweather":
        return "'Merriweather', Georgia, serif";
      default:
        return undefined;
    }
  };

  const getCustomTitleSizeClass = (sizeKey?: string): string => {
    switch (sizeKey) {
      case "pequeno":
        return "text-lg sm:text-xl md:text-2xl";
      case "grande":
        return "text-2xl sm:text-3xl md:text-4xl";
      case "extra":
        return "text-3xl sm:text-4xl md:text-5xl";
      case "medio":
      default:
        return "";
    }
  };

  const getCustomSubtitleSizeClass = (sizeKey?: string): string => {
    switch (sizeKey) {
      case "pequeno":
        return "text-[11px] sm:text-xs";
      case "grande":
        return "text-sm sm:text-base";
      case "extra":
        return "text-base sm:text-lg";
      case "medio":
      default:
        return "";
    }
  };

  const customFontFamily = getCustomFontFamily(activeBanner.fontFamily);
  const customTitleSizeClass = getCustomTitleSizeClass(activeBanner.fontSize);
  const customSubtitleSizeClass = getCustomSubtitleSizeClass(activeBanner.fontSize);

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
      className={`relative w-full overflow-hidden bg-slate-950 text-white min-h-[360px] sm:min-h-[400px] md:min-h-[440px] h-[360px] sm:h-[400px] md:h-[440px] flex items-start select-none ${layout.topAccent}`}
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
        const bLayout = getLayoutClasses(banner.template || "institucional");
        return (
          <div
            key={banner.id || index}
            className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
              isCurrent ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <img
              key={`${banner.id || index}-${banner.imageUrl || ""}`}
              src={banner.imageUrl || "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1400&auto=format&fit=crop"}
              alt={banner.title}
              loading={isCurrent ? "eager" : "lazy"}
              decoding="async"
              className="w-full h-full object-cover object-center transition-transform duration-700"
            />
            {/* Sobreposição parametrizável conforme o modelo de layout */}
            {(banner.overlayOpacity ?? 45) > 0 && (
              <div
                className="absolute inset-0"
                style={{ background: bLayout.overlayBg }}
              />
            )}
          </div>
        );
      })}

      {/* Moldura dourada exclusiva para o layout Premium / Luxo */}
      {layout.showGoldFrame && (
        <div className="pointer-events-none absolute inset-3 sm:inset-4 z-15 border border-amber-400/40 rounded-lg" />
      )}

      {/* Conteúdo Central do Banner Ativo (oculto automaticamente se o banner for apenas imagem limpa) */}
      {(() => {
        const hasBadge = Boolean((activeBanner.badge || "").trim());
        const hasPrice = Boolean(activeBanner.showPrice && activeBanner.price && activeBanner.price > 0);
        const hasTitle = Boolean((activeBanner.title || "").trim());
        const hasSubtitle = Boolean((activeBanner.subtitle || "").trim());
        const hasCta = Boolean((activeBanner.ctaText || "").trim());
        const hasSource = Boolean(activeBanner.source || (activeBanner.author && !activeBanner.source && (hasTitle || hasSubtitle || hasBadge)));
        const hasAnyContent = hasBadge || hasPrice || hasTitle || hasSubtitle || hasCta;

        if (!hasAnyContent) return null;

        return (
          <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-6 sm:pt-8 md:pt-10 pb-24 sm:pb-28">
            <div className={layout.wrapperAlign}>
              {/* Top Badge: Categoria / Identificação */}
              {(hasBadge || hasPrice) && (
                <div className={layout.badgeRow}>
                  {hasBadge && (
                    <span className={layout.badgeClass}>
                      {getCategoryIcon(activeBanner.category)}
                      <span>{activeBanner.badge}</span>
                    </span>
                  )}

                  {/* Selo de Preço se ativado */}
                  {hasPrice && (
                    <span className={layout.priceClass}>
                      R$ {activeBanner.price!.toLocaleString("pt-BR")}{(activeBanner.category || "").includes("locac") ? "/mês" : ""}
                    </span>
                  )}

                  {/* Posição no Carrossel */}
                  {activeTemplate !== "premium" && (
                    <span className="text-[11px] text-slate-400 font-mono ml-auto hidden sm:inline-block">
                      {String(currentIndex + 1).padStart(2, "0")} / {String(banners.length).padStart(2, "0")}
                    </span>
                  )}
                </div>
              )}

              {/* Título Principal */}
              {hasTitle && (
                <h2
                  className={`${layout.titleClass} ${customTitleSizeClass}`}
                  style={customFontFamily ? { fontFamily: customFontFamily } : undefined}
                >
                  {activeBanner.title}
                </h2>
              )}

              {/* Subtítulo / Descrição */}
              {hasSubtitle && (
                <p
                  className={`${layout.subtitleClass} ${customSubtitleSizeClass}`}
                  style={customFontFamily ? { fontFamily: customFontFamily } : undefined}
                >
                  {activeBanner.subtitle}
                </p>
              )}

              {/* Botão de Ação (CTA) e Origem */}
              {(hasCta || hasSource) && (
                <div className={layout.ctaRow}>
                  {hasCta && (
                    activeBanner.ctaTarget === "_blank" ? (
                      <a
                        href={activeBanner.ctaLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={layout.ctaClass}
                      >
                        <span>{activeBanner.ctaText}</span>
                        <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </a>
                    ) : (
                      <Link
                        href={activeBanner.ctaLink || "/comprar"}
                        className={layout.ctaClass}
                      >
                        <span>{activeBanner.ctaText}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    )
                  )}

                  {/* Informação de Origem / Fonte */}
                  {activeBanner.source && (
                    <span className="text-[11px] sm:text-xs text-slate-300/80 bg-slate-900/60 px-2.5 py-1 rounded-md border border-slate-700/50 backdrop-blur-sm">
                      Fonte: <strong>{activeBanner.source}</strong>
                    </span>
                  )}
                  {activeBanner.author && !activeBanner.source && (hasTitle || hasSubtitle || hasBadge) && (
                    <span className="text-[11px] sm:text-xs text-slate-300/80 bg-slate-900/60 px-2.5 py-1 rounded-md border border-slate-700/50 backdrop-blur-sm">
                      Exclusividade: <strong>{activeBanner.author}</strong>
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })()}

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
