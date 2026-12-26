// Stijl Wonen (layout header/card_style/product_page/category_header/footer = 'wonen'): pure hulpjes voor de
// productkaart, de productpagina (maten in beeld, feitenlijst, levertijd) en de secties per ruimte.
// Geen API-verzoeken, geen DOM: los te testen (wonenKit.test.js). Opmaak: front/wonenCss.js.

import { tNL, tNLt } from '../../../i18n/tNL';

/** Gebruikt het thema iets van de stijl Wonen? (CSS en secties alleen dan.) */
export const usesWonen = (layout = {}) => ['header', 'card_style', 'product_page', 'category_header', 'footer'].some((k) => layout?.[k] === 'wonen');

const num = (s) => { const n = Number(String(s).replace(',', '.')); return Number.isFinite(n) && n > 0 ? n : null; };
/**
 * Afmetingen uit een kenmerk lezen: "B 210 x D 90 x H 80 cm", "Ø 40 x H 52 cm", "160 x 230 cm", "45 x 45 cm".
 * Geeft { w, d, h, diameter, unit } (getallen in de eenheid van de tekst) of null als er niets bruikbaars staat.
 */
export function parseDimensions(text) {
  const t = String(text || '').replace(/\s+/g, ' ').trim();
  if (!t) return null;
  const unit = /\bmm\b/i.test(t) ? 'mm' : /\bm\b/i.test(t) && !/\bcm\b/i.test(t) ? 'm' : 'cm';
  const out = { w: null, d: null, h: null, diameter: null, unit };
  const labelled = [...t.matchAll(/(Ø|[BbDdHhLl])\s*:?\s*(\d+(?:[.,]\d+)?)/g)];
  if (labelled.length) {
    for (const [, k, v] of labelled) {
      const n = num(v);
      if (k === 'Ø') out.diameter = n;
      else if (/[Bb]/.test(k)) out.w = n;
      else if (/[Ll]/.test(k)) out.w = out.w ?? n;
      else if (/[Dd]/.test(k)) out.d = n;
      else if (/[Hh]/.test(k)) out.h = n;
    }
  } else {
    const plain = [...t.matchAll(/(\d+(?:[.,]\d+)?)/g)].map((m) => num(m[1])).filter(Boolean);
    if (plain.length === 2) { [out.w, out.d] = plain; }
    else if (plain.length >= 3) { [out.w, out.d, out.h] = plain; }
    else return null;
  }
  if (!out.w && !out.d && !out.h && !out.diameter) return null;
  return out;
}

/** Een maat als tekst: 210 → "210 cm", 2.5 → "2,5 cm". */
export const sizeLabel = (n, unit = 'cm') => (n == null ? '' : `${String(n).replace('.', ',')} ${unit}`);

/** Kenmerk zoeken zonder op hoofdletters te letten ("Ruimte" en "ruimte" zijn hetzelfde). */
export function attrOf(attrs, name) {
  const want = String(name).toLowerCase();
  const hit = Object.entries(attrs || {}).find(([k]) => String(k).toLowerCase().split(/[.:/]/).pop().trim() === want);
  const v = hit ? hit[1] : null;
  return v == null || v === '' || typeof v === 'object' ? null : String(v);
}

/** Levertijd van een product: de tekst uit de feed ("6 tot 8 weken") of de levertijd van de winkel. */
export function leadTime(p) {
  const lt = p?.lead_times && typeof p.lead_times === 'object' ? (p.lead_times['*'] || Object.values(p.lead_times)[0]) : null;
  return typeof lt === 'string' && lt.trim() ? lt.trim() : null;
}
/** Lange levertijd (weken): dan geen bezorgdatum noemen die van de pakketdienst komt. */
export const isMadeToOrder = (lt) => /wee?k|maand/i.test(String(lt || ''));

/**
 * Korte regel onder een productkaart: kleuren en uitvoeringen. "3 kleuren", "2,5-zits en 3-zits", "4 maten".
 * Een enkele "Standaard" telt niet.
 */
export function cardFacts(p) {
  const out = [];
  const colors = [...new Set((p?.colors || []).filter(Boolean))];
  if (colors.length > 1) out.push(tNLt`${colors.length} kleuren`);
  const sizes = [...new Set((p?.sizes || []).map((s) => String(s || '').trim()).filter((s) => s && !/^standaard$/i.test(s)))];
  if (sizes.length === 2) out.push(tNLt`${sizes[0]} en ${sizes[1]}`);
  else if (sizes.length > 2) out.push(tNLt`${sizes.length} maten`);
  else if (sizes.length === 1 && sizes[0].length <= 18) out.push(sizes[0]);
  return out;
}

/** Laatste deel van een categoriepad: "Zitten > Banken" → "Banken". */
export const lastCategory = (path) => String(path || '').split('>').map((x) => x.trim()).filter(Boolean).pop() || '';

/**
 * Link van een ruimtetegel naar de producten met dat kenmerk: { key, value } uit "/producten?kenmerk=ruimte=Woonkamer".
 * Andere links → null.
 */
