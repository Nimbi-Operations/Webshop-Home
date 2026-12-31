// Homepagesecties en categoriekop in de stijl Wonen (layout.header = 'wonen'), richting lookbook en interieur.
// Dezelfde instellingen als de andere stijlen, een eigen vorm:
//  - lookbook: een kamerbeeld met stippen op de producten. Een stip opent een kaartje met foto, naam, prijs en
//    "In mandje". Opbouw 'full' (volle breedte, kop linksonder) of 'split' (beeld en ernaast de producten).
//    Zonder eigen beeld neemt het de foto van een product uit de ruimte; zonder stippen toont het de producten ernaast.
//  - category_tiles met links naar een ruimte (/producten?kenmerk=ruimte=Woonkamer): "Shop de kamer", tabs per ruimte,
//    per tab het kamerbeeld en vier producten uit die ruimte met "In mandje". Andere tegels: een rustige lijst namen.
//  - product_carousel: geen carrousel maar een asymmetrisch raster (WonenMasonry).
//  - text_image: redactioneel stuk, grote kop en de foto verschoven ernaast.
//  - hero, promo_banner, usp_bar, faq: rustige eigen vorm.
// De categoriekop (WonenCategoryNav): grote introfoto met titel en aantal, subcategorieën als tekstlinks.
// Opmaak: front/wonenCss.js.

import React, { useEffect, useId, useRef, useState, useContext } from 'react';
import { tNL, tNLt } from '../../../i18n/tNL';
import { ThemeLink } from './ShopChrome';
import { safeImg, linkHref, nodeSlug } from './themeKit';
import { useLoad, useAutoImage, linkSource, useTopCategories, firstImage, useSourceProducts, sourceLink } from './storeData';
import { roomFromLink, srcSetOf, sizedSrc, hotspotSide, singleChoice } from './wonenKit';
import { WonenMasonry, WonenQuickAdd } from './WonenCards';
import { ShopLook, productImg, aantalProducten } from './proKit';
import { productPath } from '../productPath';
import { tShop, inZin } from './shopTexts';
import { nieuw } from './vorm'; // vorige of nieuwe vorm van de winkel

export const WONEN_SECTION_TYPES = ['hero', 'lookbook', 'category_tiles', 'product_carousel', 'promo_banner', 'usp_bar', 'faq', 'text_image'];
const enc = encodeURIComponent;
const roomUrl = (room, limit = 6) => (room ? `/products?limit=${limit}&attr_key=${enc(room.key)}&attr_value=${enc(room.value)}` : null);

/** Producten uit een ruimte (kenmerk), via de gewone productlijst. */
function useRoomProducts(api, room, limit = 6) {
  const url = roomUrl(room, limit);
  const [d] = useLoad(api, url ? `p|${url}` : null, () => api(url));
  return Array.isArray(d?.products) ? d.products : [];
}
function nav(go, to) { return (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); go(to); }; }

/** Eén regel in een kamerlijst: kleine foto, naam, prijs en "In mandje" (of "Kies uitvoering" bij meer uitvoeringen). */
function RoomRow({ api, p, go }) {
  const { root = '', money } = useContext(ShopLook);
  const img = productImg(p.image);
  const to = productPath(p);
  return (
    <li className="shop-wn-row">
      <a href={`${root}${to}`} onClick={nav(go, to)} className="shop-wn-row-media" tabIndex={-1} aria-hidden="true">
        {img && <img src={sizedSrc(img, 320)} srcSet={srcSetOf(img, 480)} sizes="96px" width="96" height="120" alt="" loading="lazy" decoding="async" />}
      </a>
      <div className="shop-wn-row-text">
        <a href={`${root}${to}`} onClick={nav(go, to)} className="shop-wn-row-title">{p.title}</a>
        <span className="shop-wn-row-price">{Number(p.price_max) > Number(p.price) + 0.004 ? `${tNL("vanaf")} ` : ''}{money(p.price)}</span>
        {singleChoice(p) ? <WonenQuickAdd api={api} p={p} go={go} compact />
          : <a href={`${root}${to}`} onClick={nav(go, to)} className="shop-wn-row-choose">{tNL("Kies uitvoering")}</a>}
      </div>
    </li>
  );
}

