// Compare the local fixture date with the clock in Avignon, including DST.
export function sheetEligible(match, now = new Date()) {
  if (match.home_score == null || match.away_score == null ||
      /annul|report|à venir|programm|en cours/i.test(match.match_status || '')) return false;
  if (!match.match_date) return true;
  const local = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).format(now);
  return match.match_date + ' ' + (match.match_time || '00:00').slice(0,5) <= local;
}

// The federation can assign the final URL before the PDF exists.
export async function publishedSheet(url, request = fetch) {
  if (!url) return;
  let reader;
  try {
    const response = await request(url, {
      headers: {Range: 'bytes=0-4'}, redirect: 'error', cache: 'no-store',
      signal: AbortSignal.timeout(3000)
    });
    reader = response.body?.getReader();
    if (!reader || ![200,206].includes(response.status)) return;
    let prefix = '';
    while (prefix.length < 5) {
      const {done, value} = await reader.read();
      if (done) return;
      prefix += String.fromCharCode(...value.subarray(0,5-prefix.length));
    }
    if (prefix === '%PDF-') return url;
  } catch {
    // A federation outage must never interrupt the match page.
  } finally {
    reader?.cancel().catch(() => {});
  }
}

// Explicit team preference wins, including over stale data. Legacy snapshots
// expose sections only when their already-authorized payload is present.
/** @param {{show_federal_sheet?:boolean, show_federal_referees?:boolean,show_federal_lineups?:boolean,sheet_url?:string|null,referees?:string[]|null,lineups?:{home?:unknown[],away?:unknown[]}|null}} match */
export function federalVisibility(match) {
  const lineups = !!(match.lineups?.home?.length || match.lineups?.away?.length);
  return {
    sheet: match.show_federal_sheet ?? !!match.sheet_url,
    referees: match.show_federal_referees ?? !!match.referees?.some(Boolean),
    lineups: (match.show_federal_lineups ?? lineups) && lineups
  };
}
