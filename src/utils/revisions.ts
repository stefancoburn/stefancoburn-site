// Essays are treated as drawing revisions: the oldest essay is REV A, the next
// REV B, and so on (AA, AB… after Z). Ties on date are broken by id so letters
// stay stable between builds.
export function revLetter(index: number): string {
  let n = index, s = '';
  do { s = String.fromCharCode(65 + (n % 26)) + s; n = Math.floor(n / 26) - 1; } while (n >= 0);
  return s;
}

export function withRevisions<T extends { id: string; data: { date: string } }>(essays: T[]) {
  const asc = [...essays].sort(
    (a, b) => new Date(a.data.date).getTime() - new Date(b.data.date).getTime() || a.id.localeCompare(b.id)
  );
  const rev = new Map(asc.map((e, i) => [e.id, revLetter(i)]));
  // newest first, each with its letter
  return asc.reverse().map((e) => ({ essay: e, rev: rev.get(e.id)! }));
}

export function shortDate(d: string): string {
  const dt = new Date(d);
  const mon = dt.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }).toUpperCase();
  return `${String(dt.getUTCDate()).padStart(2, '0')} ${mon} ${String(dt.getUTCFullYear()).slice(2)}`;
}
