/** @jsxImportSource preact */
import { useEffect, useState } from 'preact/hooks';

type Theme = 'light' | 'dark';

function readInitial(): Theme {
  try {
    const stored = localStorage.getItem('filosofy:theme') as Theme | null;
    if (stored === 'dark' || stored === 'light') return stored;
  } catch {}
  return 'light';
}

function apply(theme: Theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  try { localStorage.setItem('filosofy:theme', theme); } catch {}
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    const t = readInitial();
    setTheme(t);
    apply(t);
  }, []);

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    apply(next);
  }

  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
      title={isDark ? 'Tema claro' : 'Tema escuro'}
      style={{
        background: 'transparent',
        border: 'none',
        padding: '6px',
        margin: '0 0 0 8px',
        cursor: 'pointer',
        color: 'var(--ink-2)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '999px',
        transition: 'color .15s ease, background .15s ease',
      }}
      onMouseOver={(e) => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--carmim)'; }}
      onMouseOut={(e) => { (e.currentTarget as HTMLButtonElement).style.color = 'var(--ink-2)'; }}
    >
      {isDark ? (
        // Sun icon — currently dark, click to go light
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      ) : (
        // Moon icon — currently light, click to go dark
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  );
}
