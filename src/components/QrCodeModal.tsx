"use client";

import { useState } from "react";
import { Property, formatCurrency, getPropertyPublicUrl, getPropertyQrCodeUrl, getPropertyWhatsAppLink } from "@/data/properties";
import { X, Copy, Check, Download, MessageCircle, ExternalLink, QrCode } from "lucide-react";

interface QrCodeModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

export function QrCodeModal({ property, isOpen, onClose }: QrCodeModalProps) {
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  if (!isOpen || !property) return null;

  const publicUrl = getPropertyPublicUrl(property);
  const qrCodeUrl = getPropertyQrCodeUrl(property, 340);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
      const input = document.createElement("input");
      input.value = publicUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleDownloadQr = async () => {
    setIsDownloading(true);
    try {
      const res = await fetch(qrCodeUrl);
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `QRCode_AraujoImoveis_${property.code || property.id}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch {
      window.open(qrCodeUrl, "_blank");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-100 flex flex-col relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-10 h-10 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
            <QrCode className="w-5 h-5" />
          </div>
          <div className="text-left">
            <h3 className="font-extrabold text-slate-900 text-lg leading-tight">
              QR Code do Imóvel
            </h3>
            <span className="text-xs text-blue-600 font-mono font-bold">
              #{property.code} • {property.transaction === "alugar" ? "Locação" : property.transaction === "lancamento" ? "Lançamento" : "Venda"}
            </span>
          </div>
        </div>

        {/* Property Brief */}
        <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 mb-5 text-left">
          <p className="font-bold text-slate-800 text-sm line-clamp-1">
            {property.title}
          </p>
          <div className="flex items-center justify-between mt-1 text-xs text-slate-500">
            <span>{property.neighborhood}, {property.city}</span>
            <span className="font-extrabold text-slate-900 text-sm">
              {formatCurrency(property.price)}
              {property.transaction === "alugar" && <span className="font-normal text-xs text-slate-500">/mês</span>}
            </span>
          </div>
        </div>

        {/* QR Code Container with Frame Accents */}
        <div className="relative p-4 bg-white rounded-2xl border-2 border-slate-100 shadow-inner mx-auto mb-4 flex items-center justify-center">
          {/* Corner Guides */}
          <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-blue-600 rounded-tl" />
          <div className="absolute top-2 right-2 w-3.5 h-3.5 border-t-2 border-r-2 border-blue-600 rounded-tr" />
          <div className="absolute bottom-2 left-2 w-3.5 h-3.5 border-b-2 border-l-2 border-blue-600 rounded-bl" />
          <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-blue-600 rounded-br" />

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={qrCodeUrl}
            alt={`QR Code para o imóvel #${property.code}`}
            className="w-52 h-52 object-contain"
          />
        </div>

        {/* Explanation */}
        <p className="text-xs text-slate-600 text-center mb-4 px-2 leading-relaxed">
          Aponte a câmera do celular para este QR Code para abrir a ficha completa do imóvel ou compartilhe com seus clientes e interessados.
        </p>

        {/* Link Field with Copy */}
        <div className="flex items-center bg-slate-100 p-1.5 rounded-xl border border-slate-200 mb-4 gap-2">
          <input
            type="text"
            readOnly
            value={publicUrl}
            className="bg-transparent text-xs text-slate-600 px-2 flex-1 outline-none font-mono truncate select-all"
          />
          <button
            onClick={handleCopyLink}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 shrink-0 ${
              copied
                ? "bg-emerald-600 text-white"
                : "bg-white hover:bg-slate-200 text-slate-700 shadow-xs border border-slate-200"
            }`}
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? "Copiado!" : "Copiar"}</span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={handleDownloadQr}
            disabled={isDownloading}
            className="py-2.5 px-3 bg-slate-900 hover:bg-slate-800 active:scale-95 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm"
          >
            <Download className="w-4 h-4 text-blue-400" />
            <span>{isDownloading ? "Baixando..." : "Baixar QR (PNG)"}</span>
          </button>

          <a
            href={getPropertyWhatsAppLink(property)}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-sm"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>WhatsApp</span>
          </a>
        </div>

        <a
          href={publicUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 text-center text-xs text-blue-600 hover:text-blue-800 font-semibold inline-flex items-center justify-center gap-1"
        >
          <span>Abrir página pública do imóvel</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
