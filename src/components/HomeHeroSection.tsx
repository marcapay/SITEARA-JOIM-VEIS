"use client";

import React, { useState, useEffect } from "react";
import { CarrosselInteligente } from "@/components/CarrosselInteligente";
import { ShieldCheck } from "lucide-react";

interface HomeHeroSectionProps {
  initialHideBanners: boolean;
  children: React.ReactNode;
}

export function HomeHeroSection({ initialHideBanners, children }: HomeHeroSectionProps) {
  const [hideBanners, setHideBanners] = useState<boolean>(initialHideBanners);

  // Sincroniza o estado de visibilidade ao vivo (inclusive quando o carrossel está oculto)
  useEffect(() => {
    let active = true;
    const syncVisibility = async () => {
      try {
        const crmUrl = process.env.NEXT_PUBLIC_CRM_URL || "https://crm.araujoimoveiscaratinga.com.br";
        const res = await fetch(`${crmUrl}/api/site-banners?_t=${Date.now()}`, { cache: "no-store" });
        if (res.ok && active) {
          const data = await res.json();
          if (data?.settings && typeof data.settings.hideBanners === "boolean") {
            setHideBanners(data.settings.hideBanners);
          }
        }
      } catch {
        // mantém o último estado conhecido
      }
    };

    syncVisibility();
    window.addEventListener("focus", syncVisibility);
    return () => {
      active = false;
      window.removeEventListener("focus", syncVisibility);
    };
  }, []);

  return (
    <>
      {!hideBanners ? (
        <section className="relative w-full">
          <CarrosselInteligente onHideBannersChange={setHideBanners} />
        </section>
      ) : (
        <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#0a1226] via-[#0f1d3d] to-[#172b59] pt-7 pb-14 sm:pt-9 sm:pb-16 px-4 border-b border-blue-900/40">
          {/* Brilho sutil de fundo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[680px] h-[240px] rounded-full bg-blue-500/15 blur-3xl"
          />

          <div className="relative z-10 max-w-5xl mx-auto text-center space-y-2.5 sm:space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white/10 border border-white/15 text-sky-200 text-[11px] sm:text-xs font-semibold backdrop-blur-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>CRECI-MG J 08993 • Caratinga e Região</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-3.5">
              <img
                src="/logo-araujo-azul.png"
                alt="Logo Araújo Imóveis"
                className="h-10 sm:h-12 md:h-14 w-auto object-contain shrink-0 drop-shadow-[0_2px_12px_rgba(56,189,248,0.35)]"
              />
              <h1 className="text-xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                Araújo Imóveis{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400">
                  credibilidade começa no nome
                </span>
              </h1>
            </div>

            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
              Compra, venda, locação e investimentos selecionados com atendimento personalizado e máxima segurança jurídica.
            </p>
          </div>
        </section>
      )}

      <section
        className={
          hideBanners
            ? "relative z-30 w-full max-w-7xl mx-auto px-4 -mt-8 sm:-mt-10 mb-8"
            : "relative z-30 w-full max-w-7xl mx-auto px-4 mt-6 sm:mt-8 mb-10"
        }
      >
        {children}
      </section>
    </>
  );
}
