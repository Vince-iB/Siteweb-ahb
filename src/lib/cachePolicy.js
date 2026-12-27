// Next.js can hand back an old entry while it refreshes it. After a quiet period that entry
// may be hours old, so beyond this limit the page waits for a fresh read instead.
export const MAX_AGE_MS=10*60*1000;
export async function pickRead(entry,now,load){return now-entry.at<=MAX_AGE_MS?entry.value:load();}
