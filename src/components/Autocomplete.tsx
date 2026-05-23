/** @jsxImportSource preact */
import { useState, useMemo, useRef, useEffect } from 'preact/hooks';

export interface Option {
  slug: string;
  nome: string;
  /** Optional metadata shown in the right side of the suggestion (e.g., "1882 · Niilismo") */
  meta?: string;
}

interface Props {
  options: Option[];
  onSelect: (slug: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

// Espaço mínimo abaixo do input pra justificar dropdown pra baixo. Abaixo disso, vira pra cima.
const FLIP_THRESHOLD_PX = 260;

export default function Autocomplete({ options, onSelect, placeholder, disabled }: Props) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [flipUp, setFlipUp] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return options.filter(o => o.nome.toLowerCase().includes(q)).slice(0, 8);
  }, [query, options]);

  // Recalcula a direção sempre que abre ou que filtra (quantidade muda)
  useEffect(() => {
    if (!open || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    setFlipUp(spaceBelow < FLIP_THRESHOLD_PX);
  }, [open, filtered.length]);

  function commit(opt: Option) {
    onSelect(opt.slug);
    setQuery('');
    setOpen(false);
  }

  const suggestStyle = flipUp
    ? { listStyle: 'none', margin: 0, padding: 0, top: 'auto', bottom: '52px' }
    : { listStyle: 'none', margin: 0, padding: 0 };

  return (
    <div class="fy-input-wrap" ref={wrapRef}>
      <input
        type="text"
        class="fy-input"
        value={query}
        disabled={disabled}
        placeholder={placeholder ?? 'Digite seu palpite…'}
        onInput={(e) => { setQuery((e.target as HTMLInputElement).value); setOpen(true); }}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onFocus={() => setOpen(true)}
      />
      {open && filtered.length > 0 && (
        <ul class="fy-suggest" style={suggestStyle}>
          {filtered.map(o => (
            <li
              key={o.slug}
              class="item"
              onMouseDown={() => commit(o)}
            >
              <span>{o.nome}</span>
              {o.meta && <span class="meta">{o.meta}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
