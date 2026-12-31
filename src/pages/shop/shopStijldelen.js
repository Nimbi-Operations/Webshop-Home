// Deel van ShopPage.jsx (de winkel, /shop/:slug): onderdelen die pas laden als ze nodig zijn (afrekenen, bedankt, retourportaal en de branchestijlen).
import { uitStijl } from './front/stijlen'; // stijlen per branche, los geladen
import { luiePagina } from './front/luiePagina'; // pagina's die pas laden als iemand ze opent

const CheckoutPlus = luiePagina(() => import('./checkout/CheckoutPlus'));
const ThankYouPlus = luiePagina(() => import('./checkout/ThankYouPlus'));
const ReturnPortal = luiePagina(() => import('./returns/ReturnPortal'));

// Onderdelen van de branchestijlen: pas opgehaald als het thema van de winkel de stijl gebruikt (front/stijlen.js).
const WonenProductGrid = uitStijl('wonen', 'WonenProductGrid');
const WonenProductView = uitStijl('wonen', 'WonenProductView');
const WonenCategoryNav = uitStijl('wonen', 'WonenCategoryNav');
const WonenCategoryWait = uitStijl('wonen', 'WonenCategoryWait');

export {
  CheckoutPlus, ThankYouPlus, ReturnPortal, WonenProductGrid, WonenProductView, WonenCategoryNav, WonenCategoryWait
};