export function roomFromLink(link) {
  const v = link?.type === 'url' ? String(link.value || '') : '';
  const m = v.match(/[?&]kenmerk=([^&]+)/);
  if (!m) return null;
  let raw;
  try { raw = decodeURIComponent(m[1]); } catch { return null; }
  const i = raw.indexOf('=');
  if (i < 1) return null;
  return { key: raw.slice(0, i), value: raw.slice(i + 1) };
}

/** Voorraadregel op de productpagina. */
export function stockLine(variant, anyStock, preorder) {
  if (!variant) return anyStock ? tNL("Op voorraad") : preorder ? tNL("Vooruitbestellen") : tNL("Uitverkocht");
  if (!variant.in_stock) return preorder ? tNL("Vooruitbestellen") : tNL("Uitverkocht");
  if (variant.stock != null && variant.stock <= 3) return tNLt`Nog ${variant.stock} op voorraad`;
  return tNL("Op voorraad");
}

/**
 * Foto's uit de eigen bestanden (/api/files/<sleutel>) hebben verkleinde varianten op /api/beeld/<breedte>/<sleutel>
 * (webp). sizedSrc: één variant; srcSetOf: de reeks voor srcset, de browser kiest zelf.
 * Andere adressen (bv. een CDN van de feed) blijven zoals ze zijn.
 */
const WIDTHS = [320, 480, 640, 960, 1280, 1920];
const OWN = /^(.*?)\/api\/files\/([^?#]+)$/;
export function sizedSrc(url, w) {
  const m = OWN.exec(String(url || ''));
  return m ? `/api/beeld/${w}/${m[2]}` : (url || undefined);
}
export function srcSetOf(url, max = 1920) {
  if (!OWN.test(String(url || ''))) return undefined;
  return WIDTHS.filter((w) => w <= max).map((w) => `${sizedSrc(url, w)} ${w}w`).join(', ');
}

/** Levertijd van de gekozen uitvoering (eigen levertijd per artikel), anders die van het product. */
export function variantLead(p, variant) {
  const own = variant?.sku_ref && p?.lead_times && typeof p.lead_times === 'object' ? p.lead_times[variant.sku_ref] : null;
  return typeof own === 'string' && own.trim() ? own.trim() : leadTime(p);
}

/** Uitvoeringen die je nu kunt bestellen. */
export const orderable = (p) => (p?.variants || []).filter((v) => v && v.in_stock);

/** Heeft een product uit een lijst maar één uitvoering (dan kan "In mandje" direct, zonder keuze)? */
export function singleChoice(p) {
  const sizes = new Set((p?.sizes || []).filter(Boolean));
  const colors = new Set((p?.colors || []).filter(Boolean));
  return sizes.size <= 1 && colors.size <= 1;
}

/** Stip op een kamerbeeld: aan welke kant komt het kaartje (rechts van de stip, of links als de stip rechts staat). */
export const hotspotSide = (x) => (Number(x) > 58 ? 'left' : 'right');

/**
 * Ref van het stalenproduct bij een product: het kenmerk Stalen noemt het product-id van de stalenset uit dezelfde
 * feed ("wn-stalen-stof"); de ref is dan "<feed>~<id>", net als die van het product zelf.
 */
export function sampleRef(p) {
  const id = String(attrOf(p?.attributes, 'stalen') || '').trim();
  const feed = String(p?.ref || '').split('~')[0];
  if (!id || !feed || !/^[\w.-]+$/.test(id)) return null;
  return `${feed}~${id}`;
}

/**
 * Kleur van een staaltje (bolletje) bij kleur- en materiaalnamen uit interieur: eerst de hele naam, dan het eerste
 * woord dat we kennen ("Beige met roest" = beige), anders de gewone kleurenlijst (proKit colorDot). Onbekend = null.
 */
const WN_DOT = {
  naturel: '#d9c7a7', zand: '#d8c3a0', 'gebroken wit': '#f1ece2', wit: '#ffffff', zwart: '#1d1d1b', antraciet: '#3a3d40', grijs: '#9a9a96',
  walnoot: '#5c3b26', noot: '#7a5236', oker: '#c28a2c', petrol: '#1f5560', cognac: '#9a5a2b', eiken: '#b88b5a', 'donker eiken': '#6b4a30',
  'donker geolied': '#5a3e2b', gebleekt: '#e5dccb', teak: '#9b6a3b', koper: '#b87333', messing: '#b5a04a', goud: '#c9a646', crème: '#f1e6cf',
  creme: '#f1e6cf', room: '#f3ead8', salie: '#a3b09a', grijsgroen: '#8f9a8a', olijf: '#6b6b3a', helder: '#e6eef0', donkerbruin: '#4a3326',
  beige: '#d9c8ad', roest: '#9a4a2a', blos: '#e4b5a8', perzik: '#f0bfa0', mist: '#c9cdd0', linnen: '#d8ccb6', terracotta: '#b35a3c',
};
export function wnDot(name, fallback = () => null) {
  const n = String(name || '').trim().toLowerCase();
  if (!n) return null;
  if (WN_DOT[n]) return WN_DOT[n];
  const word = n.split(/[\s/-]+/).find((w) => WN_DOT[w]);
  return word ? WN_DOT[word] : fallback(name);
}

/** Naam van de keuze op de productpagina. */
export const keuzeNaam = () => tNL("Uitvoering");
