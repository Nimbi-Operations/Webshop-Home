// Productkaarten in de stijl Wonen (layout.card_style = 'wonen'), richting lookbook: een grote staande foto, daaronder
// klein de naam en de prijs en de kleuren als staaltjes (bolletjes). Aanwijzen met de muis toont de tweede foto (het
// product in de kamer); op een telefoon veeg je door de twee foto's. Geen knoppen en geen rand: het beeld draagt de kaart.
// WonenQuickAdd: "In mandje" vanuit een kamerbeeld of een kamerlijst, zonder naar het product te gaan. Eén uitvoering:
// direct erin; meer uitvoeringen: eerst kiezen (keuzelijst), of naar het product als dat handiger is.
// Opmaak: front/wonenCss.js.

import { winkelWoord } from './shopTexts';
import React, { useContext, useState } from 'react';
import { tNL } from '../../../i18n/tNL';
import { ShopLook, secondImage, productImg, colorDot } from './proKit';
import { srcSetOf, sizedSrc, orderable, wnDot } from './wonenKit';
import { productPath } from '../productPath';
import { productAlt } from '../legal/a11y';

const SIZES = '(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw';

export function WonenCard({ p, i = 0, go, onPick = null, root = '', money, shape = null, sizes = SIZES }) {
  const img = productImg(p.image);
  const img2 = secondImage(p);
  const to = productPath(p);
  const sale = !!(p.list_price && Number(p.list_price) > Number(p.price || 0));
  const colors = [...new Set((p.colors || []).filter(Boolean))];
  const dots = colors.map((c) => ({ c, d: wnDot(c, colorDot) })).filter((x) => x.d);
  const out = p.in_stock === false;
  const isNew = (p.badges || []).some((b) => b?.kind === 'new');
  const tag = out ? tNL("Uitverkocht") : sale || p.has_sale ? tNL("Sale") : isNew ? tNL("Nieuw") : null;
  return (
    <a href={`${root}${to}`} className="shop-wn-card" data-shape={shape || undefined}
      onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); if (onPick) onPick(p, i); go(to); }}>
      <span className="shop-wn-card-media" data-two={img2 ? '1' : '0'}>
        {img && <img className="shop-wn-card-img1" src={sizedSrc(img, 640)} srcSet={srcSetOf(img)} sizes={sizes} width="800" height="1000" alt={productAlt(p)} loading="lazy" decoding="async" />}
        {img2 && <img className="shop-wn-card-img2" src={sizedSrc(img2, 640)} srcSet={srcSetOf(img2)} sizes={sizes} width="800" height="1000" alt="" loading="lazy" decoding="async" />}
        {tag && <span className="shop-wn-tag" data-kind={out ? 'out' : sale || p.has_sale ? 'sale' : 'new'}>{tag}</span>}
      </span>
      <span className="shop-wn-card-body">
        <span className="shop-wn-card-title">{p.title}</span>
        <span className={`shop-wn-card-price${sale ? ' shop-wn-price--sale' : ''}`}>
          {Number(p.price_max) > Number(p.price) + 0.004 && <span className="shop-wn-from">{tNL("vanaf")} </span>}
          {money(p.price)}
          {sale && <s className="shop-wn-old"><span className="shop-sr-only">{tNL("Oude prijs")} </span>{money(p.list_price)}</s>}
        </span>
        {dots.length > 1 && (
          <span className="shop-wn-dots" role="img" aria-label={colors.join(', ')}>
            {dots.slice(0, 5).map((x) => <i key={x.c} data-kleur="" style={{ background: x.d }} />)}
            {dots.length > 5 && <small>+{dots.length - 5}</small>}
          </span>
        )}
      </span>
    </a>
  );
}

/** Rooster met Wonen-kaarten (zelfde props als ProductGrid in ShopPage): 2 kolommen op een telefoon, anders 3. */
export function WonenProductGrid({ items, go, onPick = null }) {
  const { root = '', money } = useContext(ShopLook);
  return (
    <div className="shop-wn-grid">
      {(items || []).map((p, i) => <WonenCard key={p.ref} p={p} i={i} go={go} onPick={onPick} root={root} money={money} />)}
    </div>
  );
}

