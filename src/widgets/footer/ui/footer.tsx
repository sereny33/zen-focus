export function Footer() {
  return (
    <footer className="mx-auto flex min-h-[59px] w-[calc(100%-72px)] max-w-[1320px] flex-wrap items-center justify-between gap-2 border-t border-[#e8e9e3] text-xs text-[#91968c] max-[700px]:min-h-[55px] max-[700px]:w-[calc(100%-36px)]">
      <span>Made for the moments that matter.</span>
      <span className="font-mono text-xs tracking-wider text-[#858c7e]">
        ZEN FOCUS RADIO{' '}
        <span className="mx-1 text-[#aab393]" aria-hidden="true">
          ·
        </span>{' '}
        MADE FOR DEEP WORK
      </span>
    </footer>
  );
}
