export interface Property {
  id: string;
  code: string;
  title: string;
  type: 'Casa' | 'Apartamento' | 'Cobertura' | 'Terreno' | 'Comercial';
  transaction: 'comprar' | 'alugar' | 'lancamento';
  price: number;
  condoFee?: number;
  iptu?: number;
  city: string;
  neighborhood: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  suites: number;
  parkingSpots: number;
  vagasCarro?: number;
  vagasMoto?: number;
  area: number; // m²
  description: string;
  features: string[];
  images: string[];
  coverImage?: string;
  coverPhotoIndex?: number | null;
  coverUpdatedAt?: string;
  featured?: boolean;
  launch?: boolean;
  fichaId?: string;
  status: 'Disponível' | 'Reservado' | 'Vendido';
  qrCodeUrl?: string;
  publicUrl?: string;
}

const IMAGINARY_CODES = new Set([
  "ar-101",
  "ar-102",
  "ar-103",
  "ar-104",
  "ar-105",
  "ar-106",
  "ar-107",
  "ar-108",
]);

export function isImaginaryProperty(p?: Partial<Property> | null): boolean {
  if (!p) return true;
  const cleanCode = (p.code || "").toLowerCase().replace(/^#+/, "").trim();
  const cleanId = (p.id || "").toLowerCase().trim();
  if (IMAGINARY_CODES.has(cleanCode)) return true;
  for (const code of IMAGINARY_CODES) {
    if (cleanId.endsWith(`-${code}`) || cleanId === code) return true;
  }
  return false;
}

export const PROPERTIES_DATA: Property[] = [];

export const PROPERTY_TYPES = ["Todos", "Casa", "Apartamento", "Cobertura", "Terreno", "Comercial"];
export const CITIES = ["Todas", "Caratinga", "Ipatinga", "Manhuaçu"];
export const NEIGHBORHOODS = ["Todos", "Centro", "Limoeiro", "Das Graças", "Santa Zita", "Esplanada", "Belvedere"];

export const WHATSAPP_PHONE = "553330400919";
export const WHATSAPP_DISPLAY_PHONE = "+55 33 3040-0919";

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(value);
}

const DEFAULT_PROPERTY_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop";

/**
 * Retorna exatamente a foto marcada como "Capa" no CRM (com versionamento ?v= para invalidar cache).
 * Só utiliza images[0] caso nenhuma capa tenha sido marcada explicitamente.
 */
export function getPropertyCoverImage(property?: Partial<Property> | null): string {
  if (!property) return DEFAULT_PROPERTY_FALLBACK_IMAGE;

  const images = Array.isArray(property.images) ? property.images.filter(Boolean) : [];
  let chosen = "";

  if (typeof property.coverImage === "string" && property.coverImage.trim()) {
    chosen = property.coverImage.trim();
  } else if (
    typeof property.coverPhotoIndex === "number" &&
    Number.isInteger(property.coverPhotoIndex) &&
    property.coverPhotoIndex >= 0 &&
    property.coverPhotoIndex < images.length
  ) {
    chosen = images[property.coverPhotoIndex];
  } else if (images.length > 0) {
    chosen = images[0];
  } else {
    return DEFAULT_PROPERTY_FALLBACK_IMAGE;
  }

  if (!chosen || chosen.startsWith("data:")) return chosen || DEFAULT_PROPERTY_FALLBACK_IMAGE;

  const versionRaw = property.coverUpdatedAt;
  if (!versionRaw) return chosen;

  const parsedMs = Date.parse(String(versionRaw));
  const versionToken = !Number.isNaN(parsedMs) ? String(parsedMs) : String(versionRaw).replace(/[^a-zA-Z0-9_-]/g, "");
  if (!versionToken) return chosen;

  try {
    const parsedUrl = new URL(chosen);
    parsedUrl.searchParams.set("v", versionToken);
    return parsedUrl.toString();
  } catch {
    const sep = chosen.includes("?") ? "&" : "?";
    return `${chosen}${sep}v=${encodeURIComponent(versionToken)}`;
  }
}

