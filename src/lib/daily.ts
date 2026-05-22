export type DailyIndex = Record<string, string>;

export function encodeAnswer(slug: string): string {
  return Buffer.from(slug, 'utf8').toString('base64');
}

export function decodeAnswer(encoded: string): string {
  return Buffer.from(encoded, 'base64').toString('utf8');
}

export function pickForDate(index: DailyIndex, isoDate: string): string {
  if (index[isoDate]) return index[isoDate];
  const all = Object.values(index);
  if (all.length === 0) throw new Error('Daily index vazio');
  const hash = isoDate.split('-').reduce((a, c) => a + parseInt(c, 10), 0);
  return all[hash % all.length];
}

export function todayISO(now = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function encodeAnswerClient(slug: string): string {
  return btoa(unescape(encodeURIComponent(slug)));
}

export function decodeAnswerClient(encoded: string): string {
  return decodeURIComponent(escape(atob(encoded)));
}