/**
 * Asymmetrisch raster (homepage): de eerste kaart groot, dan vier kleine, dan twee brede. Geen carrousel.
 * Werkt met elk aantal; na zeven begint het patroon opnieuw.
 */
const SHAPES = ['big', null, null, null, null, 'wide', 'wide'];
export function WonenMasonry({ items, go }) {
  const { root = '', money } = useContext(ShopLook);
  return (
    <div className="shop-wn-masonry">
      {(items || []).map((p, i) => {
        const shape = SHAPES[i % SHAPES.length];
        return <WonenCard key={p.ref} p={p} i={i} go={go} root={root} money={money} shape={shape}
          sizes={shape === 'big' ? '(max-width: 700px) 100vw, 50vw' : shape === 'wide' ? '(max-width: 700px) 100vw, 50vw' : '(max-width: 700px) 50vw, 25vw'} />;
      })}
    </div>
  );
}

/**
 * "In mandje" bij een product uit een lijst of kamerbeeld. detail = het volledige product (met variants) als dat er
 * al is; anders haalt de knop het op bij de eerste klik. Meer dan één bestelbare uitvoering: keuzelijst, dan erin.
 */
export function WonenQuickAdd({ api, p, detail: given = null, go, compact = false }) {
  const look = useContext(ShopLook);
  const [detail, setDetail] = useState(given);
  const [sku, setSku] = useState('');
  const [state, setState] = useState(null); // null | 'busy' | 'done' | 'choose' | fout
  const d = given || detail;
  const options = d ? orderable(d) : [];
  const label = (v) => [v.size, v.color].filter(Boolean).join(', ') || tNL("Standaard");
  const put = async (v) => {
    if (!look.addToCart) { go(productPath(p)); return; }
    setState('busy');
    try { await look.addToCart({ ref: d.ref || p.ref, sku_ref: v.sku_ref, quantity: 1 }); setState('done'); } catch (e) { setState(e.message || tNL("Dat lukte niet.")); }
  };
  const click = async () => {
    let full = d;
    if (!full) {
      setState('busy');
      try { full = await api(`/products/${encodeURIComponent(p.ref)}`); setDetail(full); } catch { setState(null); go(productPath(p)); return; }
    }
    const list = orderable(full);
    if (!list.length) { setState(null); go(productPath(p)); return; }
    if (list.length === 1) { await put(list[0]); return; }
    const chosen = list.find((v) => v.sku_ref === sku);
    if (chosen) { await put(chosen); return; }
    setState('choose');
  };
  if (state === 'done') {
    return (
      <p className="shop-wn-added" role="status">
        {tNL("In je mandje.")} <a href={`${look.root || ''}/winkelwagen`} onClick={(e) => { e.preventDefault(); go('/winkelwagen'); }}>{tNL("Naar mandje")}</a>
      </p>
    );
  }
  return (
    <div className="shop-wn-quick" data-compact={compact ? '1' : '0'}>
      {(state === 'choose' || (given && options.length > 1)) && (
        <select aria-label={tNL("Uitvoering")} value={sku} onChange={(e) => setSku(e.target.value)}>
          <option value="">{tNL("Kies een uitvoering")}</option>
          {options.map((v) => <option key={v.sku_ref} value={v.sku_ref}>{label(v)}{look.money ? `, ${look.money(v.price)}` : ''}</option>)}
        </select>
      )}
      <button type="button" className="shop-wn-quick-btn" disabled={state === 'busy' || (state === 'choose' && !sku)} onClick={click}>
        {state === 'busy' ? tNL("Bezig…") : winkelWoord("In mandje")}
      </button>
      {state && !['busy', 'choose'].includes(state) && <p className="shop-wn-quick-err" role="alert">{state}</p>}
    </div>
  );
}
