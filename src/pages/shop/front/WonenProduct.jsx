// Productpagina in de stijl Wonen (layout.product_page = 'wonen'), richting lookbook. Alleen de weergave: staat en
// handelingen komen uit Product in ShopPage (zoals bij ProProduct), zodat varianten, voorbestellen, personalisatie,
// snel afrekenen, verlanglijst, vergelijken, vragen, reviews en aanbevelingen gewoon werken.
// Links een grote galerij die je doorscrolt (op een telefoon opzij vegen) met daaronder over het product, de maten,
// materiaal en onderhoud, levering en montage. Rechts een vast paneel: naam, prijs, kleuren als staaltjes, de
// uitvoering met de levertijd van dat stuk, de maattekening, In mandje en stalen bestellen (kenmerk Stalen).
// Daaronder "In deze kamer": andere producten uit dezelfde ruimte, elk met In mandje.

import React, { useContext, useState } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { ProductExtras, Reviews, Questions, WidgetRows, MerchantScore } from '../ShopWidgets';
import { ProductVideo, VideoThumb, videoMode, SizeChart, Personalisation, PreorderNotice, swatchColor } from '../checkout/ProductPlus';
import { BuyNowButton, ExpressPayButtons } from '../checkout/ExpressButtons';
import { StoreAvailability } from '../omni/OmniStorefront';
import { ProductQuestionLink } from '../service/ShopService';
import { CmsBlocks, BrandTeaser } from './CmsViews';
import { ShopLook } from './proKit';
import { toonPrijs } from './geld';
import { shownAttributes, attrLabel, attrValue } from './ProProduct';
import { merchantHidden } from '../merchantVisibility';
import { ColorwayChoice } from './ColorwayChoice';
import { tShop, winkelWoord, inZin } from './shopTexts';
import { deliveryText as estimateText, returnCheckText } from '../levering';
import { productAlt, useSchuifFocus } from '../legal/a11y';
import { ReportLink } from '../legal/LegalPages';
import UgcGallery from './UgcGallery';
import ProductSafety from './ProductSafety';
import { parseDimensions, sizeLabel, attrOf, isMadeToOrder, stockLine, variantLead, srcSetOf, sizedSrc, sampleRef, singleChoice, wnDot } from './wonenKit';
import { WonenCard, WonenQuickAdd } from './WonenCards';
import { useLoad } from './storeData';
import { nieuw } from './vorm'; // vorige of nieuwe vorm van de winkel

const enc = encodeURIComponent;
function nav(go, to) { return (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); go(to); }; }

/**
 * Lijntekening van de maten: vooraanzicht (breedte x hoogte) met de diepte schuin erachter, of een ronde vorm
 * bij een diameter. Alleen getallen uit het kenmerk; zonder bruikbare maten tekent hij niets.
 */