/** Kaartje bij een stip: haalt het product op (één keer) en toont foto, naam, prijs en In mandje. */
function HotspotCard({ api, hot, go, onClose, side }) {
  const { root = '', money } = useContext(ShopLook);
  const [d, ready] = useLoad(api, `pd|${hot.ref}`, () => api(`/products/${enc(hot.ref)}`));
  const box = useRef(null);
  useEffect(() => { box.current?.focus(); }, []);
  const img = d ? productImg(d.images?.[0] || d.image) : null;
  const price = d?.variants?.length ? Math.min(...d.variants.map((v) => Number(v.price) || 0)) : d?.price;
  const many = d?.variants?.length > 1 && new Set(d.variants.map((v) => v.price)).size > 1;
  const to = d ? productPath(d) : null;
  return (
    <div ref={box} className="shop-wn-hotcard" data-side={side} role="dialog" aria-label={d?.title || tNL("Product")} tabIndex={-1}
      style={{ left: `${hot.x}%`, top: `${Math.max(18, Math.min(82, hot.y))}%` }}>
      <button type="button" className="shop-wn-hotcard-close" aria-label={tNL("Sluiten")} onClick={onClose}><span aria-hidden="true">×</span></button>
      {!ready && <p className="shop-wn-muted">{tNL("Laden…")}</p>}
      {ready && !d && <p className="shop-wn-muted">{tNL("Dit product is niet meer te koop.")}</p>}
      {d && (
        <>
          <a href={`${root}${to}`} onClick={nav(go, to)} className="shop-wn-hotcard-media">{img && <img src={sizedSrc(img, 320)} srcSet={srcSetOf(img, 640)} sizes="120px" width="120" height="150" alt="" />}</a>
          <div className="shop-wn-hotcard-text">
            <a href={`${root}${to}`} onClick={nav(go, to)} className="shop-wn-hotcard-title">{d.title}</a>
            {price != null && <span className="shop-wn-row-price">{many ? `${tNL("vanaf")} ` : ''}{money(price)}</span>}
            <WonenQuickAdd api={api} p={d} detail={d} go={go} />
          </div>
        </>
      )}
    </div>
  );
}

/** Maat van het kamerbeeld en de foto, om stippen mee te laten schuiven als de foto bijgesneden wordt (object-fit: cover). */
function useCoverBox(scene, pic, src) {
  const [box, setBox] = useState(null);
  useEffect(() => {
    const el = scene.current;
    const im = pic.current;
    if (!el || !im || typeof ResizeObserver === 'undefined') return undefined;
    const read = () => { if (im.naturalWidth && el.clientWidth) setBox({ w: el.clientWidth, h: el.clientHeight, iw: im.naturalWidth, ih: im.naturalHeight }); };
    const ro = new ResizeObserver(read);
    ro.observe(el);
    im.addEventListener('load', read);
    read();
    return () => { ro.disconnect(); im.removeEventListener('load', read); };
  }, [scene, pic, src]);
  return box;
}
/** Plek van een stip (procenten van de foto) in het zichtbare deel; buiten beeld = niet tonen. */
function coverPoint(box, h, fx) {
  if (!box) return { x: h.x, y: h.y, show: true };
  const k = Math.max(box.w / box.iw, box.h / box.ih);
  const dw = box.iw * k;
  const dh = box.ih * k;
  const x = (((box.w - dw) * fx) / 100 + (dw * h.x) / 100) / box.w * 100;
  const y = (((box.h - dh) * 50) / 100 + (dh * h.y) / 100) / box.h * 100;
  return { x, y, show: x >= 3 && x <= 97 && y >= 3 && y <= 97 };
}

