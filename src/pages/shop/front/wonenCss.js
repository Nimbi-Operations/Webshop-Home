// Vaste CSS voor de stijl Wonen (layout 'wonen'), richting lookbook en interieur: kop met menupaneel, kamerbeelden met
// stippen, Shop de kamer, asymmetrisch raster, redactioneel stuk, kaarten, categoriekop met filterlade, productpagina
// met vast paneel, footer. Telefoon eerst: de basisregels zijn voor 390 breed, de media-queries (min-width) daarna.
// Alleen klassen met shop-wn-, plus een paar regels die gewone onderdelen (filters, zoekveld, sorteren) in deze stijl
// zetten. themeKit voegt dit alleen toe als het thema Wonen gebruikt. Kleuren en letters uit de themavariabelen.

import { vormWaarden } from './vormCss';

export function wonenCss(s, nieuw = false) {
  const head = 'font-family:var(--shop-font-heading);font-weight:400;letter-spacing:-.015em;';
  const tap = 'min-height:44px;display:inline-flex;align-items:center;';
  return ''
    + `${s} h1,${s} h2,${s} h3{font-weight:400;letter-spacing:-.01em}`
    + `${s} .shop-title{font-weight:400!important}`
    + `${s} select,${s} input[type=search],${s} input[type=text],${s} input[type=email],${s} input[type=number]{font-size:16px!important}`
    + `${s} .shop-btn{padding:14px 24px;font-weight:500;min-height:48px}`
    // Geen tekst kleiner dan 12 px (ook gedeelde labels met een vaste kleine letter); keuzelijsten en invulvelden 44 px hoog.
    + `${s} [style*="font-size: 11px"],${s} [style*="font-size: 10px"],${s} [style*="font-size: 9px"]{font-size:12px!important}`
    + `${s} select:not([multiple]){min-height:44px}`
    + `${s} input[type=search],${s} input[type=email],${s} input[type=text],${s} input[type=tel],${s} input[type=password],${s} input[type=number]{min-height:44px;box-sizing:border-box}`
    // Aankondiging en voordelenstrook horen niet bij deze stijl: de belofte staat klein in de footer.
    + `${s} .shop-usp-bar,${s} .shop-store-usps{display:none!important}`
    // ── Kop: menuknop, naam in het midden, zoeken en mandje ──
    + `${s} .shop-wn-header{position:relative;background:var(--shop-bg);z-index:30;border-bottom:1px solid var(--shop-border)}`
    + `${s} .shop-wn-header[data-sticky="1"]{position:sticky;top:0}`
    + `${s} .shop-wn-bar{max-width:var(--shop-max);margin:0 auto;padding:0 8px;height:56px;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:8px}`
    + `${s} .shop-wn-iconbtn{${tap}justify-content:center;gap:8px;min-width:44px;padding:0 8px;background:none;border:0;color:var(--shop-text);font:inherit;font-size:14px;cursor:pointer}`
    + `${s} .shop-wn-menubtn{justify-self:start}${s} .shop-wn-menubtn span{display:none}`
    + `${s} .shop-wn-brand{display:flex;align-items:center;gap:10px;color:var(--shop-text);text-decoration:none;${head}font-size:24px;line-height:1;white-space:nowrap;min-height:44px}`
    + `${s} .shop-wn-tools{justify-self:end;display:flex;align-items:center}`
    + `${s} .shop-wn-tools nav{gap:0!important}${s} .shop-wn-tools nav a{min-width:44px;min-height:44px;display:inline-flex!important;align-items:center;justify-content:center}`
    + `${s} .shop-wn-tools a[href$="/verlanglijst"],${s} .shop-wn-tools a[href$="/account"]{display:none!important}`
    + `${s} .shop-wn-searchbar{border-top:1px solid var(--shop-border);padding:10px 16px 14px;max-width:var(--shop-max);margin:0 auto;box-sizing:border-box}`
    + `${s} .shop-wn-searchbar form{flex:1 1 auto!important;width:100%}`
    + `${s} .shop-wn-searchbar input[type=search]{width:100%;height:48px;border:0!important;border-bottom:1px solid var(--shop-text)!important;background:transparent!important;border-radius:0!important;${head}font-size:22px!important;color:var(--shop-text);padding:0!important}`
    // Menupaneel over het hele scherm.
    + `${s} .shop-wn-panel{position:fixed;inset:0;z-index:90;background:var(--shop-bg);color:var(--shop-text);overflow-y:auto;overscroll-behavior:contain;animation:shop-wn-fade .25s ease-out both}`
    + `@keyframes shop-wn-fade{from{opacity:0}to{opacity:1}}`
    + `${s} .shop-wn-panel-top{position:sticky;top:0;background:var(--shop-bg);display:flex;padding:6px 8px;border-bottom:1px solid var(--shop-border)}`
    + `${s} .shop-wn-panel-body{max-width:var(--shop-max);margin:0 auto;padding:16px 16px 48px;box-sizing:border-box;display:grid;gap:40px}`
    + `${s} .shop-wn-panel ul{list-style:none;margin:0;padding:0}`
    + `${s} .shop-wn-panel-cats>ul>li{border-bottom:1px solid var(--shop-border)}`
    + `${s} .shop-wn-panel-row{display:flex;align-items:center;justify-content:space-between;gap:12px}`
    + `${s} .shop-wn-panel-row a{${head}font-size:30px;line-height:1.1;color:var(--shop-text);text-decoration:none;padding:12px 0;flex:1;min-height:44px}`
    + `${s} .shop-wn-panel-cats li[data-highlight="1"] .shop-wn-panel-row a{color:var(--shop-sale)}`
    + `${s} .shop-wn-panel-more{width:48px;height:48px;border:0;background:none;color:var(--shop-text);font-size:24px;cursor:pointer}`
    + `${s} .shop-wn-panel-sub{padding:0 0 16px!important;display:grid;grid-template-columns:1fr 1fr;gap:0 16px}`
    + `${s} .shop-wn-panel-sub a,${s} .shop-wn-panel-side a{${tap}color:var(--shop-text);text-decoration:none;font-size:16px}`
    + `${s} .shop-wn-panel-h{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--shop-muted);margin:0 0 6px}`
    + `${s} .shop-wn-panel-side{display:grid;gap:28px;align-content:start}`
    // ── Productkaarten ──
    + `${s} .shop-wn-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 10px}`
    + `${s} .shop-wn-card{display:block;color:var(--shop-text);text-decoration:none;min-width:0}`
    + `${s} .shop-wn-card-media{position:relative;display:flex;aspect-ratio:4/5;overflow:hidden;background:var(--shop-surface)}`
    + `${s} .shop-wn-card-media img{width:100%;height:100%;object-fit:cover;display:block;flex:none}`
    // Op een telefoon veeg je door de foto's; met een muis komt de tweede foto bij aanwijzen.
    + `@media (hover:none){${s} .shop-wn-card-media[data-two="1"]{overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}${s} .shop-wn-card-media::-webkit-scrollbar{display:none}${s} .shop-wn-card-media img{scroll-snap-align:start}}`
    + `@media (hover:hover){${s} .shop-wn-card-media img{position:absolute;inset:0;transition:opacity .5s ease,transform 1.2s cubic-bezier(.2,.7,.2,1)}${s} .shop-wn-card-img2{opacity:0}`
    + `${s} .shop-wn-card:hover .shop-wn-card-media[data-two="1"] .shop-wn-card-img2{opacity:1}${s} .shop-wn-card:hover .shop-wn-card-media img{transform:scale(1.02)}}`
    + `${s} .shop-wn-tag{position:absolute;left:8px;top:8px;z-index:1;background:var(--shop-bg);color:var(--shop-text);font-size:12px;letter-spacing:.03em;padding:4px 8px;line-height:1.3}`
    + `${s} .shop-wn-tag[data-kind="sale"]{color:var(--shop-sale)}${s} .shop-wn-tag[data-kind="out"]{color:var(--shop-muted)}`
    + `${s} .shop-wn-card-body{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;padding:10px 0 0;font-size:14px;line-height:1.35}`
    + `${s} .shop-wn-card-title{grid-column:1/-1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`
    + `${s} .shop-wn-card-price{color:var(--shop-muted);font-variant-numeric:tabular-nums;display:flex;flex-wrap:wrap;gap:0 6px;min-width:0}`
    + `${s} .shop-wn-price--sale{color:var(--shop-sale)!important}${s} .shop-wn-old{color:var(--shop-muted);font-size:13px}${s} .shop-wn-from{color:var(--shop-muted)}`
    + `${s} .shop-wn-dots{display:inline-flex;align-items:center;gap:4px;justify-self:end}${s} .shop-wn-dots i{width:12px;height:12px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.18)}${s} .shop-wn-dots small{font-size:12px;color:var(--shop-muted)}`
    // Asymmetrisch raster (homepage).
    + `${s} .shop-wn-masonry{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 10px}`
    + `${s} .shop-wn-masonry .shop-wn-card[data-shape="big"],${s} .shop-wn-masonry .shop-wn-card[data-shape="wide"]{grid-column:span 2}`
    + `${s} .shop-wn-masonry .shop-wn-card[data-shape="wide"] .shop-wn-card-media{aspect-ratio:3/2}`
    // ── Secties ──
    + `${s} .shop-wn-section{max-width:var(--shop-max);margin:0 auto 72px;padding:0 16px;box-sizing:border-box}`
    + `${s} .shop-wn-h2{${head}font-size:clamp(30px,4vw,48px);line-height:1.05;margin:0 0 22px;text-wrap:balance}`
    + `${s} .shop-wn-head{display:flex;align-items:baseline;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:22px}${s} .shop-wn-head .shop-wn-h2{margin:0}`
    + `${s} .shop-wn-muted{color:var(--shop-muted);line-height:1.6}`
    + `${s} .shop-wn-kicker{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--shop-muted);margin:0 0 14px}`
    + `${s} .shop-wn-look-link{${tap}color:inherit;text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:1px;font-size:15px}`
    + `${s} .shop-wn-promise{font-size:14px;line-height:1.5;margin:0 0 16px}`
    // Kamerbeeld met stippen.
    + `${s} .shop-wn-look{margin:0 0 72px}`
    + `${s} .shop-wn-look-scene{position:relative;overflow:hidden;background:var(--shop-surface)}`
    + `${s} .shop-wn-look-scene>img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover}`
    + `${s} .shop-wn-look[data-layout="full"] .shop-wn-look-scene>img{aspect-ratio:4/5;max-height:calc(100svh - 56px)}`
    // Donkere ondergrond onder een foto met tekst erop: leesbaar zolang de foto laadt, en in de donkere stand blijft het vlak donker.
    + (nieuw ? `${s} .shop-wn-look[data-layout="full"] .shop-wn-look-scene,${s} .shop-wn-cathead:not([data-img="0"]) .shop-wn-cathero:has(>img){background:#16120c}` : '')
    + `${s} .shop-wn-look-shade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(to top,rgba(22,18,12,.84) 0%,rgba(22,18,12,.58) 34%,rgba(22,18,12,0) 70%)}`
    + `${s} .shop-wn-look[data-layout="full"] .shop-wn-look-text{position:absolute;left:0;right:0;bottom:0;padding:0 16px 22px;color:#f8f5ef;pointer-events:none}`
    + `${s} .shop-wn-look[data-layout="full"] .shop-wn-look-text a{pointer-events:auto}`
    + `${s} .shop-wn-look-text h1,${s} .shop-wn-look-text h2{${head}font-weight:300;font-size:clamp(34px,6vw,84px);line-height:1;letter-spacing:-.025em;max-width:14ch;margin:0 0 10px;text-wrap:balance}`
    + `${s} .shop-wn-look-text p{max-width:42ch;font-size:16px;line-height:1.5;margin:0 0 6px}`
    + `${s} .shop-wn-look[data-layout="split"]{max-width:var(--shop-max);margin:0 auto 72px;padding:0 16px;box-sizing:border-box;display:grid;gap:20px}`
    + `${s} .shop-wn-look[data-layout="split"] .shop-wn-look-text p{color:var(--shop-muted)}`
    + `${s} .shop-wn-dot{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;border:0;padding:0;background:none;cursor:pointer;z-index:2;display:flex;align-items:center;justify-content:center}`
    + `${s} .shop-wn-dot span{width:18px;height:18px;border-radius:50%;background:rgba(248,245,239,.92);box-shadow:0 0 0 6px rgba(248,245,239,.32),0 2px 10px rgba(0,0,0,.25);transition:transform .2s ease}`
    + `${s} .shop-wn-dot[aria-expanded="true"] span,${s} .shop-wn-dot:hover span{transform:scale(1.2)}`
    + (nieuw ? `@media (max-width:700px){${s} .shop-wn-look[data-layout="full"] .shop-wn-dot[data-laag]{display:none}}` : '') // daar staat de tekst met de link
    + `@media (prefers-reduced-motion:no-preference){${s} .shop-wn-dot span{animation:shop-wn-breathe 2.8s ease-in-out infinite}${s} .shop-wn-dot:nth-of-type(2n) span{animation-delay:1.1s}}`
    + `@keyframes shop-wn-breathe{0%,100%{box-shadow:0 0 0 6px rgba(248,245,239,.32),0 2px 10px rgba(0,0,0,.25)}50%{box-shadow:0 0 0 11px rgba(248,245,239,.12),0 2px 10px rgba(0,0,0,.25)}}`
    // Kaartje bij een stip: op een telefoon onderin het scherm (duim), op een groter scherm naast de stip.
    + `${s} .shop-wn-hotcard{position:absolute;z-index:6;background:var(--shop-bg);color:var(--shop-text);box-shadow:0 18px 50px -12px rgba(30,24,16,.45);width:340px;padding:16px;display:grid;grid-template-columns:110px minmax(0,1fr);gap:14px;outline:none;transform:translate(26px,-50%);animation:shop-wn-fade .2s ease-out both}`
    + `${s} .shop-wn-hotcard[data-side="left"]{transform:translate(calc(-100% - 26px),-50%)}`
    + `@keyframes shop-wn-up{from{transform:translateY(16px);opacity:0}to{transform:none;opacity:1}}`
    + `${s} .shop-wn-hotcard-close{position:absolute;right:2px;top:2px;width:44px;height:44px;border:0;background:none;font-size:24px;color:var(--shop-text);cursor:pointer}`
    + `${s} .shop-wn-hotcard-media img{width:110px;height:138px;object-fit:cover;display:block;background:var(--shop-surface)}`
    + `${s} .shop-wn-hotcard-text{display:flex;flex-direction:column;gap:6px;min-width:0;padding-right:30px}`
    + `${s} .shop-wn-hotcard-title{${head}font-size:20px;line-height:1.15;color:var(--shop-text);text-decoration:none}`
    + `@media (max-width:699px){${s} .shop-wn-hotcard-media img{width:96px;height:120px}${s} .shop-wn-hotcard{position:fixed;left:8px!important;right:8px;bottom:8px;top:auto!important;width:auto;z-index:95;padding:14px;grid-template-columns:96px minmax(0,1fr);transform:none!important;animation:shop-wn-up .25s ease-out both}}`
    // Regels in een kamerlijst.
    + `${s} .shop-wn-rows{list-style:none;margin:0;padding:0;border-top:1px solid var(--shop-border)}`
    + `${s} .shop-wn-row{display:grid;grid-template-columns:72px minmax(0,1fr);gap:14px;padding:12px 0;border-bottom:1px solid var(--shop-border)}`
    + `${s} .shop-wn-row-media img{width:72px;height:90px;object-fit:cover;display:block;background:var(--shop-surface)}`
    + `${s} .shop-wn-row-text{display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-width:0}`
    + `${s} .shop-wn-row-title{${tap}color:var(--shop-text);text-decoration:none;font-size:15px;line-height:1.3}`
    + `${s} .shop-wn-row-price{font-size:14px;color:var(--shop-muted);font-variant-numeric:tabular-nums}`
    + `${s} .shop-wn-row-choose{${tap}color:var(--shop-text);font-size:14px;text-decoration:underline;text-underline-offset:4px}`
    + `${s} .shop-wn-quick{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:2px}`
    + `${s} .shop-wn-quick select{height:44px;border:1px solid var(--shop-border);background:var(--shop-bg);color:var(--shop-text);padding:0 8px;max-width:100%}`
    + `${s} .shop-wn-quick-btn{height:44px;padding:0 16px;border:1px solid var(--shop-text);background:var(--shop-text);color:var(--shop-bg);font:inherit;font-size:14px;cursor:pointer;border-radius:var(--shop-radius)}`
    + `${s} .shop-wn-quick[data-compact="1"] .shop-wn-quick-btn{background:transparent;color:var(--shop-text)}`
    + `${s} .shop-wn-quick-btn:disabled{opacity:.5;cursor:default}${s} .shop-wn-quick-err{color:var(--shop-sale);font-size:13px;margin:0;flex-basis:100%}`
    + `${s} .shop-wn-added{font-size:14px;margin:4px 0 0}${s} .shop-wn-added a{color:var(--shop-text);font-weight:600;${tap}}`
    // Shop de kamer.
    + `${s} .shop-wn-roomtabs{display:flex;gap:4px 22px;overflow-x:auto;scrollbar-width:none;margin:0 -16px 18px;padding:0 16px;border-bottom:1px solid var(--shop-border)}${s} .shop-wn-roomtabs::-webkit-scrollbar{display:none}`
    + `${s} .shop-wn-roomtabs button{flex:none;height:48px;border:0;border-bottom:2px solid transparent;margin-bottom:-1px;background:none;color:var(--shop-muted);font:inherit;font-size:17px;cursor:pointer;padding:0}`
    + `${s} .shop-wn-roomtabs button[aria-selected="true"]{color:var(--shop-text);border-bottom-color:var(--shop-text)}`
    + `${s} .shop-wn-roompanel{display:grid;gap:18px}`
    + `${s} .shop-wn-roomimg{margin:0 -16px;background:var(--shop-surface)}${s} .shop-wn-roomimg img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover}`
    + `${s} .shop-wn-roomside{display:flex;flex-direction:column;gap:14px}`
    // Categorieën als lijst namen.
    + `${s} .shop-wn-names ul{list-style:none;margin:0;padding:0;border-top:1px solid var(--shop-border)}`
    + `${s} .shop-wn-names a{display:flex;align-items:baseline;gap:6px;${head}font-size:28px;padding:12px 0;border-bottom:1px solid var(--shop-border);color:var(--shop-text);text-decoration:none}`
    + `${s} .shop-wn-names sup{font-family:var(--shop-font-body);font-size:13px;color:var(--shop-muted)}`
    // Redactioneel stuk.
    + `${s} .shop-wn-edit{display:grid;gap:28px}`
    + `${s} .shop-wn-edit-h{${head}font-weight:300;font-size:clamp(34px,5vw,68px);line-height:1.02;letter-spacing:-.02em;margin:0 0 18px;max-width:16ch;text-wrap:balance}`
    + `${s} .shop-wn-edit-text p{font-size:17px;line-height:1.7;max-width:46ch;margin:0 0 14px;color:var(--shop-muted)}`
    + `${s} .shop-wn-edit-media{margin:0}${s} .shop-wn-edit-media img{width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;display:block}`
    // Vragen.
    + `${s} .shop-wn-faq{display:grid;gap:12px;align-items:start}`
    + `${s} .shop-wn-q{border-top:1px solid var(--shop-border)}${s} .shop-wn-q:last-child{border-bottom:1px solid var(--shop-border)}`
    + `${s} .shop-wn-q summary{list-style:none;cursor:pointer;padding:16px 40px 16px 0;position:relative;font-size:17px;line-height:1.4;min-height:44px;box-sizing:border-box}${s} .shop-wn-q summary::-webkit-details-marker{display:none}`
    + `${s} .shop-wn-q summary::after{content:"";position:absolute;right:6px;top:50%;width:10px;height:10px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:translateY(-70%) rotate(45deg)}`
    + `${s} .shop-wn-q[open] summary::after{transform:translateY(-25%) rotate(225deg)}${s} .shop-wn-q p{margin:0 0 20px;color:var(--shop-muted);line-height:1.65;max-width:60ch}`
    // ── Categoriekop en filterlade ──
    + `${s} .shop-wn-crumbs{font-size:14px;color:var(--shop-muted);display:flex;flex-wrap:wrap;align-items:center;gap:0 8px}${s} .shop-wn-crumbs a{${tap}justify-content:center;min-width:44px;color:var(--shop-muted);text-decoration:none}${s} .shop-wn-crumbs a:hover{color:var(--shop-text)}`
    + `${s} .shop-wn-cathead{margin:0 0 24px}`
    // Wachtplek voor de kop (WonenCategoryWait) en een hoofdvak van minstens één scherm: de footer springt niet omhoog
    // en weer omlaag terwijl de pagina laadt.
    + `${s} .shop-wn-cathead-wacht .shop-wn-crumbs,${s} .shop-wn-cathead-wacht .shop-wn-catlinks{min-height:44px}`
    + `${s} .shop-wn-cathero-vak{aspect-ratio:4/3}`
    + `${s} main{min-height:calc(100svh - 56px)}`
    + `${s} .shop-wn-cathero{position:relative;margin:4px -16px 0;background:var(--shop-surface);overflow:hidden}`
    + `${s} .shop-wn-cathero img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover}`
    + `${s} .shop-wn-cathero::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(22,18,12,.82),rgba(22,18,12,.5) 38%,rgba(22,18,12,0) 72%);pointer-events:none}`
    + `${s} .shop-wn-cathead[data-img="0"] .shop-wn-cathero::after{display:none}${s} .shop-wn-cathead[data-img="0"] .shop-wn-cathero{background:none;margin:0}`
    + `${s} .shop-wn-cathero-text{position:absolute;left:16px;right:16px;bottom:16px;z-index:1;color:#f8f5ef}`
    + `${s} .shop-wn-cathead[data-img="0"] .shop-wn-cathero-text{position:static;color:var(--shop-text)}`
    + `${s} .shop-wn-cattitle{${head}font-weight:300;font-size:clamp(40px,6vw,88px);line-height:1;letter-spacing:-.025em;margin:0 0 6px}`
    + `${s} .shop-wn-cathero-text p{margin:0;font-size:15px}`
    + `${s} .shop-wn-catintro{font-size:17px;line-height:1.6;max-width:56ch;margin:18px 0 0;color:var(--shop-muted)}`
    + `${s} .shop-wn-catlinks{list-style:none;margin:14px -16px 0;padding:0 16px;display:flex;gap:0 22px;overflow-x:auto;scrollbar-width:none}${s} .shop-wn-catlinks::-webkit-scrollbar{display:none}`
    + `${s} .shop-wn-catlinks a{${tap}justify-content:center;min-width:44px;flex:none;white-space:nowrap;color:var(--shop-text);text-decoration:none;font-size:16px;border-bottom:1px solid var(--shop-border)}${s} .shop-wn-catlinks a:hover{border-bottom-color:currentColor}`
    + `${s} .shop-wn-catlinks sup{color:var(--shop-muted);font-size:12px;margin-left:3px}`
    // Filters: een knop boven de producten; open = een lade van links met een donkere laag over de rest.
    + (nieuw ? `${s} .shop-filters{flex:0 0 100%!important;max-width:none!important;min-width:0!important}`
      + `${s} .shop-filters>button:first-child,${s} .shop-lijst-balk>.shop-filter-knop{width:auto!important;min-height:44px;padding:0 20px!important;border:1px solid var(--shop-text)!important;background:transparent!important;color:var(--shop-text)!important;border-radius:999px!important;font-size:15px!important}${s} .shop-filter-dicht.shop-filter-dicht{display:inline-flex!important;align-items:center}`
      + `@media (min-width:801px){${s} div:has(>.shop-filters){position:relative}${s} .shop-filters:has(>button[aria-expanded="false"]){position:absolute;left:0;top:0;z-index:1}${s} .shop-lijstkop{min-height:46px;padding-left:180px}}`
      + `${s} .shop-filters:has(>button[aria-expanded="true"]){position:fixed;inset:0 auto 0 0;width:min(420px,92vw);z-index:95;background:var(--shop-bg);overflow-y:auto;padding:16px 20px 40px;box-sizing:border-box;box-shadow:0 0 0 100vmax rgba(22,18,12,.45);margin:0}`
      + `${s} .shop-filters:has(>button[aria-expanded="true"])>button:first-child{margin-bottom:12px!important}`
      + `${s} .shop-filters label{min-height:40px;display:flex;align-items:center}` : `${s} aside[aria-label="Filters"]{flex:0 0 100%!important;max-width:none!important;min-width:0!important}`
      + `${s} aside[aria-label="Filters"]>button:first-child,${s} .shop-lijst-balk>.shop-filter-knop{width:auto!important;min-height:44px;padding:0 20px!important;border:1px solid var(--shop-text)!important;background:transparent!important;color:var(--shop-text)!important;border-radius:999px!important;font-size:15px!important}${s} .shop-filter-dicht.shop-filter-dicht{display:inline-flex;align-items:center}`
      + `${s} aside[aria-label="Filters"]:has(>button[aria-expanded="true"]){position:fixed;inset:0 auto 0 0;width:min(420px,92vw);z-index:95;background:var(--shop-bg);overflow-y:auto;padding:16px 20px 40px;box-sizing:border-box;box-shadow:0 0 0 100vmax rgba(22,18,12,.45);margin:0}`
      + `${s} aside[aria-label="Filters"]:has(>button[aria-expanded="true"])>button:first-child{margin-bottom:12px!important}`
      + `${s} aside[aria-label="Filters"] label{min-height:40px;display:flex;align-items:center}`)
    // ── Productpagina: galerij links, vast paneel rechts ──
    + `${s} .shop-wn-pdp{display:flex;flex-direction:column;gap:22px;margin-top:6px}`
    + `${s} .shop-wn-pdp-main{display:contents}${s} .shop-wn-gallery,${s} .shop-wn-swipehint{order:1}${s} .shop-wn-buy{order:2}${s} .shop-wn-details{order:3}`
    + `${s} .shop-wn-gallery{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -16px;padding:0 16px;gap:8px;scrollbar-width:none}${s} .shop-wn-gallery::-webkit-scrollbar{display:none}`
    + `${s} .shop-wn-shot{flex:0 0 88%;scroll-snap-align:center;margin:0;position:relative;background:var(--shop-surface);overflow:hidden}${s} .shop-wn-gallery[data-count="1"] .shop-wn-shot{flex-basis:100%}`
    + `${s} .shop-wn-shot img{width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;display:block}`
    + `${s} .shop-wn-swipehint{font-size:13px;color:var(--shop-muted);margin:-14px 0 0}`
    + `${s} .shop-wn-videothumb{width:100%!important;height:72px!important}`
    + `${s} .shop-wn-buy{display:flex;flex-direction:column;gap:16px;min-width:0}`
    + `${s} .shop-wn-brandlink{${tap}font-size:13px;letter-spacing:.1em;text-transform:uppercase;color:var(--shop-muted);text-decoration:none;margin-bottom:-14px;align-self:flex-start}`
    + `${s} .shop-wn-title{${head}font-weight:300;font-size:clamp(32px,3.2vw,48px);line-height:1.04;letter-spacing:-.02em;margin:0;text-wrap:balance}`
    + `${s} .shop-wn-pricerow{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px 12px}${s} .shop-wn-price{font-size:22px;font-variant-numeric:tabular-nums}`
    + `${s} .shop-wn-pricerow .shop-wn-old{font-size:16px}${s} .shop-wn-vat{font-size:13px;color:var(--shop-muted)}`
    + `${s} .shop-wn-material{margin:0;font-size:15px;line-height:1.5}${s} .shop-wn-material span{color:var(--shop-muted);margin-right:6px}`
    + `${s} .shop-wn-label{display:flex;justify-content:space-between;align-items:baseline;gap:12px;font-size:14px;font-weight:600;margin-bottom:10px}`
    + `${s} .shop-wn-variants{display:grid;gap:8px}`
    + `${s} .shop-wn-variant{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;column-gap:10px;text-align:left;min-height:56px;padding:8px 14px;border:1px solid var(--shop-border);background:transparent;color:var(--shop-text);font:inherit;font-size:15px;cursor:pointer;border-radius:var(--shop-radius)}`
    + `${s} .shop-wn-variant .shop-wn-variant-name{grid-column:2}${s} .shop-wn-variant small{grid-column:2;color:var(--shop-muted);font-size:13px}`
    + `${s} .shop-wn-variant .shop-wn-swatch{grid-row:1/span 2}`
    + `${s} .shop-wn-variant:hover{border-color:var(--shop-text)}${s} .shop-wn-variant[aria-pressed="true"]{border-color:var(--shop-text);box-shadow:inset 0 0 0 1px var(--shop-text)}${s} .shop-wn-variant:disabled{opacity:.5;cursor:default}`
    + `${s} .shop-wn-swatch{width:18px;height:18px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(0,0,0,.18)}`
    + `${s} .shop-wn-buydims{border:1px solid var(--shop-border);padding:14px 14px 8px;display:flex;flex-direction:column;align-items:flex-start}`
    + `${s} .shop-wn-textlink{${tap}color:var(--shop-text);font-size:14px;text-decoration:underline;text-underline-offset:4px}`
    + `${s} .shop-wn-dims{width:100%;max-width:420px;height:auto;display:block;overflow:visible}`
    + `${s} .shop-wn-dims-shape{fill:none;stroke:var(--shop-text);stroke-width:1.3;stroke-linejoin:round}${s} .shop-wn-dims-back{stroke:var(--shop-muted);stroke-width:1}`
    + `${s} .shop-wn-dims-line{stroke:var(--shop-accent);stroke-width:1}${s} .shop-wn-dims-seat{stroke:var(--shop-accent);stroke-width:1;stroke-dasharray:4 4}`
    + `${s} .shop-wn-dims-text{fill:var(--shop-text);font-family:var(--shop-font-body);font-size:13px}`
    + `${s} .shop-wn-facts{margin:0;border-top:1px solid var(--shop-border)}`
    + `${s} .shop-wn-facts>div{display:grid;grid-template-columns:104px minmax(0,1fr);gap:12px;padding:11px 0;border-bottom:1px solid var(--shop-border);font-size:15px}`
    + `${s} .shop-wn-facts dt{color:var(--shop-muted)}${s} .shop-wn-facts dd{margin:0}`
    // Koopknop blijft op een telefoon onderin in beeld (duimbereik).
    + (nieuw ? `@media (max-width:960px){${s}:has(.shop-wn-addrow) .shop-hulpknop{bottom:104px}}${s} .shop-wn-addrow{display:flex;gap:10px;position:sticky;bottom:0;z-index:5;background:var(--shop-bg);margin:0 -16px;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--shop-border)}` : `${s} .shop-wn-addrow{display:flex;gap:10px;position:sticky;bottom:0;z-index:5;background:var(--shop-bg);margin:0 -16px;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));border-top:1px solid var(--shop-border)}`)
    + `${s} .shop-wn-addrow select{width:76px;height:52px;border:1px solid var(--shop-border);background:var(--shop-bg);color:var(--shop-text);padding:0 10px;border-radius:var(--shop-radius)}`
    + `${s} .shop-wn-add{flex:1;height:52px;border:0;background:var(--shop-primary);color:var(--shop-button-text);font:inherit;font-size:16px;cursor:pointer;border-radius:var(--shop-radius)}${s} .shop-wn-add:hover{opacity:.9}`
    + `${s} .shop-wn-samples{background:var(--shop-surface);padding:14px 16px}${s} .shop-wn-samples p{margin:0 0 8px;font-size:15px;line-height:1.45}${s} .shop-wn-samples b{font-weight:600}`
    + `${s} .shop-wn-secondary{display:flex;flex-wrap:wrap;gap:0 22px}`
    + `${s} .shop-wn-textbtn{${tap}background:none!important;border:0!important;padding:0!important;color:var(--shop-text)!important;font:inherit;font-size:14px;cursor:pointer;text-decoration:underline;text-underline-offset:4px;text-decoration-color:var(--shop-border);width:auto!important;box-shadow:none!important}`
    + `${s} .shop-wn-textbtn:hover,${s} .shop-wn-textbtn[aria-pressed="true"]{text-decoration-color:currentColor}`
    + `${s} .shop-wn-msg{font-size:14px}${s} .shop-wn-msg a{color:var(--shop-text);font-weight:600}`
    + `${s} .shop-wn-note{font-size:14px;color:var(--shop-muted);margin:0}${s} .shop-wn-note a{color:var(--shop-text)}`
    + `${s} .shop-wn-buy button:not(.shop-wn-variant):not(.shop-wn-add):not(.shop-wn-quick-btn),${s} .shop-wn-buy a:not(.shop-wn-brandlink){min-height:44px}`
    + `${s} .shop-wn-pdp-wrap button:not(.shop-wn-dot):not(.shop-wn-hotcard-close),${s} .shop-wn-pdp-wrap select{min-height:44px}`
    + `${s} .shop-wn-details{margin:40px 0 0;border-top:1px solid var(--shop-border)}`
    + `${s} .shop-wn-block{padding:28px 0;border-bottom:1px solid var(--shop-border)}`
    + `${s} .shop-wn-block>h2{${head}font-size:26px;line-height:1.15;margin:0 0 14px}`
    + `${s} .shop-wn-desc{font-size:16.5px;line-height:1.75;white-space:pre-line;max-width:62ch;margin-bottom:14px}`
    + `${s} .shop-wn-table{display:grid;grid-template-columns:minmax(104px,auto) minmax(0,1fr);margin:0;font-size:15px}`
    + `${s} .shop-wn-table dt{color:var(--shop-muted);padding:11px 18px 11px 0;border-bottom:1px solid var(--shop-border)}${s} .shop-wn-table dd{margin:0;padding:11px 0;border-bottom:1px solid var(--shop-border)}`
    + `${s} .shop-wn-set{margin:56px 0 24px}`
    + `${s} .shop-wn-setlist{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 10px}`
    + `${s} .shop-wn-setlist li{display:flex;flex-direction:column;gap:6px;min-width:0}`
    // ── Footer ──
    + `${s} .shop-wn-footer{background:var(--shop-primary);color:var(--shop-button-text);margin-top:72px}`
    + `${s} .shop-wn-footer a{color:inherit;text-decoration:none;opacity:.86}${s} .shop-wn-footer a:hover{opacity:1;text-decoration:underline;text-underline-offset:3px}`
    + `${s} .shop-wn-footer-main{max-width:var(--shop-max);margin:0 auto;padding:48px 16px 28px;box-sizing:border-box;display:grid;grid-template-columns:1fr 1fr;gap:28px 20px}`
    + `${s} .shop-wn-footer-about{grid-column:1/-1}`
    + `${s} .shop-wn-footer-name{${head}font-weight:300;font-size:40px;line-height:1;margin:0 0 16px}`
    + `${s} .shop-wn-footer-about p{opacity:.86;line-height:1.6;max-width:42ch;margin:0 0 12px;font-size:15px}${s} .shop-wn-footer-about address{font-style:normal;font-size:15px;line-height:1.75;opacity:.9}`
    + `${s} .shop-wn-footer-h{font-family:var(--shop-font-body);font-size:13px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;opacity:.7;margin:6px 0 6px}`
    + `${s} .shop-wn-footer ul{list-style:none;margin:0;padding:0}${s} .shop-wn-footer li{margin:0;font-size:15px}`
    + `${s} .shop-wn-footer li a,${s} .shop-wn-footer-about a{${tap}min-width:44px}`
    + `${s} .shop-wn-footer-bottom{max-width:var(--shop-max);margin:0 auto;padding:18px 16px 32px;box-sizing:border-box;border-top:1px solid rgba(255,255,255,.18);display:flex;flex-wrap:wrap;gap:12px 28px;align-items:center;justify-content:space-between;font-size:14px}`
    + `${s} .shop-wn-pay{display:flex!important;flex-wrap:wrap;gap:6px}${s} .shop-wn-pay li{border:1px solid rgba(255,255,255,.3);padding:4px 8px;font-size:12px}`
    + `${s} .shop-wn-legal{display:flex;flex-wrap:wrap;gap:0 18px;align-items:center;opacity:.9}`
    + `${s} .shop-wn-legal a,${s} .shop-wn-legal button{${tap}background:none;border:0;padding:0;color:inherit;font:inherit;cursor:pointer;text-decoration:underline;text-underline-offset:3px}`
    + `${s} .shop-wn-footer-settings{display:flex;gap:8px;flex-wrap:wrap;align-items:center}`
    + `${s} .shop-wn-footer-settings select,${s} .shop-wn-footer-settings button{min-height:44px!important;min-width:44px;font-size:16px!important;padding:0 10px!important}`
    // ── Vanaf een tablet ──
    + `@media (min-width:700px){`
    + `${s} .shop-wn-bar{padding:0 16px;height:68px}${s} .shop-wn-menubtn span{display:inline}${s} .shop-wn-brand{font-size:30px}`
    + `${s} .shop-wn-tools a[href$="/account"]{display:inline-flex!important}`
    + `${s} .shop-wn-panel-body{padding:32px 24px 64px;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:64px}${s} .shop-wn-panel-row a{font-size:clamp(34px,4vw,52px)}`
    + `${s} .shop-wn-grid{grid-template-columns:var(--shop-grid,repeat(3,minmax(0,1fr)));gap:48px 20px}`
    + `${s} .shop-wn-card-body{font-size:15px;padding-top:12px}${s} .shop-wn-tag{left:12px;top:12px}`
    + `${s} .shop-wn-masonry{grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-flow:dense;gap:48px 20px}`
    + `${s} .shop-wn-masonry .shop-wn-card[data-shape="big"]{grid-column:span 2;grid-row:span 2}`
    + `${s} .shop-wn-masonry .shop-wn-card[data-shape="big"] .shop-wn-card-media{aspect-ratio:auto;height:calc(100% - 40px);min-height:420px}`
    + `${s} .shop-wn-section{padding:0 24px;margin-bottom:112px}${s} .shop-wn-look{margin-bottom:112px}`
    + `${s} .shop-wn-look[data-layout="full"] .shop-wn-look-scene>img{aspect-ratio:16/9;max-height:calc(100svh - 68px);min-height:520px}`
    + `${s} .shop-wn-look[data-layout="full"] .shop-wn-look-text{max-width:var(--shop-max);margin:0 auto;padding:0 24px 48px;box-sizing:border-box}`
    + `${s} .shop-wn-look-text p{font-size:17px}`
    + `${s} .shop-wn-look[data-layout="split"]{padding:0 24px;grid-template-columns:minmax(0,1.7fr) minmax(280px,1fr);grid-template-areas:"text text" "scene rows";gap:28px 40px;align-items:start;margin-bottom:112px}`
    + `${s} .shop-wn-look[data-layout="split"] .shop-wn-look-text{grid-area:text}${s} .shop-wn-look[data-layout="split"] .shop-wn-look-scene{grid-area:scene}${s} .shop-wn-look[data-layout="split"] .shop-wn-rows{grid-area:rows}`
    + `${s} .shop-wn-look[data-layout="split"] .shop-wn-look-scene>img{aspect-ratio:3/2}`
    + `${s} .shop-wn-roomtabs{margin:0 0 24px;padding:0}${s} .shop-wn-roomtabs button{font-size:20px}`
    + `${s} .shop-wn-roompanel{grid-template-columns:minmax(0,1.5fr) minmax(280px,1fr);gap:40px;align-items:start}${s} .shop-wn-roomimg{margin:0}${s} .shop-wn-roomimg img{aspect-ratio:3/2}`
    + `${s} .shop-wn-edit{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:72px;align-items:center}${s} .shop-wn-edit[data-img="0"]{grid-template-columns:minmax(0,820px)}`
    + `${s} .shop-wn-edit[data-side="left"] .shop-wn-edit-media{order:-1}${s} .shop-wn-edit-media{margin-top:80px}`
    + `${s} .shop-wn-faq{grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:64px}`
    + `${s} .shop-wn-cathero{margin:8px 0 0}${s} .shop-wn-cathero img{aspect-ratio:21/8}${s} .shop-wn-cathero-vak{aspect-ratio:21/8}${s} .shop-wn-cathero-text{left:32px;bottom:28px}`
    + `${s} .shop-wn-catlinks{margin:18px 0 0;padding:0;flex-wrap:wrap}`
    + `${s} .shop-wn-setlist{grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}`
    + `${s} .shop-wn-footer-main{padding:80px 24px 48px;grid-template-columns:minmax(260px,1.6fr) repeat(auto-fit,minmax(150px,1fr));gap:40px}${s} .shop-wn-footer-about{grid-column:auto}`
    + `${s} .shop-wn-footer-bottom{padding:20px 24px 40px}}`
    // ── Vanaf een laptop: galerij links in twee kolommen, paneel rechts vast ──
    + `@media (min-width:1000px){`
    + `${s} .shop-wn-pdp{display:grid;grid-template-columns:minmax(0,1.55fr) minmax(360px,1fr);gap:56px;align-items:start}${s} .shop-wn-pdp-main{display:block;min-width:0}`
    + `${s} .shop-wn-gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;overflow:visible;margin:0;padding:0}`
    + `${s} .shop-wn-shot{flex:none}${s} .shop-wn-shot:first-child,${s} .shop-wn-gallery[data-count="2"] .shop-wn-shot,${s} .shop-wn-gallery[data-count="4"] .shop-wn-shot:last-child,${s} .shop-wn-gallery[data-count="6"] .shop-wn-shot:last-child{grid-column:span 2}`
    + `${s} .shop-wn-swipehint{display:none}`
    + (nieuw ? `${s} .shop-wn-buy{align-self:end;position:sticky;bottom:24px;min-height:calc(100vh - 116px)}` : `${s} .shop-wn-buy{position:sticky;top:92px;max-height:calc(100vh - 110px);overflow-y:auto;scrollbar-width:thin;padding-right:4px}`) // hoger dan het scherm: schuift mee tot de onderkant in beeld is
    + `${s} .shop-wn-addrow{position:static;margin:0;padding:0;border:0;background:none}`
    + `${s} .shop-wn-block{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:40px;padding:40px 0}${s} .shop-wn-block>h2{margin:0}`
    + `${s} .shop-wn-details{margin-top:64px}}`
    + `@media (prefers-reduced-motion:reduce){${s} .shop-wn-card-media img{transition:none!important;transform:none!important}${s} .shop-wn-panel,${s} .shop-wn-hotcard{animation:none!important}}`;
}

