/** @jsxImportSource preact */
import type { Match, EpocaCmp } from '../lib/compare-concept';

interface Cell {
  label: string;
  status: Match | EpocaCmp;
}

interface Props {
  cells: Cell[];
}

function cellClass(status: string): string {
  switch (status) {
    case 'correct': return 'fy-cell filled correct';
    case 'partial': return 'fy-cell filled partial';
    case 'wrong': return 'fy-cell filled wrong';
    // earlier/later are "wrong" for the cell color (they apply only to the época cell),
    // but they get an arrow indicator on top of a neutral wrong-style cell.
    case 'earlier':
    case 'later': return 'fy-cell filled wrong';
    default: return 'fy-cell';
  }
}

function arrow(status: string): string | null {
  if (status === 'earlier') return '↓';
  if (status === 'later') return '↑';
  return null;
}

export default function GuessRow({ cells }: Props) {
  return (
    <div class="fy-row">
      {cells.map((c, i) => {
        const arr = arrow(c.status);
        return (
          <div key={i} class={cellClass(c.status)}>
            {c.label}
            {arr && <span class="arrow">{arr}</span>}
          </div>
        );
      })}
    </div>
  );
}
