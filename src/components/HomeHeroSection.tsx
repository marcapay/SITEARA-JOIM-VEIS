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
        <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#0a1226] via-[#0f1d3d] to-[#172b59] pt-14 pb-28 sm:pt-20 sm:pb-32 px-4 border-b border-blue-900/40">
          {/* Brilho sutil de fundo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full bg-blue-500/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-10 w-[340px] h-[200px] rounded-full bg-sky-400/10 blur-3xl"
          />

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-sky-200 text-xs font-semibold backdrop-blur-sm">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>Araújo Imóveis • CRECI-MG J 08993 • Caratinga e Região</span>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-[2.65rem] font-black text-white tracking-tight leading-tight">
              Encontre o imóvel ideal em{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-400">
                Caratinga e região
              </span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Compra, venda, locação e investimentos selecionados com atendimento personalizado e máxima segurança jurídica.
            </p>
          </div>
        </section>
      )}

      <section
        className={
          hideBanners
            ? "relative z-30 w-full max-w-7xl mx-auto px-4 -mt-16 sm:-mt-20 mb-10"
            : "relative z-30 w-full max-w-7xl mx-auto px-4 -mt-20 sm:-mt-24 md:-mt-28 mb-8"
        }
      >
        {children}
      </section>
    </>
  );
}