// Binnenpagina's en rijen in de stijl Wonen (waarden voor front/vormCss.js): een lookbook. Grote dunne koppen, velden
// met alleen een onderlijn en staande productfoto's, ook in de winkelwagen.
export const wonenVorm = (s) => vormWaarden(s, {
  rand: 'clamp(16px,1.7vw,24px)',
  'kop-letter': 0.44, kop: 'clamp(44px,7vw,104px)', 'kop-dik': 300, 'kop-spatie': '-.035em', 'kop-regel': 0.96, 'kop-onder': 'clamp(28px,4.4vw,64px)', kop2: 'clamp(26px,2.5vw,36px)', 'kop2-dik': 400, 'kop2-spatie': '-.018em', kop3: '19px',
  'vlak-rand': 0, 'vlak-boven': '1px solid var(--shop-text)', 'vlak-pad': '24px 0 8px', 'bon-pad': 'clamp(26px,3vw,44px)', veld: 'transparent', 'veld-dikte': '0 0 1px', 'veld-hoek': 0, 'veld-pad': '10px 0', 'tekst-dikte': '1px', 'tekst-pad': '12px 14px', 'label-dik': 500, 'knop-hoog': '54px', 'knop-dik': 500,
  'foto-hoek': 0, 'foto-lucht': 0, 'foto-pas': 'cover', 'foto-meng': 'normal', kaart: '280px', 'kaart-dik': 400, 'merk-bg': 'transparent', 'merk-tekst': 'var(--shop-accent)', 'merk-rand': 0, mand: '136px', 'mand-verh': '4/5',
})
  + `${s} .shop-bonregel.shop-bontotaal,${s} .shop-wcard-naam,${s} .shop-rubrieken a{font-family:var(--shop-font-heading);font-weight:400}${s} .shop-bonregel.shop-bontotaal{font-size:27px;font-variant-numeric:lining-nums}${s} .shop-wcard-naam{font-size:19px;line-height:1.2}${s} .shop-rubrieken a{font-size:26px;min-height:64px}${s} .shop-badge{padding:0}`;
