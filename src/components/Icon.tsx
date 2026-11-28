import { ICON } from './ui.ts';

export default function Icon({ name, small, style }: { name: keyof typeof ICON; small?: boolean; style?: string }) {
  return (
    <svg class={small ? 'ic ic-sm' : 'ic'} viewBox="0 0 24 24" aria-hidden="true" style={style}>
      <path d={ICON[name]} />
    </svg>
  );
}
