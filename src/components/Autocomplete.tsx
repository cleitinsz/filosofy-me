/** @jsxImportSource preact */
import { useState, useMemo } from 'preact/hooks';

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

export default function Autocomplete({ options, onSelect, placeholder, disabled }: Props) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return options.filter(o => o.nome.toLowerCase().includes(q)).slice(0, 8);
  }, [query, options]);

  function commit(opt: Option) {
    onSelect(opt.slug);
    setQuery('');
    setOpen(false);
  }

  return (
    <div class="fy-input-wrap">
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
        <ul class="fy-suggest" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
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
