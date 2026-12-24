// Kop en footer in de stijl Wonen (layout.header = 'wonen', layout.footer = 'wonen'), richting lookbook.
// Kop: links een menuknop, de naam (of het logo) in het midden, rechts zoeken en het mandje. Geen menubalk.
// De menuknop opent een paneel over het hele scherm: links de categorieën groot (met de subcategorieën eronder),
// rechts de ruimtes (uit "Shop de kamer" op de homepage) en account, favorieten en contact.
// Zoeken opent een balk onder de kop met het gewone zoekveld (suggesties blijven werken).
// Footer: donker vlak, de naam groot, één kleine belofte, kolommen met links (44 px hoog), betalen en juridisch.
// ThemeLink komt als prop uit ShopChrome (geen kringverwijzing). Opmaak: front/wonenCss.js.

import React, { useContext, useEffect, useRef, useState } from 'react';
import { tNL } from '../../../i18n/tNL';
import { safeImg } from './themeKit';
import { ShopLook } from './proKit';
import { returnCheckText } from '../levering';
import { roomFromLink } from './wonenKit';

const Icon = ({ children }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{children}</svg>
);

/** De ruimtes uit de homepage (tegels met een link naar het kenmerk ruimte), voor het menupaneel. */
function useRooms() {
  const { theme } = useContext(ShopLook) || {};
  const out = [];
  for (const sec of theme?.home?.sections || []) {
    if (sec?.type !== 'category_tiles' || sec.enabled === false) continue;
    for (const t of sec.settings?.tiles || []) if (t?.label && roomFromLink(t.link) && !out.some((x) => x.label === t.label)) out.push(t);
  }
  return out;
}