export function getWhatsAppLink(message?: string): string {
  const defaultText = "Olá, Araújo Imóveis! Gostaria de falar com um corretor.";
  const encoded = encodeURIComponent(message || defaultText);
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`;
}

export function getPropertyWhatsAppLink(property: Property, selectedOptions?: Record<string, string>): string {
  const finalidade = property.transaction === 'alugar' ? 'aluguel' : property.transaction === 'lancamento' ? 'lançamento' : 'compra';
  const publicUrl = getPropertyPublicUrl(property);
  const optionsParts = selectedOptions
    ? Object.entries(selectedOptions)
        .filter(([, v]) => Boolean(v))
        .map(([k, v]) => `${k}: ${v}`)
        .join(' | ')
    : '';
  const optionsSnippet = optionsParts ? ` Opções selecionadas: ${optionsParts}.` : '';
  const text = `Olá Araújo Imóveis! Vi no site o imóvel tipo ${property.type} (${finalidade}) — ${property.title}, no bairro ${property.neighborhood} - ${property.city}, valor ${formatCurrency(property.price)} [Ref: #${property.code}].${optionsSnippet} Link: ${publicUrl}. Gostaria de mais informações!`;
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
}

export interface SiteLeadPayload {
  nome: string;
  telefone: string;
  origem: string;
  codigoImovel?: string;
  linkImovel?: string;
  tipoImovel?: string;
  valorAnunciado?: string;
  cidade?: string;
  bairro?: string;
  finalidade?: string;
  assunto?: string;
  opcoesSelecionadas?: Record<string, string>;
  mensagem?: string;
}

/**
 * Envia contexto estruturado de formulários efetivamente submetidos no site ao CRM Araújo Imóveis.
 * Não deve ser chamada em simples cliques de botões do WhatsApp.
 */
export async function sendSiteLeadToCrm(payload: SiteLeadPayload): Promise<boolean> {
  try {
    const res = await fetch(`${CRM_BASE_URL}/api/site-lead`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function getPropertyPublicUrl(property: Property): string {
  if (property.publicUrl) return property.publicUrl;
  return `https://www.araujoimoveiscaratinga.com.br/imoveis/${property.id}`;
}

export function getPropertyQrCodeUrl(property: Property, size: number = 260): string {
  if (property.qrCodeUrl && size === 260) return property.qrCodeUrl;
  const targetUrl = getPropertyPublicUrl(property);
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&margin=6&data=${encodeURIComponent(targetUrl)}`;
}

export const CRM_BASE_URL = process.env.NEXT_PUBLIC_CRM_URL || "https://crm.araujoimoveiscaratinga.com.br";
export const CLOUD_STORE_URL = "https://api.restful-api.dev/objects/ff808181a09d98f701a1f4330be964d4";

// Cache em memória do servidor Next.js com o último catálogo válido (evita exibir lista vazia em oscilações de rede)
let lastKnownGoodProperties: Property[] = [];

async function fetchJsonWithTimeout(url: string, timeoutMs = 6000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      method: "GET",
      cache: "no-store",
      signal: controller.signal,
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Busca exclusivamente os imóveis reais cadastrados e publicados via CRM em tempo real,
 * com retentativas automáticas, espelho de backup e proteção contra queda intermitente.
 */
export async function getLiveProperties(): Promise<Property[]> {
  let liveCrmProps: Property[] = [];

  // 1. Tenta carregar do endpoint oficial do CRM com até 3 tentativas rápidas
  for (let attempt = 1; attempt <= 3; attempt++) {
    const data = await fetchJsonWithTimeout(`${CRM_BASE_URL}/api/properties`, 6000);
    if (Array.isArray(data) && data.length > 0) {
      liveCrmProps = data;
      break;
    }
    if (attempt < 3) {
      await new Promise((r) => setTimeout(r, 350 * attempt));
    }
  }

  // 2. Se o CRM oscilou, consulta o espelho secundário na nuvem
  if (liveCrmProps.length === 0) {
    const cloudJson = await fetchJsonWithTimeout(CLOUD_STORE_URL, 5000);
    if (cloudJson?.data?.list && Array.isArray(cloudJson.data.list) && cloudJson.data.list.length > 0) {
      liveCrmProps = cloudJson.data.list;
    }
  }

  const cleaned = liveCrmProps.filter((p) => !isImaginaryProperty(p));
  if (cleaned.length > 0) {
    lastKnownGoodProperties = cleaned;
    return cleaned;
  }

  // 3. Fallback em memória do último catálogo válido (impede "Nenhum imóvel publicado" em falhas transitórias)
  if (lastKnownGoodProperties.length > 0) {
    return lastKnownGoodProperties;
  }

  return [];
}

/**
 * Busca um imóvel específico pelo ID ou Código (#VT-0001, VT-0001, etc.) vindo do CRM
 */
export async function getPropertyByIdOrCode(idOrCode: string): Promise<Property | undefined> {
  const all = await getLiveProperties();
  const search = (idOrCode || '').toLowerCase().replace(/^#+/, '').trim();
  return all.find(
    p => (p.id || '').toLowerCase() === search || 
         (p.code || '').toLowerCase().replace(/^#+/, '') === search ||
         (p.id || '').toLowerCase() === `imovel-${search}`
  );
}
