export type Mode = 'concept' | 'philosopher';
export type Status = 'playing' | 'won' | 'lost';

export interface GameState {
  guesses: string[];
  status: Status;
  solvedAt?: number;
}

function key(mode: Mode, date: string): string {
  return `filosofy:${mode}:${date}`;
}

function safeStorage(): Storage | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    return localStorage;
  } catch { return null; }
}

export function loadGame(mode: Mode, date: string): GameState | null {
  const s = safeStorage();
  if (!s) return null;
  try {
    const raw = s.getItem(key(mode, date));
    return raw ? JSON.parse(raw) as GameState : null;
  } catch { return null; }
}

export function saveGame(mode: Mode, date: string, state: GameState): void {
  const s = safeStorage();
  if (!s) return;
  try { s.setItem(key(mode, date), JSON.stringify(state)); } catch {}
}
