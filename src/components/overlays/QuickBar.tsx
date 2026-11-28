import { siteConfig as CFG } from '../../config/siteConfig.ts';
import Icon from '../Icon.tsx';
import type { UI } from '../ui.ts';

/** Floating Call / WhatsApp / Google Maps triggers, offset above the iOS home indicator. */
export default function QuickBar({ ui }: { ui: UI }) {
  const { t } = ui;
  const c = CFG.clinic;
  return (
    <nav class="qb glass-dark" aria-label={t.qb.label}>
      <a href={`tel:${c.phone}`} aria-label={t.qb.call}><Icon name="phone" /></a>
      <a class="wa" href={`https://wa.me/${c.wa}?text=${encodeURIComponent(t.qb.waText)}`} target="_blank" rel="noopener noreferrer" aria-label={t.qb.wa}><Icon name="chat" /></a>
      <a href={`https://www.google.com/maps/search/?api=1&query=${c.lat}%2C${c.lng}`} target="_blank" rel="noopener noreferrer" aria-label={t.qb.maps}><Icon name="pin" /></a>
    </nav>
  );
}
