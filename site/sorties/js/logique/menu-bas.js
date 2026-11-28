// Barre de menu fixe en bas de l'écran (option CONFIG.menuBas) : entrées selon les droits, initiales vers le profil.
import { initiales } from './html.js';

// Vélo dessiné au trait (d'après l'icône « bike » de Tabler Icons, licence MIT) : plus lisible que l'emoji.
const ICONE_VELO = '<svg class="icone-velo" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="M12 19v-4l-3-3 5-4 2 3h3"/><circle cx="17" cy="5" r="1"/></svg>';

export function entreesMenuBas(cal) {
  const entrees = [{ id: 'sorties', href: '#/', icone: ICONE_VELO, libelle: 'Sorties', pastille: 0 }];
  if (cal.remorque && cal.remorque.active) {
    entrees.push({ id: 'remorque', href: '#/remorque', icone: '🚚', libelle: 'Remorque', pastille: Number(cal.remorque.attente) || 0 });
  }
  if (cal.est_admin) entrees.push({ id: 'admin', href: '#/admin', icone: '⚙', libelle: 'Admin', pastille: 0 });
  return { entrees, profil: { href: '#/profil', initiales: initiales(cal.moi.nom), nom: cal.moi.nom } };
}

export function entreeActive(hash) {
  const h = hash || '#/';
  if (h.startsWith('#/remorque')) return 'remorque';
  if (h.startsWith('#/admin')) return 'admin';
  if (h.startsWith('#/profil') || h.startsWith('#/personnes')) return 'profil';
  return 'sorties';
}
