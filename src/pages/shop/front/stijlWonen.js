// Alles van de stijl Wonen dat de winkel gebruikt, in één apart bestand (laden via front/stijlen.js).
import { wonenCss, wonenVorm } from './wonenCss';
import { nieuweVorm } from './vorm';

export { WonenHeader, WonenFooter } from './WonenChrome';
export { WonenProductGrid } from './WonenCards';
export { WonenProductView } from './WonenProduct';
export { WonenCategoryNav, WonenCategoryWait, renderWonenSection, WONEN_SECTION_TYPES } from './WonenSections';
export const css = (scope, layout) => wonenCss(scope, nieuweVorm(layout)) + (nieuweVorm(layout) ? wonenVorm(scope) : '');
export { keuzeNaam } from './wonenKit';
