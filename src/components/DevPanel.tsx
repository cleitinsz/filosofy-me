/** @jsxImportSource preact */
import type { Mode } from '../lib/storage';

interface Option {
  slug: string;
  nome: string;
}

interface Props {
  mode: Mode;
  date: string;
  options: Option[];
}

export default function DevPanel({ mode, date, options }: Props) {
  const currentForce =
    typeof window !== 'undefined'
      ? new URL(window.location.href).searchParams.get('force')
      : null;

  function pick(slug: string) {
    if (!slug) return;
    const url = new URL(window.location.href);
    url.searchParams.set('force', slug);
    window.location.href = url.toString();
  }

  function reset() {
    const storageDate = currentForce ? `${date}:${currentForce}` : date;
    try {
      localStorage.removeItem(`filosofy:${mode}:${storageDate}`);
    } catch {}
    window.location.reload();
  }

  function clearForce() {
    const url = new URL(window.location.href);
    url.searchParams.delete('force');
    window.location.href = url.pathname;
  }

  return (
    <div style={{
      position: 'fixed', bottom: 16, right: 16, zIndex: 50,
      background: 'var(--bg-card)', border: '1px solid var(--rule)',
      borderRadius: 'var(--r-md)', padding: '12px 14px',
      boxShadow: '0 4px 16px rgba(0,0,0,0.08)', fontFamily: 'var(--sans)',
      fontSize: 12, display: 'flex', flexDirection: 'column', gap: 8,
      maxWidth: 280,
    }}>
      <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ink-3)' }}>
        Dev · {mode === 'concept' ? 'Conceito' : 'Filósofo'}
      </div>
      <select
        value={currentForce ?? ''}
        onChange={(e) => pick((e.target as HTMLSelectElement).value)}
        style={{
          fontFamily: 'var(--sans)', fontSize: 13, padding: '6px 8px',
          border: '1px solid var(--rule)', borderRadius: 'var(--r-sm)',
          background: 'var(--bg)', color: 'var(--ink)',
        }}
      >
        <option value="">Alvo do dia (padrão)</option>
        {options.map(o => (
          <option key={o.slug} value={o.slug}>{o.nome}</option>
        ))}
      </select>
      <div style={{ display: 'flex', gap: 6 }}>
        <button
          onClick={reset}
          style={{
            flex: 1, padding: '6px 10px', fontFamily: 'var(--sans)', fontSize: 12,
            border: '1px solid var(--carmim)', borderRadius: 'var(--r-sm)',
            background: 'transparent', color: 'var(--carmim)', cursor: 'pointer',
          }}
        >
          Resetar progresso
        </button>
        {currentForce && (
          <button
            onClick={clearForce}
            style={{
              padding: '6px 10px', fontFamily: 'var(--sans)', fontSize: 12,
              border: '1px solid var(--rule)', borderRadius: 'var(--r-sm)',
              background: 'transparent', color: 'var(--ink-2)', cursor: 'pointer',
            }}
          >
            Limpar
          </button>
        )}
      </div>
    </div>
  );
}