function MenuPanel({ menu, root, go, close, ThemeLink, rooms }) {
  const [open, setOpen] = useState(null);
  const closeBtn = useRef(null);
  useEffect(() => {
    closeBtn.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);
  const page = (to, label) => <li><a href={`${root}${to}`} onClick={(e) => { e.preventDefault(); close(); go(to); }}>{label}</a></li>;
  return (
    <div id="shop-wn-panel" className="shop-wn-panel" role="dialog" aria-modal="true" aria-label={tNL("Menu")}>
      <div className="shop-wn-panel-top">
        <button ref={closeBtn} type="button" className="shop-wn-iconbtn" onClick={close}>
          <Icon><path d="M6 6l12 12M18 6 6 18" /></Icon><span>{tNL("Sluiten")}</span>
        </button>
      </div>
      <div className="shop-wn-panel-body">
        <nav aria-label={tNL("Categorieën")} className="shop-wn-panel-cats">
          <ul>
            {menu.map((it, i) => {
              const kids = (it.children || []).filter((k) => k?.label);
              const isOpen = open === i;
              return (
                <li key={it.id || it.label} data-highlight={it.highlight ? '1' : '0'}>
                  <div className="shop-wn-panel-row">
                    <ThemeLink link={it.link} root={root} go={go} onClick={close}>{it.label}</ThemeLink>
                    {kids.length > 0 && (
                      <button type="button" className="shop-wn-panel-more" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                        <span className="shop-sr-only">{isOpen ? tNL("Minder") : tNL("Meer")} {it.label}</span><span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                      </button>
                    )}
                  </div>
                  {kids.length > 0 && isOpen && (
                    <ul className="shop-wn-panel-sub">
                      {kids.map((k) => <li key={k.id || k.label}><ThemeLink link={k.link} root={root} go={go} onClick={close}>{k.label}</ThemeLink></li>)}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="shop-wn-panel-side">
          {rooms.length > 0 && (
            <nav aria-label={tNL("Shop de kamer")}>
              <p className="shop-wn-panel-h">{tNL("Shop de kamer")}</p>
              <ul>{rooms.map((r) => <li key={r.label}><ThemeLink link={r.link} root={root} go={go} onClick={close}>{r.label}</ThemeLink></li>)}</ul>
            </nav>
          )}
          <nav aria-label={tNL("Service")}>
            <p className="shop-wn-panel-h">{tNL("Service")}</p>
            <ul>
              {page('/account', tNL("Mijn account"))}
              {page('/verlanglijst', tNL("Favorieten"))}
              {page('/winkelwagen', tNL("Winkelwagen"))}
              {page('/contact', tNL("Contact"))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}

export function WonenHeader({ theme, shop, root, go, menu, search, tools, parts }) {
  const { ThemeLink } = parts;
  const [panel, setPanel] = useState(false);
  const [finding, setFinding] = useState(false);
  const bar = useRef(null);
  const menuBtn = useRef(null);
  const rooms = useRooms();
  const close = () => { setPanel(false); menuBtn.current?.focus(); };
  useEffect(() => {
    if (!panel && !finding) return undefined;
    const esc = (e) => { if (e.key === 'Escape') { setPanel(false); setFinding(false); } };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [panel, finding]);
  useEffect(() => { if (finding) bar.current?.querySelector('input')?.focus(); }, [finding]);
  const logo = safeImg(theme.brand.logo);
  return (
    <header className="shop-wn-header" data-sticky={theme.layout.sticky_header ? '1' : '0'}>
      <div className="shop-wn-bar">
        <button ref={menuBtn} type="button" className="shop-wn-iconbtn shop-wn-menubtn" aria-label={tNL("Menu")} aria-expanded={panel} aria-controls="shop-wn-panel" onClick={() => setPanel(true)}>
          <Icon><path d="M3 8h18M3 16h18" /></Icon><span aria-hidden="true">{tNL("Menu")}</span>
        </button>
        <a href={root || '/'} className="shop-wn-brand" onClick={(e) => { e.preventDefault(); setPanel(false); go('/'); }}>
          {logo && <img data-shop-logo src={logo} alt={theme.brand.logo_alt || shop.name} style={{ height: Math.min(40, Number(theme.brand.logo_height) || 32), width: 'auto', display: 'block' }} />}
          {(!logo || theme.brand.show_name) && <span>{shop.name}</span>}
        </a>
        <div className="shop-wn-tools">
          <button type="button" className="shop-wn-iconbtn" aria-label={tNL("Zoeken")} aria-expanded={finding} aria-controls="shop-wn-search" onClick={() => setFinding((x) => !x)}>
            <Icon><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></Icon>
          </button>
          {tools}
        </div>
      </div>
      {finding && <div id="shop-wn-search" ref={bar} className="shop-wn-searchbar">{search}</div>}
      {panel && <MenuPanel menu={menu} root={root} go={go} close={close} ThemeLink={ThemeLink} rooms={rooms} />}
    </header>
  );
}

/**
 * Footer in de stijl Wonen. Krijgt dezelfde gegevens als de gewone footer (ShopFooter rekent ze uit):
 * cols ({ title, links }), legal, ct (contact), socialCol, before, settings.
 */
export function WonenFooter({ f, shop, info, cols, legal, ct, socialCol, root, go, before = null, settings = null, Link, payLabel = {}, socialLabel = {} }) {
  const promise = [tNL("Bij elk product staan de maten en de levertijd."), returnCheckText(info)].filter(Boolean).join(' ');
  return (
    <footer className="shop-wn-footer">
      {before}
      <div className="shop-wn-footer-main">
        <div className="shop-wn-footer-about">
          <p className="shop-wn-footer-name">{shop.name}</p>
          <p className="shop-wn-promise">{promise}</p>
          {f.about && <p>{f.about}</p>}
          {(ct.email || ct.phone || ct.address || ct.hours) && (
            <address>
              {ct.address && <div style={{ whiteSpace: 'pre-line' }}>{ct.address}</div>}
              {ct.phone && <div><a href={`tel:${String(ct.phone).replace(/[^0-9+]/g, '')}`}>{ct.phone}</a></div>}
              {ct.email && <div><a href={`mailto:${ct.email}`}>{ct.email}</a></div>}
              {ct.hours && <div>{ct.hours}</div>}
            </address>
          )}
        </div>
        {cols.map((c, i) => (
          <nav key={`${c.title}-${i}`} aria-label={c.title || tNL("Links")}>
            {c.title && <h2 className="shop-wn-footer-h">{c.title}</h2>}
            <ul>
              {(c.links || []).map((l) => <li key={l.id || l.label}>{l.href ? <a href={l.href}>{l.label}</a> : <Link link={l.link} root={root} go={go}>{l.label}</Link>}</li>)}
            </ul>
          </nav>
        ))}
        {socialCol && (
          <nav aria-label={tNL("Volg ons")}>
            <h2 className="shop-wn-footer-h">{tNL("Volg ons")}</h2>
            <ul>{f.social.map((s) => <li key={s.network}><a href={s.url} target="_blank" rel="noopener noreferrer">{socialLabel[s.network] || s.network}</a></li>)}</ul>
          </nav>
        )}
      </div>
      <div className="shop-wn-footer-bottom">
        {f.payment_icons?.length > 0 && (
          <ul aria-label={tNL("Betaalmethoden")} className="shop-wn-pay">{f.payment_icons.map((p) => <li key={p}>{payLabel[p] || p}</li>)}</ul>
        )}
        <div className="shop-wn-legal">
          <span>{f.copyright || `© ${new Date().getFullYear()} ${shop.name}`}</span>
          {ct.kvk && <span>{tNL("KvK")} {ct.kvk}</span>}
          {ct.vat && <span>{tNL("Btw")} {ct.vat}</span>}
          {legal.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          {(f.legal?.extra || []).map((l) => <Link key={l.id || l.label} link={l.link} root={root} go={go}>{l.label}</Link>)}
          <button type="button" onClick={() => window.dispatchEvent(new Event('nimbi:cookie-settings'))}>{tNL("Cookie-instellingen")}</button>
          {f.social?.length > 0 && !socialCol && f.social.map((s) => <a key={s.network} href={s.url} target="_blank" rel="noopener noreferrer">{socialLabel[s.network] || s.network}</a>)}
        </div>
        {settings && <div role="group" aria-label={tNL("Land, taal en valuta")} className="shop-wn-footer-settings">{settings}</div>}
      </div>
    </footer>
  );
}
