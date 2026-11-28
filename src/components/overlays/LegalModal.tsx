import { useRef } from 'preact/hooks';
import { CONTENT } from '../../i18n/content.ts';
import Icon from '../Icon.tsx';
import { useDialog, type LegalDoc, type UI } from '../ui.ts';

/** Impressum (§ 5 DDG), GDPR privacy policy and AGB in an accessible modal. */
export default function LegalModal({ ui, open, doc, onClose }: { ui: UI; open: boolean; doc: LegalDoc; onClose: () => void }) {
  const { t, lang } = ui;
  const panel = useRef<HTMLDivElement>(null);
  const onKey = useDialog(open, panel, onClose);
  const blocks = CONTENT.legal[doc][lang];
  return (
    <div class={`mdl${open ? ' open' : ''}`}>
      <button type="button" class="scrim" tabIndex={-1} aria-label={t.bk.close} onClick={onClose} />
      <div class="mdl-p" role="dialog" aria-modal="true" aria-labelledby="lg-h" ref={panel} onKeyDown={onKey}>
        <div class="drw-h glass">
          <div><h2 id="lg-h">{t.legal[doc]}</h2><small>{t.legal.sub}</small></div>
          <button type="button" class="x-btn" aria-label={t.bk.close} onClick={onClose}><Icon name="close" /></button>
        </div>
        <div class="mdl-b legal">{blocks.map((b) => <><h4>{b.h}</h4><p>{b.p}</p></>)}</div>
      </div>
    </div>
  );
}