/** Kamerbeeld met stippen (sectie lookbook). */
// boven: het blok opent de pagina, dan is de foto het grootste beeld en laadt hij met voorrang (de kop blijft h2).
function Lookbook({ api, s, root, go, first, boven = first }) {
  const id = useId();
  const room = s.room ? { key: 'ruimte', value: s.room } : null;
  const products = useRoomProducts(api, room, 4);
  const own = safeImg(s.image);
  const img = own || firstImage(products);
  const hots = (s.hotspots || []).filter((h) => h?.ref);
  const [open, setOpen] = useState(null);
  const scene = useRef(null);
  const pic = useRef(null);
  const box = useCoverBox(scene, pic, img);
  // Bij een smal scherm valt een deel van de foto weg; schuif de uitsnede naar het midden van de stippen.
  const fx = hots.length ? Math.round(hots.reduce((n, h) => n + h.x, 0) / hots.length) : 50;
  const spots = hots.map((h) => ({ ...h, ...coverPoint(box, h, fx) }));
  useEffect(() => {
    if (open == null) return undefined;
    const esc = (e) => { if (e.key === 'Escape') setOpen(null); };
    const out = (e) => { if (scene.current && !scene.current.contains(e.target)) setOpen(null); };
    window.addEventListener('keydown', esc);
    document.addEventListener('pointerdown', out);
    return () => { window.removeEventListener('keydown', esc); document.removeEventListener('pointerdown', out); };
  }, [open]);
  const Title = first ? 'h1' : 'h2';
  const layout = s.layout === 'split' || !hots.length ? 'split' : 'full';
  const link = s.link_label && linkHref(s.link) ? <ThemeLink link={s.link} root={root} go={go} className="shop-wn-look-link">{s.link_label}</ThemeLink> : null;
  const text = (
    <div className="shop-wn-look-text">
      {s.title && <Title id={id}>{s.title}</Title>}
      {s.text && <p>{s.text}</p>}
      {link}
    </div>
  );
  return (
    <section className="shop-wn-look" data-layout={layout} aria-labelledby={s.title ? id : undefined} aria-label={s.title ? undefined : tNL("Kamerbeeld")}>
      {layout === 'split' && text}
      <div className="shop-wn-look-scene" ref={scene} data-open={open != null ? '1' : '0'}>
        {img && <img ref={pic} src={sizedSrc(img, 1280)} srcSet={srcSetOf(img)} sizes={layout === 'full' ? '100vw' : '(max-width: 900px) 100vw, 62vw'}
          style={{ objectPosition: `${fx}% 50%` }} width="1600" height="1067" alt={own ? (s.image_alt || '') : ''} fetchpriority={boven ? 'high' : undefined} loading={boven ? 'eager' : 'lazy'} />}
        {layout === 'full' && <div className="shop-wn-look-shade" aria-hidden="true" />}
        {spots.map((h, i) => h.show && (
          <button key={`${h.ref}-${i}`} type="button" className="shop-wn-dot" data-laag={nieuw() ? h.y > 65 ? '1' : undefined : undefined} style={{ left: `${h.x}%`, top: `${h.y}%` }} aria-expanded={open === i}
            aria-label={tNLt`Product ${i + 1} van ${hots.length} in dit beeld`} onClick={() => setOpen(open === i ? null : i)}>
            <span aria-hidden="true" />
          </button>
        ))}
        {open != null && spots[open] && <HotspotCard key={open} api={api} hot={spots[open]} go={go} side={hotspotSide(spots[open].x)} onClose={() => setOpen(null)} />}
        {layout === 'full' && text}
      </div>
      {layout === 'split' && products.length > 0 && (
        <ul className="shop-wn-rows" aria-label={s.room ? tNLt`Uit de ${inZin(s.room)}` : tNL("Producten")}>
          {products.slice(0, 4).map((p) => <RoomRow key={p.ref} api={api} p={p} go={go} />)}
        </ul>
      )}
    </section>
  );
}

/** Kamerbeeld van een ruimtetab: eigen beeld van de tegel, anders een productfoto uit die ruimte. */
function RoomPanel({ api, tile, room, root, go, id, labelledBy }) {
  const products = useRoomProducts(api, room, 5);
  const own = safeImg(tile.image);
  const img = own || firstImage(products);
  return (
    <div className="shop-wn-roompanel" role="tabpanel" id={id} aria-labelledby={labelledBy}>
      <div className="shop-wn-roomimg">{img && <img src={sizedSrc(img, 960)} srcSet={srcSetOf(img)} sizes="(max-width: 900px) 100vw, 58vw" width="1600" height="1067" alt={own ? (tile.image_alt || '') : ''} loading="lazy" decoding="async" />}</div>
      <div className="shop-wn-roomside">
        <ul className="shop-wn-rows">{products.slice(0, 4).map((p) => <RoomRow key={p.ref} api={api} p={p} go={go} />)}</ul>
        <ThemeLink link={tile.link} root={root} go={go} className="shop-wn-look-link">{tNLt`Alles voor de ${inZin(tile.label)}`}</ThemeLink>
      </div>
    </div>
  );
}