export function DimensionDrawing({ dims, seat = null }) {
  if (!dims) return null;
  const u = dims.unit;
  const W = 360; const H = 230; const pad = 46;
  if (dims.diameter) {
    const d = dims.diameter; const h = dims.h;
    const s = Math.min((W - pad * 2) / d, h ? (H - pad * 2) / (h + d * 0.25) : 99);
    const rx = (d * s) / 2; const ry = rx * 0.25; const hh = h ? h * s : 0;
    const cx = W / 2; const top = (H - hh - ry * 2) / 2 + ry;
    return (
      <svg className="shop-wn-dims" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={[tNLt`Diameter ${sizeLabel(d, u)}`, h ? tNLt`hoogte ${sizeLabel(h, u)}` : null].filter(Boolean).join(', ')}>
        <ellipse cx={cx} cy={top} rx={rx} ry={ry} className="shop-wn-dims-shape" />
        {h ? <><path d={`M${cx - rx} ${top} V${top + hh} A${rx} ${ry} 0 0 0 ${cx + rx} ${top + hh} V${top}`} className="shop-wn-dims-shape" />
          <line x1={cx + rx + 16} y1={top} x2={cx + rx + 16} y2={top + hh} className="shop-wn-dims-line" />
          <text x={cx + rx + 24} y={top + hh / 2} className="shop-wn-dims-text" dominantBaseline="middle">{sizeLabel(h, u)}</text></> : null}
        <line x1={cx - rx} y1={top + hh + ry + 18} x2={cx + rx} y2={top + hh + ry + 18} className="shop-wn-dims-line" />
        <text x={cx} y={top + hh + ry + 36} className="shop-wn-dims-text" textAnchor="middle">Ø {sizeLabel(d, u)}</text>
      </svg>
    );
  }
  const w = dims.w || dims.d; const h = dims.h; const dp = dims.h ? dims.d : null;
  if (!w) return null;
  // Zonder hoogte (kleed, plaid): bovenaanzicht van breedte x diepte.
  const flatH = h || dims.d || w * 0.6;
  const k = dp ? 0.45 : 0; // schuine diepte (cavalier-projectie, halve lengte)
  const s = Math.min((W - pad * 2) / (w + (dp || 0) * k * 0.7), (H - pad * 2) / (flatH + (dp || 0) * k * 0.7));
  const fw = w * s; const fh = flatH * s; const ox = dp ? dp * s * k * 0.7 : 0;
  const x0 = (W - fw - ox) / 2; const y0 = (H - fh - ox) / 2 + ox;
  const seatY = seat && h ? y0 + fh - Math.min(seat, h) * s : null;
  return (
    <svg className="shop-wn-dims" viewBox={`0 0 ${W} ${H}`} role="img"
      aria-label={[tNLt`Breedte ${sizeLabel(w, u)}`, dp ? tNLt`diepte ${sizeLabel(dp, u)}` : (!h && dims.d ? tNLt`lengte ${sizeLabel(dims.d, u)}` : null), h ? tNLt`hoogte ${sizeLabel(h, u)}` : null].filter(Boolean).join(', ')}>
      {dp ? <path d={`M${x0} ${y0} L${x0 + ox} ${y0 - ox} H${x0 + fw + ox} V${y0 + fh - ox} L${x0 + fw} ${y0 + fh}`} className="shop-wn-dims-shape shop-wn-dims-back" /> : null}
      {dp ? <line x1={x0 + fw} y1={y0} x2={x0 + fw + ox} y2={y0 - ox} className="shop-wn-dims-shape shop-wn-dims-back" /> : null}
      <rect x={x0} y={y0} width={fw} height={fh} className="shop-wn-dims-shape" />
      {seatY != null && <line x1={x0} y1={seatY} x2={x0 + fw} y2={seatY} className="shop-wn-dims-seat" />}
      <line x1={x0} y1={y0 + fh + 16} x2={x0 + fw} y2={y0 + fh + 16} className="shop-wn-dims-line" />
      <text x={x0 + fw / 2} y={y0 + fh + 34} className="shop-wn-dims-text" textAnchor="middle">{sizeLabel(w, u)}</text>
      {(h || dims.d) && <>
        <line x1={x0 - 16} y1={y0} x2={x0 - 16} y2={y0 + fh} className="shop-wn-dims-line" />
        <text x={x0 - 24} y={y0 + fh / 2} className="shop-wn-dims-text" textAnchor="end" dominantBaseline="middle">{sizeLabel(h || dims.d, u)}</text>
      </>}
      {dp ? <text x={x0 + fw + ox / 2 + (nieuw() ? 18 : 10)} y={y0 - ox / 2 - 4} className="shop-wn-dims-text">{sizeLabel(dp, u)}</text> : null}
    </svg>
  );
}

const FACT_KEYS = ['afmetingen', 'zithoogte', 'materiaal', 'ruimte'];
const CARE_KEYS = ['materiaal', 'onderhoud', 'vaatwasser', 'herkomst'];
const DELIVERY_KEYS = ['montage', 'gewicht'];
const HIDDEN_KEYS = ['stalen', 'materiaalsoort', 'breedte'];
const keyOf = (k) => String(k).toLowerCase().split(/[.:/]/).pop().trim();

