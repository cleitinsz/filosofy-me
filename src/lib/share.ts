import type { Mode } from './storage';

export type CellStatus = 'correct' | 'partial' | 'wrong' | 'earlier' | 'later';

function cellEmoji(status: CellStatus): string {
  switch (status) {
    case 'correct': return '🟩';
    case 'partial': return '🟨';
    case 'earlier': return '🔽';
    case 'later': return '🔼';
    case 'wrong':
    default: return '⬜';
  }
}

export interface FormatShareParams {
  mode: Mode;
  date: string;
  attempts: number;
  maxAttempts: number;
  solved: boolean;
  rows: CellStatus[][];
}

export function formatShare(p: FormatShareParams): string {
  const modeLabel = p.mode === 'concept' ? 'Conceito' : 'Filósofo';
  const score = p.solved ? `${p.attempts}/${p.maxAttempts}` : `X/${p.maxAttempts}`;
  const grid = p.rows.map(row => row.map(cellEmoji).join('')).join('\n');
  return `Filosofy · ${modeLabel} · ${formatDateBR(p.date)} · ${score}\n\n${grid}\n\nfilosofy.me`;
}

function formatDateBR(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y.slice(2)}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {}
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    return true;
  } catch {
    return false;
  }
}
