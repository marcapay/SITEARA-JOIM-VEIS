"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Bed, Bath, Car, Maximize2, MessageCircle } from "lucide-react";
import { Property, formatCurrency, getPropertyWhatsAppLink, getPropertyQrCodeUrl, getPropertyCoverImage } from "@/data/properties";
import { QrCodeModal } from "./QrCodeModal";

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const [isQrOpen, setIsQrOpen] = useState(false);
  const isRent = property.transaction === 'alugar';
  const isLaunch = property.transaction === 'lancamento';
  const coverSrc = getPropertyCoverImage(property);

  return (
    <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex flex-col group h-full">
      {/* Image Container */}
      <div className="relative h-56 sm:h-64 w-full bg-slate-200 overflow-hidden">
        <Link href={`/imoveis/${property.id}`} className="block w-full h-full">
          <Image
            src={coverSrc}
            alt={property.title}
            fill
            unoptimized={typeof coverSrc === 'string' && coverSrc.startsWith('data:')}
            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </Link>
        
        {/* Transaction Badge */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          <span className={`px-3 py-1 text-xs font-bold rounded-full shadow-md backdrop-blur-md ${
            isLaunch 
              ? 'bg-amber-500 text-white' 
              : isRent 
                ? 'bg-emerald-600 text-white' 
                : 'bg-blue-700 text-white'
          }`}>
            {isLaunch ? 'LANÇAMENTO' : isRent ? 'ALUGUEL' : 'VENDA'}
          </span>
          <span className="bg-slate-900/80 backdrop-blur-md text-white text-xs font-mono px-2.5 py-1 rounded-full shadow-md">
            #{property.code}
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Header with Title/Location and QR Code Button */}
        <div className="flex items-start justify-between gap-2.5 mb-3">
          <div className="flex-1 min-w-0">
            {/* Location */}
            <p className="text-slate-500 text-xs sm:text-sm font-medium flex items-center gap-1.5 mb-1 line-clamp-1">
              <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
              <span>{property.neighborhood}, {property.city}</span>
            </p>

            {/* Title */}
            <h3 className="font-bold text-slate-900 text-base sm:text-lg line-clamp-2 group-hover:text-blue-700 transition-colors leading-snug">
              <Link href={`/imoveis/${property.id}`}>
                {property.title}
              </Link>
            </h3>
          </div>

          {/* QR Code Quick Button (conforme demarcação no catálogo) */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsQrOpen(true);
            }}
            className="p-1.5 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-400 rounded-xl transition-all shadow-xs flex flex-col items-center justify-center shrink-0 group/qr active:scale-95 cursor-pointer"
            title="Escanear ou Baixar QR Code deste Imóvel"
            aria-label="Abrir QR Code do Imóvel"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={getPropertyQrCodeUrl(property, 80)}
              alt="QR Code"
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain rounded"
            />
            <span className="text-[8px] sm:text-[9px] font-black text-slate-600 group-hover/qr:text-blue-600 tracking-tighter mt-0.5">
              QR CODE
            </span>
          </button>
        </div>

        {/* Property Features Badges */}
        <div className="grid grid-cols-4 gap-1 sm:gap-2 bg-slate-50 p-2.5 rounded-xl text-slate-700 text-xs sm:text-sm mb-4">
          {property.bedrooms > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 text-center" title="Quartos">
              <Bed className="w-4 h-4 text-slate-500" />
              <span className="font-semibold">{property.bedrooms} <span className="hidden sm:inline font-normal text-slate-500">qts</span></span>
            </div>
          )}
          {property.bathrooms > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 text-center" title="Banheiros">
              <Bath className="w-4 h-4 text-slate-500" />
              <span className="font-semibold">{property.bathrooms} <span className="hidden sm:inline font-normal text-slate-500">ban</span></span>
            </div>
          )}
          {(property.parkingSpots > 0 || (property.vagasCarro || 0) > 0 || (property.vagasMoto || 0) > 0) && (() => {
            const carros = Number(property.vagasCarro) || 0;
            const motos = Number(property.vagasMoto) || 0;
            const hasSplit = property.vagasCarro !== undefined || property.vagasMoto !== undefined;
            const parts: string[] = [];
            if (hasSplit) {
              if (carros > 0) parts.push(`${carros} ${carros === 1 ? 'carro' : 'carros'}`);
              if (motos > 0) parts.push(`${motos} ${motos === 1 ? 'moto' : 'motos'}`);
            }
            const label = parts.length > 0 ? parts.join(' • ') : `${property.parkingSpots} ${property.parkingSpots === 1 ? 'vaga' : 'vagas'}`;
            return (
              <div className="flex flex-col sm:flex-row items-center justify-center gap-1 text-center" title={`Garagem: ${label}`}>
                <Car className="w-4 h-4 text-slate-500 shrink-0" />
                <span className="font-semibold text-[11px] sm:text-xs leading-tight">{label}</span>
              </div>
            );
          })()}
          {property.area > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-1 text-center" title="Área Total">
              <Maximize2 className="w-4 h-4 text-slate-500" />
              <span className="font-semibold">{property.area}m²</span>
            </div>
          )}
        </div>

        {/* Price & Action Buttons */}
        <div className="mt-auto pt-3 border-t border-slate-100 flex flex-col gap-3">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-xs text-slate-400 block font-medium">
                {isRent ? 'Aluguel mensal' : 'Valor'}
              </span>
              <span className="text-xl sm:text-2xl font-black text-slate-900">
                {formatCurrency(property.price)}
                {isRent && <span className="text-xs font-normal text-slate-500">/mês</span>}
              </span>
            </div>

            <Link
              href={`/imoveis/${property.id}`}
              className="text-blue-600 hover:text-blue-800 text-xs sm:text-sm font-semibold underline underline-offset-4"
            >
              Ver detalhes
            </Link>
          </div>

          {/* Quick WhatsApp CTA Button */}
          <a
            href={getPropertyWhatsAppLink(property)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 text-sm transition-colors shadow-sm active:scale-[0.98] min-h-[44px]"
            aria-label={`Conversar no WhatsApp sobre ${property.title}`}
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Falar no WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Modal de QR Code do Imóvel */}
      <QrCodeModal
        property={property}
        isOpen={isQrOpen}
        onClose={() => setIsQrOpen(false)}
      />
    </article>
  );
}
