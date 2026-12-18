import { AudioLines, Headphones, Keyboard, Radio } from 'lucide-react';

import { Eyebrow } from '@/shared/ui/eyebrow';
import { HeadingIcon } from '@/shared/ui/heading-icon';

export function Info() {
  return (
    <aside
      className="flex flex-col gap-[14px] max-[1050px]:col-span-full max-[1050px]:grid max-[1050px]:grid-cols-[1.4fr_1fr] max-[1050px]:items-start max-[700px]:col-auto max-[700px]:flex"
      aria-label="Radio information"
    >
      <section
        className="rounded-[13px] border border-[#e8e9e3] bg-white p-5"
        id="about"
      >
        <div className="flex items-center justify-between gap-2">
          <div>
            <Eyebrow className="mb-1">THE SOUND BEHIND IT</Eyebrow>
            <h2 className="m-0 text-lg font-semibold tracking-tight text-[#30362f]">
              About the radio
            </h2>
          </div>
          <HeadingIcon>
            <Headphones size={17} />
          </HeadingIcon>
        </div>
        <div className="relative mt-4 grid h-[121px] place-items-center overflow-hidden rounded-[9px] border border-[#edf0e9] bg-[radial-gradient(ellipse_at_50%_48%,#f6f8ef,transparent_59%),linear-gradient(135deg,#f3f5ee,#e8ede2)]">
          <div className="absolute h-20 w-[140px] rounded-[50%] bg-[rgb(176_194_147_/_22%)] blur-[25px]" />
          <div className="relative grid size-[88px] place-items-center rounded-full border border-white/30 bg-[repeating-radial-gradient(circle_at_center,#273d34_0,#273d34_2px,#30473c_2.5px,#30473c_3.5px)] shadow-[0_7px_17px_rgb(36_57_43_/_18%)]">
            <div className="absolute inset-[13px] rounded-full border border-white/[8%]" />
            <div className="relative grid size-[34px] place-items-center rounded-full border border-white/20 bg-[#a7b97e] text-[#293d32]">
              <AudioLines size={19} />
            </div>
          </div>
          <span className="absolute right-2.5 bottom-2 font-mono text-2xs tracking-wider text-[#7d8b72]">
            SIDE A · DEEP WORK
          </span>
        </div>
        <h3 className="mt-4 mb-1.5 text-base font-semibold tracking-tight text-[#394137]">
          Music for a quieter mind.
        </h3>
        <p className="m-0 text-sm leading-relaxed text-[#81867d]">
          Handpicked instrumental sounds to help you settle in and stay present.
          No lyrics, no interruptions — just room to think.
        </p>
        <div className="mt-4 flex items-center gap-2.5 border-t border-[#eff0ec] pt-3.5">
          <span className="grid size-8 place-items-center rounded-lg bg-[#f1f4eb] text-[#7b8d5c]">
            <Radio size={15} />
          </span>
          <span className="grid gap-0.5">
            <strong className="text-sm font-semibold text-[#555d50]">
              Curated for focus
            </strong>
            <small className="text-xs text-[#969b91]">
              Instrumental · always on
            </small>
          </span>
        </div>
      </section>

      <section className="rounded-[13px] border border-[#e8e9e3] bg-white p-[17px_18px_15px]">
        <div className="flex items-center justify-between gap-2">
          <div>
            <Eyebrow className="mb-1">QUICK ACCESS</Eyebrow>
            <h2 className="m-0 text-base font-semibold tracking-tight text-[#30362f]">
              Keyboard shortcut
            </h2>
          </div>
          <Keyboard size={16} className="text-[#7c8968]" />
        </div>
        <div className="mt-4 flex items-center justify-between text-sm text-[#686f64]">
          <span>Play or pause</span>
          <kbd className="min-w-[56px] rounded-[5px] border border-[#e5e7df] border-b-2 bg-[#fafbf8] px-2 py-1 text-center font-mono text-xs text-[#5b6355]">
            SPACE
          </kbd>
        </div>
        <p className="mt-3 mb-0 text-xs text-[#9a9e96]">
          A small shortcut to a deeper focus.
        </p>
      </section>
    </aside>
  );
}