/** Shop de kamer: tabs per ruimte. */
function Rooms({ api, s, tiles, root, go }) {
  const id = useId();
  const [at, setAt] = useState(0);
  const tabs = useRef([]);
  const key = (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (at + d + tiles.length) % tiles.length;
    setAt(n); tabs.current[n]?.focus();
  };
  const cur = tiles[Math.min(at, tiles.length - 1)];
  return (
    <section className="shop-wn-section shop-wn-rooms" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} className="shop-wn-h2">{s.title || tNL("Shop de kamer")}</h2>
      <div role="tablist" className="shop-wn-roomtabs" aria-labelledby={`${id}-h`}>
        {tiles.map((t, i) => (
          <button key={t.label} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`${id}-t${i}`} aria-selected={i === at} aria-controls={`${id}-p`}
            tabIndex={i === at ? 0 : -1} onClick={() => setAt(i)} onKeyDown={key}>{t.label}</button>
        ))}
      </div>
      <RoomPanel key={cur.label} api={api} tile={cur} room={roomFromLink(cur.link)} root={root} go={go} id={`${id}-p`} labelledBy={`${id}-t${at}`} />
    </section>
  );
}

/** Categorieën als rustige lijst namen (geen tegels), met een kleine foto bij aanwijzen. */
function NameList({ api, s, root, go }) {
  const auto = s.mode === 'auto';
  const cats = useTopCategories(api, Math.max(2, Math.min(8, Number(s.limit) || 6)), auto);
  const id = useId();
  const items = auto ? cats.map((c) => ({ label: c.name, link: { type: 'category', value: c.path, slug: nodeSlug(c) }, count: c.count }))
    : (s.tiles || []).filter((t) => t?.label && linkHref(t.link));
  if (!items.length) return null;
  return (
    <section className="shop-wn-section shop-wn-names" aria-labelledby={s.title ? id : undefined} aria-label={s.title ? undefined : tNL("Categorieën")}>
      {s.title && <h2 id={id} className="shop-wn-h2">{s.title}</h2>}
      <ul>{items.map((t) => <li key={t.label}><ThemeLink link={t.link} root={root} go={go}>{t.label}{t.count != null && <sup>{t.count}</sup>}</ThemeLink></li>)}</ul>
    </section>
  );
}
function Tiles({ api, s, root, go }) {
  const rooms = (s.tiles || []).filter((t) => t?.label && roomFromLink(t.link));
  if (s.mode !== 'auto' && rooms.length >= 2) return <Rooms api={api} s={s} tiles={rooms} root={root} go={go} />;
  return <NameList api={api} s={s} root={root} go={go} />;
}

/** Nieuw in de collectie (of een andere bron) als asymmetrisch raster. */
function Masonry({ api, s, root, go }) {
  const id = useId();
  const [items] = useSourceProducts(api, s.source || { type: 'list', value: 'new' }, Math.min(14, Number(s.limit) || 7));
  if (!items.length) return null;
  return (
    <section className="shop-wn-section" aria-labelledby={id}>
      <div className="shop-wn-head">
        <h2 id={id} className="shop-wn-h2">{s.title || tNL("Nieuw in de collectie")}</h2>
        {s.show_link !== false && <ThemeLink link={sourceLink(s.source)} root={root} go={go} className="shop-wn-look-link">{s.link_label || tNL("Bekijk alles")}</ThemeLink>}
      </div>
      <WonenMasonry items={items.slice(0, Math.min(14, Number(s.limit) || 7))} go={go} />
    </section>
  );
}