/** "In deze kamer": andere producten uit dezelfde ruimte (kenmerk ruimte), elk met In mandje. */
function RoomSet({ api, p, room, go }) {
  const { root = '', money } = useContext(ShopLook);
  const url = room ? `/products?limit=5&attr_key=ruimte&attr_value=${enc(room)}` : null;
  const [d] = useLoad(api, url ? `p|${url}` : null, () => api(url));
  const items = (Array.isArray(d?.products) ? d.products : []).filter((x) => x.ref !== p.ref).slice(0, 4);
  if (!items.length) return null;
  return (
    <section className="shop-wn-set" aria-labelledby="shop-wn-set-h">
      <div className="shop-wn-head">
        <h2 id="shop-wn-set-h" className="shop-wn-h2">{tNL("In deze kamer")}</h2>
        <a className="shop-wn-look-link" href={`${root}/producten?kenmerk=${enc(`ruimte=${room}`)}`} onClick={nav(go, `/producten?kenmerk=${enc(`ruimte=${room}`)}`)}>{tNLt`Alles voor de ${inZin(tShop(room))}`}</a>
      </div>
      <ul className="shop-wn-setlist">
        {items.map((x, i) => (
          <li key={x.ref}>
            <WonenCard p={x} i={i} go={go} root={root} money={money} sizes="(max-width: 700px) 50vw, 25vw" />
            {singleChoice(x) ? <WonenQuickAdd api={api} p={x} go={go} compact /> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Stalen bestellen: legt de stalenset (kenmerk Stalen, zelfde feed) in het mandje. */
function SampleButton({ api, p, go }) {
  const ref = sampleRef(p);
  const { money } = useContext(ShopLook);
  const [d] = useLoad(api, ref ? `pd|${ref}` : null, () => api(`/products/${enc(ref)}`));
  if (!ref || !d?.variants?.length) return null;
  return (
    <div className="shop-wn-samples">
      <p><b>{tNL("Eerst voelen?")}</b> {d.title}, {money(d.variants[0].price)}</p>
      <WonenQuickAdd api={api} p={d} detail={d} go={go} compact />
    </div>
  );
}

export function WonenProductView(props) {
  const { p, img, setImg, variant, setVariant, qty, setQty, msg, err, setErr, ins, setIns, extras, plus = {}, pers, setPers, missing, preorder, add, ready, lineFor,
    api, go, token, wish, compare, wcfg, root = '', eur, swatchOf, textOnly, Err } = props;
  const colorways = Array.isArray(props.colorways) ? props.colorways : [];
  const pickColorway = props.pickColorway || (() => {});
  const sizeVariants = Array.isArray(props.sizeVariants) ? props.sizeVariants : p.variants;
  const base = props.baseVariant !== undefined ? props.baseVariant : p.variants[0];
  const { info } = useContext(ShopLook);
  const [showVideo, setShowVideo] = useState(false);
  const hasVideo = !!videoMode(extras?.video);
  const images = Array.isArray(props.images) ? props.images : (p.images || []);
  const { price, list, from } = toonPrijs(sizeVariants, variant, base); // nog niets gekozen en de prijzen verschillen: "vanaf"
  const onSale = list != null && price != null && Number(list) > Number(price) + 0.004;
  const pct = onSale ? Math.round((1 - Number(price) / Number(list)) * 100) : 0;
  const desc = textOnly(p.description);
  const parts = String(p.category || '').split('>').map((x) => x.trim()).filter(Boolean);
  const attrs = shownAttributes(p.attributes);
  const pick = (keys) => keys.map((k) => attrs.find(([a]) => keyOf(a) === k)).filter(Boolean);
  const rest = attrs.filter(([a]) => ![...FACT_KEYS, ...CARE_KEYS, ...DELIVERY_KEYS, ...HIDDEN_KEYS].includes(keyOf(a)));
  const dimsText = attrOf(p.attributes, 'afmetingen');
  const dims = parseDimensions(dimsText);
  const seat = Number(String(attrOf(p.attributes, 'zithoogte') || '').replace(',', '.').match(/[\d.]+/)?.[0]) || null;
  const lead = variantLead(p, variant || base);
  const anyStock = sizeVariants.some((v) => v.in_stock);
  // Een bezorgdatum van de pakketdienst alleen bij korte levertijden; bij meubels op bestelling telt de levertijd.
  const estimate = anyStock && !isMadeToOrder(lead) ? estimateText(p.delivery) : null;
  const returnText = returnCheckText(info);
  const stockText = stockLine(variant, anyStock, preorder);
  // Eén "Standaard"-uitvoering zonder kleur: geen keuze tonen.
  const choice = sizeVariants.length > 1 || sizeVariants.some((v) => v.size && !/^standaard$/i.test(v.size));
  const maxQty = Math.max(1, Math.min(10, variant && !variant.in_stock && preorder ? 10 : variant?.stock ?? 10));
  const material = attrOf(p.attributes, 'materiaal');
  const facts = [
    ...pick(['afmetingen', 'zithoogte']).map(([k, v]) => ({ k: attrLabel(k), v: attrValue(v) })),
    lead ? { k: tNL("Levertijd"), v: lead } : null,
    { k: tNL("Voorraad"), v: stockText },
  ].filter(Boolean);
  const care = pick(CARE_KEYS);
  const deliveryRows = [
    lead ? [tNL("Levertijd"), lead] : null,
    estimate ? [tNL("Bezorging"), estimate] : null,
    ...pick(DELIVERY_KEYS).map(([k, v]) => [attrLabel(k), attrValue(v)]),
    returnText ? [tNL("Retour"), returnText] : null,
  ].filter(Boolean);
  const room = String(attrOf(p.attributes, 'ruimte') || '').split(',')[0].trim() || null;
  const shots = images.slice(0, 8);
  const galerij = useSchuifFocus(shots.length);
  return (
    <div className="shop-wn-pdp-wrap">
      <nav aria-label={tNL("Kruimelpad")} className="shop-wn-crumbs">
        <a href={root || '/'} onClick={nav(go, '/')}>{tNL("Home")}</a>
        {parts.map((part, i) => {
          const path = parts.slice(0, i + 1).join(' > ');
          return <React.Fragment key={path}><span aria-hidden="true">/</span><a href={`${root}/?categorie=${enc(path)}`} onClick={nav(go, `/?categorie=${enc(path)}`)}>{tShop(part)}</a></React.Fragment>;
        })}
      </nav>
      <div className="shop-wn-pdp">
        <div className="shop-wn-pdp-main">
          <div ref={galerij} role="group" aria-label={tNL("Foto's")} className="shop-wn-gallery" data-count={shots.length}>
            {showVideo && hasVideo ? <ProductVideo video={extras.video} start style={{ marginTop: 0 }} /> : shots.map((u, i) => (
              <figure key={u} className="shop-wn-shot" data-active={i === img ? '1' : '0'}>
                <img src={sizedSrc(u, 960)} srcSet={srcSetOf(u)} sizes="(max-width: 900px) 88vw, 60vw" width="1200" height="1500"
                  alt={i === 0 ? (p.image_alt?.[u] || productAlt(p, colorways.find((c) => c.key === props.colorway)?.label || null)) : ''}
                  loading={i ? 'lazy' : 'eager'} fetchpriority={i ? undefined : 'high'} decoding="async" />
                {i === 0 && onSale && <span className="shop-wn-tag" data-kind="sale">−{pct}%</span>}
              </figure>
            ))}
            {hasVideo && !showVideo && <VideoThumb video={extras.video} className="shop-wn-videothumb" active={false} onClick={() => { setShowVideo(true); setImg(0); }} />}
          </div>
          {shots.length > 1 && <p className="shop-wn-swipehint" aria-hidden="true">{tNLt`${shots.length} foto's, veeg opzij`}</p>}
          <div className="shop-wn-details">
            {desc && (
              <section className="shop-wn-block" aria-labelledby="shop-wn-about">
                <h2 id="shop-wn-about">{tNL("Over dit product")}</h2>
                <div className="shop-wn-block-body">
                  <div className="shop-wn-desc">{desc}</div>
                  <CmsBlocks api={api} placement="product_info" brand={p.brand || null} category={p.category || null} root={root} go={go} style={{ marginTop: 16 }} />
                </div>
              </section>
            )}
            {(dims || rest.length > 0) && (
              <section className="shop-wn-block" aria-labelledby="shop-wn-maten">
                <h2 id="shop-wn-maten">{dims ? tNL("Maten") : tNL("Kenmerken")}</h2>
                <dl className="shop-wn-block-body shop-wn-table">
                  {pick(['afmetingen', 'zithoogte']).map(([k, v]) => <React.Fragment key={k}><dt>{attrLabel(k)}</dt><dd>{attrValue(v)}</dd></React.Fragment>)}
                  {rest.map(([k, v]) => <React.Fragment key={k}><dt>{attrLabel(k)}</dt><dd>{attrValue(v)}</dd></React.Fragment>)}
                </dl>
              </section>
            )}
            {care.length > 0 && (
              <section className="shop-wn-block" aria-labelledby="shop-wn-care">
                <h2 id="shop-wn-care">{tNL("Materiaal en onderhoud")}</h2>
                <dl className="shop-wn-block-body shop-wn-table">{care.map(([k, v]) => <React.Fragment key={k}><dt>{attrLabel(k)}</dt><dd>{attrValue(v)}</dd></React.Fragment>)}</dl>
              </section>
            )}
            {deliveryRows.length > 0 && (
              <section className="shop-wn-block" aria-labelledby="shop-wn-delivery">
                <h2 id="shop-wn-delivery">{tNL("Levering en montage")}</h2>
                <dl className="shop-wn-block-body shop-wn-table">{deliveryRows.map(([k, v]) => <React.Fragment key={k}><dt>{k}</dt><dd>{v}</dd></React.Fragment>)}</dl>
              </section>
            )}
            {p.safety && <div className="shop-wn-block"><div className="shop-wn-block-body"><ProductSafety safety={p.safety} /></div></div>}
          </div>
        </div>
        <aside className="shop-wn-buy" aria-label={tNL("Kopen")}>
          {p.brand && <a className="shop-wn-brandlink" href={`${root}/?merk=${enc(p.brand)}`} onClick={nav(go, `/?merk=${enc(p.brand)}`)}>{p.brand}</a>}
          <h1 className="shop-wn-title">{p.title}</h1>
          <div className="shop-wn-pricerow">
            <span className={`shop-wn-price${onSale ? ' shop-wn-price--sale' : ''}`}>{nieuw() && (from && <small className="shop-vanaf">{tNL("vanaf")} </small>)}{eur(price)}</span>
            {onSale && <s className="shop-wn-old"><span className="shop-sr-only">{tNL("Oude prijs")} </span>{eur(list)}</s>}
            <span className="shop-wn-vat">{tNL("Inclusief btw")}</span>
          </div>
          <ProductExtras api={api} refId={p.ref} variant={variant} product={p} go={go} onData={setIns} hideDelivery />
          <ColorwayChoice colorways={colorways.map((c) => (/^https:\/\//.test(c.image || '') ? { ...c, image: sizedSrc(c.image, 320) } : c))} value={props.colorway ?? null} onPick={pickColorway} dotOf={(c) => swatchColor(c, plus.swatches, swatchOf) || wnDot(c)} labelStyle={{ fontSize: 14, fontWeight: 600, margin: '0 0 10px' }} />{!nieuw() && (material && <p className="shop-wn-material"><span>{tNL("Materiaal")}</span> {material}</p>)}
          {choice && (
            <div className="shop-wn-choice">
              <div className="shop-wn-label"><span>{tNL("Uitvoering")}</span><SizeChart chart={extras?.size_chart} /></div>
              <div className="shop-wn-variants" role="group" aria-label={tNL("Uitvoering")}>
                {sizeVariants.map((v) => {
                  const ok = v.in_stock || !!preorder;
                  const dot = v.color && !colorways.length ? (swatchColor(v.color, plus.swatches, swatchOf) || wnDot(v.color)) : null;
                  const own = variantLead(p, v);
                  return (
                    <button key={v.sku_ref} type="button" className="shop-wn-variant" disabled={!ok} aria-pressed={variant?.sku_ref === v.sku_ref}
                      title={!v.in_stock && preorder ? preorder.text : undefined} onClick={() => { setVariant(v); setErr(null); }}>
                      {dot && <span aria-hidden="true" className="shop-wn-swatch" data-kleur="" style={{ background: dot }} />}
                      <span className="shop-wn-variant-name">{[v.size, colorways.length ? null : v.color].filter(Boolean).join(', ') || tNL("Standaard")}</span>
                      <small>{eur(v.price)}{own ? `, ${own}` : ''}{!v.in_stock ? `, ${tNL("uitverkocht")}` : ''}</small>
                    </button>
                  );
                })}
              </div>
            </div>
          )}{!nieuw() && <>{dims && (
            <div className="shop-wn-buydims">
              <DimensionDrawing dims={dims} seat={seat} />
              <a href="#shop-wn-maten" className="shop-wn-textlink">{tNL("Alle maten")}</a>
            </div>
          )}<dl className="shop-wn-facts">
            {facts.map((x) => <div key={x.k}><dt>{x.k}</dt><dd>{x.v}</dd></div>)}
          </dl></>}
          <PreorderNotice preorder={preorder} variant={variant} />{!nieuw() && (<StoreAvailability api={api} refId={p.ref} variant={variant} />)}
          <Personalisation fields={extras?.personalisation} values={pers} onChange={setPers} missing={missing} />
          {props.typeBox || null}
          <div className="shop-wn-addrow">
            <select aria-label={tNL("Aantal")} value={qty} onChange={(e) => setQty(Number(e.target.value))}>
              {Array.from({ length: maxQty }, (_, i) => <option key={i + 1} value={i + 1}>{i + 1}</option>)}
            </select>
            <button type="button" className="shop-wn-add" onClick={add}>{winkelWoord("In winkelwagen")}</button>
          </div>
          <Err text={err} />
          {msg && <div role="status" className="shop-wn-msg">{msg} <a href={`${root}/winkelwagen`} onClick={nav(go, '/winkelwagen')}>{tNL("Naar winkelwagen")}</a></div>}
          {estimate && <p className="shop-wn-note">{estimate}</p>}
          {nieuw() && <><dl className="shop-wn-facts">
            {facts.map((x) => <div key={x.k}><dt>{x.k}</dt><dd>{x.v}</dd></div>)}
          </dl><StoreAvailability api={api} refId={p.ref} variant={variant} />{material && <p className="shop-wn-material"><span>{tNL("Materiaal")}</span> {material}</p>}{dims && (
            <div className="shop-wn-buydims">
              <DimensionDrawing dims={dims} seat={seat} />
              <a href="#shop-wn-maten" className="shop-wn-textlink">{tNL("Alle maten")}</a>
            </div>
          )}</>}
          <SampleButton api={api} p={p} go={go} />
          {(plus.express?.buy_now || wish || compare) && (
            <div className="shop-wn-secondary">
              {plus.express?.buy_now && <BuyNowButton className="shop-wn-textbtn" api={api} go={go} line={lineFor} validate={ready} onError={setErr} />}
              {wish && <button type="button" className="shop-wn-textbtn" aria-pressed={wish.refs.includes(p.ref)} onClick={() => wish.toggle(p.ref)}>
                {wish.refs.includes(p.ref) ? tNL("Op je verlanglijst") : tNL("Op verlanglijst")}</button>}
              {compare && <button type="button" className="shop-wn-textbtn" aria-pressed={compare.refs.includes(p.ref)} onClick={() => compare.toggle(p.ref)}>
                {compare.refs.includes(p.ref) ? tNL("Niet vergelijken") : tNL("Vergelijken")}</button>}
            </div>
          )}
          {(plus.express?.apple_pay || plus.express?.google_pay) && <div style={{ maxWidth: 420 }}><ExpressPayButtons api={api} go={go} plus={plus} token={token} root={root} express validate={ready}
            estimate={(price ?? 0) * qty} getCart={async () => { const c = await api('/cart', { method: 'POST', body: { lines: [lineFor()] } }); if (c.unavailable?.length || !c.quote?.parts?.length) throw new Error(tNL("Dit artikel is nu niet leverbaar.")); return c; }} /></div>}
          {p.brand && <BrandTeaser api={api} brand={p.brand} root={root} go={go} />}
          <ProductQuestionLink api={api} go={go} refId={p.ref} />
          {p.merchant && !merchantHidden() && <div className="shop-wn-note">{tNL("Verkocht en verzonden door")} <b>{p.merchant.name}</b>{wcfg?.reviews?.merchant_reviews !== false && <MerchantScore api={api} slug={p.merchant.slug} />}</div>}
          <ReportLink go={go} root={root} refId={p.ref} />
        </aside>
      </div>
      {room && <RoomSet api={api} p={p} room={room} go={go} />}
      <Reviews api={api} refId={p.ref} token={token} cfg={wcfg} summary={ins?.review_summary || null} />
      {wcfg?.ugc?.enabled && wcfg?.ugc?.product?.enabled !== false && <UgcGallery api={api} go={go} root={root} placement="product" refId={p.ref} />}
      {wcfg?.reviews?.questions !== false && <Questions api={api} refId={p.ref} />}
      <WidgetRows api={api} page="product" refId={p.ref} go={go} token={token} />
    </div>
  );
}
