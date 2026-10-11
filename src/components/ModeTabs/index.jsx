import { useRef } from 'react';
import * as styles from './ModeTabs.styles';

export const MODES = [
  { id: 'preset', label: 'Signature bowls' },
  { id: 'custom', label: 'Build your own' },
];

export default function ModeTabs({ mode, onChange }) {
  const refs = useRef([]);

  const onKeyDown = (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const index = MODES.findIndex((m) => m.id === mode);
    const step = event.key === 'ArrowRight' ? 1 : -1;
    const next = (index + step + MODES.length) % MODES.length;
    onChange(MODES[next].id);
    refs.current[next]?.focus();
  };

  return (
    <styles.TabList role="tablist" aria-label="Bowl mode" onKeyDown={onKeyDown}>
      {MODES.map((m, i) => (
        <styles.Tab
          key={m.id}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          role="tab"
          id={`tab-${m.id}`}
          aria-controls={`panel-${m.id}`}
          aria-selected={mode === m.id}
          tabIndex={mode === m.id ? 0 : -1}
          $active={mode === m.id}
          onClick={() => onChange(m.id)}
        >
          {m.label}
        </styles.Tab>
      ))}
    </styles.TabList>
  );
}