function Hero({ api, s, root, go, first }) {
  const img = safeImg(s.image);
  const cats = useTopCategories(api, 1, !img);
  const shot = img || safeImg(cats[0]?.image);
  const Title = first ? 'h1' : 'h2';
  return (
    <section className="shop-wn-look" data-layout="full">
      <div className="shop-wn-look-scene">
        {shot && <img src={sizedSrc(shot, 1280)} srcSet={srcSetOf(shot)} sizes="100vw" width="1600" height="1067" alt={img ? (s.image_alt || '') : ''} fetchpriority={first ? 'high' : undefined} loading={first ? 'eager' : 'lazy'} />}
        <div className="shop-wn-look-shade" aria-hidden="true" />
        <div className="shop-wn-look-text">
          {s.title && <Title>{s.title}</Title>}
          {s.text && <p>{s.text}</p>}
          {s.button_label && linkHref(s.button_link) && <ThemeLink link={s.button_link} root={root} go={go} className="shop-wn-look-link">{s.button_label}</ThemeLink>}
        </div>
      </div>
    </section>
  );
}

function Promo({ api, s, root, go }) {
  const own = safeImg(s.image);
  const auto = useAutoImage(api, own ? null : (s.source || linkSource(s.link)), !own);
  const img = own || auto;
  return (
    <section className="shop-wn-section shop-wn-edit" data-img={img ? '1' : '0'}>
      <div className="shop-wn-edit-text">
        {s.eyebrow && <p className="shop-wn-kicker">{s.eyebrow}</p>}
        {s.title && <h2 className="shop-wn-edit-h">{s.title}</h2>}
        {s.text && <p>{s.text}</p>}
        {s.button_label && linkHref(s.link) && <ThemeLink link={s.link} root={root} go={go} className="shop-wn-look-link">{s.button_label}</ThemeLink>}
      </div>
      {img && <figure className="shop-wn-edit-media"><img src={sizedSrc(img, 960)} srcSet={srcSetOf(img)} sizes="(max-width: 900px) 100vw, 45vw" width="1200" height="1500" alt={own ? (s.image_alt || '') : ''} loading="lazy" decoding="async" /></figure>}
    </section>
  );
}

function Usps({ s }) {
  const items = (s.items || []).filter((x) => x?.text);
  if (!items.length) return null;
  return <p className="shop-wn-promise">{items.map((x) => x.text).join('. ')}.</p>;
}

function Faq({ s, root, go }) {
  const id = useId();
  const items = (s.items || []).filter((x) => x?.question && x?.answer);
  if (!items.length) return null;
  return (
    <section className="shop-wn-section shop-wn-faq" aria-labelledby={id}>
      <div>
        <h2 id={id} className="shop-wn-h2">{s.title || tNL("Veelgestelde vragen")}</h2>
        {s.text && <p className="shop-wn-muted">{s.text}</p>}
        {s.link_label && linkHref(s.link) && <ThemeLink link={s.link} root={root} go={go} className="shop-wn-look-link">{s.link_label}</ThemeLink>}
      </div>
      <div>{items.map((x) => <details key={x.question} className="shop-wn-q"><summary>{x.question}</summary><p>{x.answer}</p></details>)}</div>
    </section>
  );
}

/** Redactioneel stuk: grote kop, tekst in een smalle kolom, de foto verschoven ernaast. */
function Editorial({ s, root, go }) {
  const img = safeImg(s.image);
  const paras = String(s.text || '').split(/\n{2,}/).filter(Boolean);
  return (
    <section className="shop-wn-section shop-wn-edit" data-img={img ? '1' : '0'} data-side={s.image_position === 'right' ? 'right' : 'left'}>
      <div className="shop-wn-edit-text">
        {s.title && <h2 className="shop-wn-edit-h">{s.title}</h2>}
        {paras.map((t, i) => <p key={i}>{t}</p>)}
        {s.button_label && linkHref(s.link) && <ThemeLink link={s.link} root={root} go={go} className="shop-wn-look-link">{s.button_label}</ThemeLink>}
      </div>
      {img && <figure className="shop-wn-edit-media"><img src={sizedSrc(img, 960)} srcSet={srcSetOf(img)} sizes="(max-width: 900px) 100vw, 45vw" width="1200" height="1500" alt={s.image_alt || ''} loading="lazy" decoding="async" /></figure>}
    </section>
  );
}

