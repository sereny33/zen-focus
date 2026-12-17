import { AudioLines, CircleHelp } from 'lucide-react';

export function Header() {
  return (
    <header className="mx-auto flex h-[82px] w-[calc(100%-72px)] max-w-[1320px] items-center justify-between border-b border-[#e8e9e3] max-[700px]:h-[68px] max-[700px]:w-[calc(100%-36px)]">
      <a
        className="inline-flex items-center gap-2.5 text-[#252a25] no-underline"
        href="/"
        aria-label="Zen Focus home"
      >
        <span className="grid size-[35px] place-items-center rounded-[11px] bg-[#263d35] text-[#d7ed9f]">
          <AudioLines size={19} strokeWidth={2.2} />
        </span>
        <span className="text-xl font-bold tracking-tight">
          zen<span className="text-[#8ca65a]">.</span>focus
        </span>
      </a>
      <p className="m-0 text-sm text-[#858980] max-[700px]:hidden">
        A little more focus, a little less noise.
      </p>
      <a
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#555d53] no-underline hover:text-[#6c8543]"
        href="#about"
      >
        <CircleHelp size={16} />
        <span>How it works</span>
      </a>
    </header>
  );
}
