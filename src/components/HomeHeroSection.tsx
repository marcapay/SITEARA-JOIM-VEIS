"use client";

import React, { useState, useEffect } from "react";
import { CarrosselInteligente } from "@/components/CarrosselInteligente";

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
      {!hideBanners && (
        <section className="relative w-full">
          <CarrosselInteligente onHideBannersChange={setHideBanners} />
        </section>
      )}

      <section
        className={
          hideBanners
            ? "relative z-30 max-w-6xl mx-auto px-4 mt-6 sm:mt-8 mb-8"
            : "relative z-30 max-w-6xl mx-auto px-4 -mt-20 sm:-mt-24 md:-mt-28 mb-8"
        }
      >
        {children}
      </section>
    </>
  );
}