/** Eén sectie in de stijl Wonen, of null als deze soort hier niet anders is (dan de gewone weergave). */
export function renderWonenSection(sec, i, { api, root, go, first = false }) {
  const s = sec.settings || {};
  const k = sec.id || `${sec.type}-${i}`;
  switch (sec.type) {
    case 'hero': return <Hero key={k} api={api} s={s} root={root} go={go} first={first} />;
    case 'lookbook': return <Lookbook key={k} api={api} s={s} root={root} go={go} first={false} boven={i === 0} />;
    case 'category_tiles': return <Tiles key={k} api={api} s={s} root={root} go={go} />;
    case 'product_carousel': return <Masonry key={k} api={api} s={s} root={root} go={go} />;
    case 'promo_banner': return <Promo key={k} api={api} s={s} root={root} go={go} />;
    case 'usp_bar': return <Usps key={k} s={s} />;
    case 'faq': return <Faq key={k} s={s} root={root} go={go} />;
    case 'text_image': return <Editorial key={k} s={s} root={root} go={go} />;
    default: return null;
  }
}

/**
 * Categoriekop boven een overzicht (vervangt het categoriemenu): kruimelpad, een grote introfoto met de titel,
 * het aantal en de korte omschrijving van de categorie (seo_description), subcategorieën als tekstlinks.
 * trail = pad van de boom tot deze categorie (null = alle producten).
 */
// Plek voor de categoriekop zolang de categorieboom laadt: zelfde maten (kruimelpad, foto, linkregel), zodat
// het raster niet omlaag springt als de kop verschijnt.
export function WonenCategoryWait() {
  return (
    <div className="shop-wn-cathead shop-wn-cathead-wacht" data-img="1" aria-hidden="true">
      <div className="shop-wn-crumbs" />
      <div className="shop-wn-cathero"><div className="shop-wn-cathero-vak" /></div>
      <div className="shop-wn-catlinks" />
    </div>
  );
}

export function WonenCategoryNav({ trail, kids, go, title, showTitle = true }) {
  const node = trail ? trail[trail.length - 1] : null;
  const img = safeImg(node?.image) || safeImg(trail?.[0]?.image);
  const open = (e, n) => { e.preventDefault(); go(`/categorie/${nodeSlug(n)}`); };
  const intro = node?.seo_description ? String(node.seo_description) : null;
  return (
    <div className="shop-wn-cathead" data-img={img ? '1' : '0'}>
      {nieuw() ? trail && <nav aria-label={tNL("Kruimelpad")} className="shop-wn-crumbs">
        <a href="./" onClick={(e) => { e.preventDefault(); go('/producten'); }}>{tNL("Alle producten")}</a>
        {(trail || []).slice(0, -1).map((n) => <React.Fragment key={n.path}><span aria-hidden="true">/</span><a href={`categorie/${nodeSlug(n)}`} onClick={(e) => open(e, n)}>{tShop(n.name)}</a></React.Fragment>)}
      </nav> : <nav aria-label={tNL("Kruimelpad")} className="shop-wn-crumbs">
        <a href="./" onClick={(e) => { e.preventDefault(); go('/producten'); }}>{tNL("Alle producten")}</a>
        {(trail || []).slice(0, -1).map((n) => <React.Fragment key={n.path}><span aria-hidden="true">/</span><a href={`categorie/${nodeSlug(n)}`} onClick={(e) => open(e, n)}>{tShop(n.name)}</a></React.Fragment>)}
      </nav>}
      {node && (
        <div className="shop-wn-cathero">
          {img && <img src={sizedSrc(img, 1280)} srcSet={srcSetOf(img)} sizes="100vw" width="1600" height="900" alt="" fetchpriority="high" />}
          <div className="shop-wn-cathero-text">
            {showTitle && <h1 className="shop-wn-cattitle">{title}</h1>}
            {node.count != null && <p>{nieuw() ? aantalProducten(node.count) : node.count === 1 ? tNL("1 product") : tNLt`${node.count} producten`}</p>}
          </div>
        </div>
      )}
      {intro && <p className="shop-wn-catintro">{intro}</p>}
      {kids.length > 0 && (
        <ul className="shop-wn-catlinks" aria-label={tNL("Categorieën")}>
          {kids.map((k) => <li key={k.path}><a href={`categorie/${nodeSlug(k)}`} onClick={(e) => open(e, k)}>{tShop(k.name)}{k.count != null && <sup>{k.count}</sup>}</a></li>)}
        </ul>
      )}
    </div>
  );
}
