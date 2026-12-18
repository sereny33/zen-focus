import { Check, Radio, Sparkles, Volume2 } from 'lucide-react';

import { ambiences, stations } from '@/shared/api';
import { Eyebrow } from '@/shared/ui/eyebrow';
import { HeadingIcon } from '@/shared/ui/heading-icon';
import { SectionLabel } from '@/shared/ui/section-label';

type ControlsProps = {
  station: string;
  setStation: (station: string) => void;
  selectedAmbiences: string[];
  toggleAmbience: (ambience: string) => void;
  volume: number;
  setVolume: (volume: number) => void;
};

export function Controls({
  station,
  setStation,
  selectedAmbiences,
  toggleAmbience,
  volume,
  setVolume,
}: ControlsProps) {
  const currentStation =
    stations.find((item) => item.name === station) ?? stations[0];

  return (
    <aside
      className="rounded-[13px] border border-[#e8e9e3] bg-white p-[21px_19px_19px] max-[700px]:p-5"
      aria-label="Radio controls"
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <Eyebrow className="mb-1">MAKE IT YOURS</Eyebrow>
          <h2 className="m-0 text-lg font-semibold tracking-tight text-[#30362f]">
            Sound mixer
          </h2>
        </div>
        <HeadingIcon>
          <Sparkles size={17} />
        </HeadingIcon>
      </div>

      <div className="mt-6">
        <SectionLabel>
          <span>RADIO STATION</span>
          <Radio size={15} className="text-[#92998c]" />
        </SectionLabel>
        <label className="relative mt-2.5 block">
          <select
            className="h-10 w-full appearance-none rounded-[7px] border border-[#e8e9e3] bg-white py-0 pr-9 pl-3 text-sm text-[#343a32] outline-none focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#9db66e]"
            value={station}
            onChange={(event) => setStation(event.target.value)}
            aria-label="Radio station"
          >
            {stations.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute top-[7px] right-3 text-xl text-[#858b80]">
            ⌄
          </span>
        </label>
        <p className="mt-2 mb-0 text-xs text-[#9a9e96]">
          {currentStation.genre}
        </p>
      </div>

      <div className="mt-6">
        <SectionLabel>
          <span>AMBIENT LAYERS</span>
          <span className="grid h-5 min-w-5 place-items-center rounded-md bg-[#f1f3eb] px-1.5 font-sans text-xs tracking-normal text-[#768a55]">
            {selectedAmbiences.length}
          </span>
        </SectionLabel>
        <p className="mt-1.5 mb-0 text-xs text-[#9a9e96]">
          Add a little atmosphere.
        </p>
        <div className="mt-3 grid gap-1 max-[700px]:grid-cols-2">
          {ambiences.map(({ name, detail, icon: Icon }) => {
            const selected = selectedAmbiences.includes(name);
            return (
              <button
                className={`flex min-h-[50px] w-full items-center gap-2.5 rounded-lg border p-2 text-left transition-colors hover:bg-[#f8f9f5] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#9db66e] max-[700px]:gap-2 ${
                  selected
                    ? 'border-[#e8ecdf] bg-[#f5f7f0]'
                    : 'border-transparent bg-transparent'
                }`}
                key={name}
                type="button"
                aria-pressed={selected}
                onClick={() => toggleAmbience(name)}
              >
                <span
                  className={`grid size-8 shrink-0 place-items-center rounded-lg ${
                    selected
                      ? 'bg-[#e8eedb] text-[#718748]'
                      : 'bg-[#f2f3ef] text-[#858d7d]'
                  }`}
                >
                  <Icon size={16} strokeWidth={1.8} />
                </span>
                <span className="grid min-w-0 gap-0.5">
                  <span className="text-sm font-semibold text-[#41473e]">
                    {name}
                  </span>
                  <span className="overflow-hidden text-ellipsis text-xs whitespace-nowrap text-[#9a9e95] max-[700px]:max-w-[90px]">
                    {detail}
                  </span>
                </span>
                <span
                  className={`ml-auto grid size-[18px] shrink-0 place-items-center rounded-[5px] text-[#748a4e] ${
                    selected
                      ? 'border border-[#dfe7d2] bg-[#e8eedb]'
                      : 'border border-[#e5e7e0]'
                  }`}
                >
                  {selected && <Check size={13} strokeWidth={2.5} />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 border-t border-[#eff0ec] pt-4">
        <SectionLabel>
          <span>MASTER VOLUME</span>
          <span className="font-mono text-xs tracking-normal text-[#57664a]">
            {volume}%
          </span>
        </SectionLabel>
        <div className="mt-3 flex items-center gap-2.5 text-[#81897a]">
          <Volume2 size={16} />
          <input
            className="w-full cursor-pointer accent-[#82985b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9db66e]"
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(event) => setVolume(Number(event.target.value))}
            aria-label="Master volume"
          />
        </div>
      </div>
    </aside>
  );
}
