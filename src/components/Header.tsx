"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Menu,
  X,
  Home,
  Key,
  Tag,
  Sparkles,
  PlusCircle,
  Gavel,
  Trees,
  TrendingUp,
  UserCheck,
  MessageCircle,
  Info,
  PhoneCall,
  ArrowUpRight
} from "lucide-react";
import { getWhatsAppLink } from "@/data/properties";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
    <header className="bg-slate-900/95 backdrop-blur-md text-white sticky top-0 z-50 shadow-lg border-b border-slate-800/80">
      {/* Main Nav Bar */}
      <div className="max-w-[1400px] mx-auto px-3 sm:px-4 py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-4">
        {/* Logo */}
        <Link href="/" onClick={closeMenu} className="flex items-center gap-2 group flex-shrink-0">
          <Image
            src="/logo-white.png"
            alt="Araújo Imóveis Logo"
            width={160}
            height={50}
            className="h-10 sm:h-12 w-auto object-contain transition-transform group-hover:scale-[1.02]"
            priority
          />
        </Link>

        {/* Desktop Navigation Groups (conforme esboço do cliente) */}
        <nav className="hidden lg:flex items-center gap-3 xl:gap-5 flex-1 justify-center max-w-4xl">
          {/* GRUPO 1: IMÓVEIS PARA VOCÊ */}
          <div className="flex flex-col items-center">
            <span className="text-[10px] xl:text-[11px] uppercase font-bold tracking-wider text-slate-300/80 mb-1 flex items-center gap-1">
              Imóveis para Você
            </span>
            <div className="flex items-center bg-slate-800/90 p-1 rounded-xl border border-slate-700/80 shadow-inner gap-1">
              {/* COMPRA */}
              <Link
                href="/comprar"
                className="px-3 xl:px-4 py-1.5 rounded-lg text-xs xl:text-sm font-bold text-slate-100 hover:text-white hover:bg-blue-600/80 transition-all flex items-center gap-1.5 active:scale-95"
              >
                <Tag className="w-3.5 h-3.5 text-blue-400" />
                <span>COMPRA</span>
              </Link>

              {/* VENDA / ANUNCIAR SEU IMÓVEL */}
              <Link
                href="/anunciar"
                className="px-3 xl:px-4 py-1.5 rounded-lg text-xs xl:text-sm font-bold text-slate-100 hover:text-white hover:bg-emerald-600/80 transition-all flex items-center gap-1.5 active:scale-95 border border-emerald-500/30 bg-emerald-500/10"
                title="Venda seu imóvel conosco"
              >
                <PlusCircle className="w-3.5 h-3.5 text-emerald-400" />
                <div className="flex flex-col text-left leading-none">
                  <div className="flex items-center gap-1">
                    <span>VENDA</span>
                    <ArrowUpRight className="w-3 h-3 text-emerald-300" />
                  </div>
                  <span className="text-[9px] text-emerald-300/90 font-medium normal-case mt-0.5">
                    Anunciar Imóvel
                  </span>
                </div>
              </Link>

              {/* ALUGUEL */}
              <Link
                href="/alugar"
                className="px-3 xl:px-4 py-1.5 rounded-lg text-xs xl:text-sm font-bold text-slate-100 hover:text-white hover:bg-blue-600/80 transition-all flex items-center gap-1.5 active:scale-95"
              >
                <Key className="w-3.5 h-3.5 text-blue-400" />
                <span>ALUGUEL</span>
              </Link>
            </div>
          </div>

          {/* Divisor vertical sutil */}
          <div className="h-10 w-px bg-slate-700/60 hidden xl:block" />

          {/* GRUPO 2: INVESTIMENTOS */}
          <div className="flex flex-col items-center">
            <span className="text-[10px] xl:text-[11px] uppercase font-bold tracking-wider text-amber-400 mb-1 flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-amber-400" /> Investimentos
            </span>
            <div className="flex items-center bg-slate-800/90 p-1 rounded-xl border border-amber-500/30 shadow-inner gap-1">
              {/* IMÓVEIS NA PLANTA */}
              <Link
                href="/lancamentos"
                className="px-3 xl:px-3.5 py-1.5 rounded-lg text-xs xl:text-sm font-bold text-amber-300 hover:text-white hover:bg-amber-600/80 transition-all flex items-center gap-1.5 active:scale-95 bg-amber-500/10"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>NA PLANTA</span>
              </Link>

              {/* LOTEAMENTOS */}
              <Link
                href="/loteamentos"
                className="px-3 xl:px-3.5 py-1.5 rounded-lg text-xs xl:text-sm font-bold text-slate-100 hover:text-white hover:bg-amber-600/80 transition-all flex items-center gap-1.5 active:scale-95"
              >
                <Trees className="w-3.5 h-3.5 text-emerald-400" />
                <span>LOTEAMENTOS</span>
              </Link>

              {/* IMÓVEIS DE LEILÃO */}
              <Link
                href="/leiloes"
                className="px-3 xl:px-3.5 py-1.5 rounded-lg text-xs xl:text-sm font-bold text-slate-100 hover:text-white hover:bg-purple-600/80 transition-all flex items-center gap-1.5 active:scale-95"
              >
                <Gavel className="w-3.5 h-3.5 text-purple-400" />
                <span>LEILÕES</span>
              </Link>
            </div>
          </div>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <Link
            href="/entrar"
            className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border border-blue-400/40 transition-all shadow-md active:scale-95 whitespace-nowrap"
          >
            <UserCheck className="w-4 h-4 text-blue-200" />
            <span>Área do Cliente</span>
          </Link>

          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 text-slate-200 hover:text-white hover:bg-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu de navegação"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile Drawer Overlay (fora do header para não sofrer clipping do backdrop-blur) */}
      {isMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[64px] bottom-0 z-[60] bg-slate-950/98 backdrop-blur-xl text-white flex flex-col justify-between p-5 animate-in slide-in-from-top duration-200 overflow-y-auto">
          <nav className="flex flex-col gap-4">
            {/* Área do Cliente */}
            <Link
              href="/entrar"
              onClick={closeMenu}
              className="flex items-center gap-3 p-3.5 bg-blue-900/40 border border-blue-500/40 text-blue-200 rounded-xl text-base font-semibold transition-colors"
            >
              <UserCheck className="w-5 h-5 text-blue-400" />
              <span>Área do Cliente (Locador & Locatário)</span>
            </Link>

            {/* Início */}
            <Link
              href="/"
              onClick={closeMenu}
              className="flex items-center gap-3 px-3 py-2 text-slate-300 hover:text-white transition-colors text-sm font-medium"
            >
              <Home className="w-4 h-4 text-slate-400" />
              <span>Página Inicial</span>
            </Link>

            {/* SEÇÃO 1: IMÓVEIS PARA VOCÊ */}
            <div className="space-y-2">
              <div className="text-[11px] uppercase font-bold tracking-wider text-slate-400 px-1">
                Imóveis para Você
              </div>
              <div className="grid grid-cols-1 gap-2">
                <Link
                  href="/comprar"
                  onClick={closeMenu}
                  className="flex items-center gap-3 p-3 bg-slate-900/80 border border-slate-800 rounded-xl text-slate-100 hover:bg-slate-800 transition-colors"
                >
                  <Tag className="w-5 h-5 text-blue-400" />
                  <div className="flex flex-col text-left">
                    <span className="font-bold text-sm">COMPRA</span>
                    <span className="text-xs text-slate-400">Casas, apartamentos e imóveis prontos</span>
                  </div>
                </Link>

                <Link
                  href="/anunciar"
                  onClick={closeMenu}
                  className="flex items-center justify-between p-3 bg-emerald-950/30 border border-emerald-500/30 rounded-xl text-emerald-100 hover:bg-emerald-900/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <PlusCircle className="w-5 h-5 text-emerald-400" />
                    <div className="flex flex-col text-left">
                      <span className="font-bold text-sm text-emerald-300">VENDA</span>
                      <span className="text-xs text-emerald-400">Anunciar seu imóvel com a Araújo</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-emerald-400" />
                </Link>

                <Link
                  href="/alugar"
                  onClick={closeMenu}
                  className="flex items-center gap-3 p-3 bg-slate-900/80 border border-slate-800 rounded-xl text-slate-100 hover:bg-slate-800 transition-colors"
                >
                  <Key className="w-5 h-5 text-blue-400" />
                  <div className="flex flex-col text-left">
                    <span className="font-bold text-sm">ALUGUEL</span>
                    <span className="text-xs text-slate-400">Locações residenciais e comerciais</span>
                  </div>
                </Link>
              </div>
            </div>

            {/* SEÇÃO 2: INVESTIMENTOS */}
            <div className="space-y-2">
              <div className="text-[11px] uppercase font-bold tracking-wider text-amber-400 px-1 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5 text-amber-400" /> Investimentos
              </div>
              <div className="grid grid-cols-1 gap-2">
                <Link
                  href="/lancamentos"
                  onClick={closeMenu}
                  className="flex items-center gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded-xl text-amber-100 hover:bg-amber-900/30 transition-colors"
                >
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <div className="flex flex-col text-left">
                    <span className="font-bold text-sm text-amber-300">IMÓVEIS NA PLANTA</span>
                    <span className="text-xs text-amber-400/90">Lançamentos de alta valorização</span>
                  </div>
                </Link>

                <Link
                  href="/loteamentos"
                  onClick={closeMenu}
                  className="flex items-center gap-3 p-3 bg-slate-900/80 border border-slate-800 rounded-xl text-slate-100 hover:bg-slate-800 transition-colors"
                >
                  <Trees className="w-5 h-5 text-emerald-400" />
                  <div className="flex flex-col text-left">
                    <span className="font-bold text-sm">LOTEAMENTOS</span>
                    <span className="text-xs text-slate-400">Lotes urbanos, condomínios e chácaras</span>
                  </div>
                </Link>

                <Link
                  href="/leiloes"
                  onClick={closeMenu}
                  className="flex items-center gap-3 p-3 bg-purple-950/20 border border-purple-500/30 rounded-xl text-purple-100 hover:bg-purple-900/30 transition-colors"
                >
                  <Gavel className="w-5 h-5 text-purple-400" />
                  <div className="flex flex-col text-left">
                    <span className="font-bold text-sm text-purple-300">IMÓVEIS DE LEILÃO</span>
                    <span className="text-xs text-purple-400/90">Assessoria jurídica em leilões judiciais e Caixa</span>
                  </div>
                </Link>
              </div>
            </div>

            {/* Links institucionais */}
            <div className="flex items-center justify-around pt-2 border-t border-slate-800/80 text-xs text-slate-400">
              <Link href="/sobre" onClick={closeMenu} className="hover:text-white flex items-center gap-1 py-1">
                <Info className="w-3.5 h-3.5" /> Sobre Nós
              </Link>
              <Link href="/contato" onClick={closeMenu} className="hover:text-white flex items-center gap-1 py-1">
                <PhoneCall className="w-3.5 h-3.5" /> Fale Conosco
              </Link>
            </div>
          </nav>

          <div className="pt-4 border-t border-slate-800 space-y-3">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 text-sm transition-colors shadow-lg active:scale-95"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
