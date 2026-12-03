export function Watermark({ word }: { word: string }) {
  return (
    <p
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-[0.1em] select-none whitespace-nowrap font-display text-[12rem] leading-none tracking-wider text-club-blue/[0.06] sm:text-[16rem]"
    >
      {word}
    </p>
  );
}
