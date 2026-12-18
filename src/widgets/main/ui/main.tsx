import { AudioLines, Pause, Play, Waves } from 'lucide-react';

import { ambiences, stations } from '#/shared/api';
import { Eyebrow } from '#/shared/ui/eyebrow';

type MainProps = {
  station: string;
  playing: boolean;
  setPlaying: (value: boolean | ((current: boolean) => boolean)) => void;
  selectedAmbiences: string[];
};

export function MainContent({
  station,
  playing,
  setPlaying,
  selectedAmbiences,
}: MainProps) {
  const currentStation =
    stations.find((item) => item.name === station) ?? stations[0];

  return (
    <section className="relative flex min-h-[650px] flex-col items-center overflow-hidden rounded-[13px] border border-[#243b32] bg-[radial-gradient(ellipse_at_50%_40%,rgb(85_112_88_/_20%),transparent_48%),linear-gradient(155deg,#243c33_0%,#1d312a_58%,#1a2c25_100%)] p-[23px_26px_20px] text-[#f3f5ef] max-[1050px]:min-h-[650px] max-[700px]:min-h-[590px] max-[700px]:row-start-1 max-[700px]:p-5">
      <div className="relative flex w-full flex-wrap items-center justify-between gap-2.5">
        <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#dbe8c7]">
          <span className="size-1.5 rounded-full bg-[#9eb66a] shadow-[0_0_10px_rgb(172_203_123_/_60%)]" />
          {playing ? 'ON AIR' : 'READY WHEN YOU ARE'}
        </span>
        <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#87988a]">
          <AudioLines size={16} />
          HIGH QUALITY AUDIO
        </span>
      </div>

      <div className="relative mt-8 grid size-[222px] shrink-0 place-items-center max-[700px]:mt-[30px] max-[700px]:size-[204px]">
        <div
          className={`absolute inset-0 rounded-full border border-[rgb(205_225_173_/_10%)] ${
            playing ? 'animate-[pulse_5s_ease-in-out_infinite]' : ''
          }`}
        />
        <div
          className={`absolute inset-[18px] rounded-full border border-[rgb(205_225_173_/_14%)] ${
            playing ? 'animate-[pulse_5s_ease-in-out_400ms_infinite]' : ''
          }`}
        />
        <div
          className={`absolute inset-[38px] rounded-full border border-[rgb(205_225_173_/_18%)] ${
            playing ? 'animate-[pulse_5s_ease-in-out_800ms_infinite]' : ''
          }`}
        />
        <div className="grid size-[111px] place-items-center rounded-full border border-[rgb(205_225_173_/_21%)] bg-[radial-gradient(circle_at_38%_30%,rgb(176_199_134_/_22%),transparent_55%),#293e33] text-[#d6e5bb] shadow-[0_0_45px_rgb(154_183_107_/_12%),inset_0_0_24px_rgb(154_183_107_/_7%)] max-[700px]:size-[101px]">
          <AudioLines size={33} strokeWidth={1.5} />
        </div>
        <div className="absolute top-[30px] right-[34px] size-[5px] rounded-full bg-[#b6c98a] shadow-[0_0_13px_rgb(182_201_138_/_70%)]" />
        <div className="absolute bottom-10 left-[27px] size-[3px] rounded-full bg-[#b6c98a] opacity-70" />
      </div>

      <div className="relative mt-5 text-center">
        <Eyebrow className="mb-2 text-xs text-[#9eaf93]">
          NOW TUNING INTO
        </Eyebrow>
        <h2 className="m-0 text-2xl font-medium tracking-tight text-[#f5f6f1]">
          {currentStation.name}
        </h2>
        <p className="mt-1 mb-0 text-sm text-[#a4b0a1]">
          {currentStation.genre}
        </p>
      </div>

      <button
        className="relative mt-4 grid size-[54px] place-items-center rounded-full border-0 bg-[#d3e2b4] text-[#283c2f] transition-transform hover:scale-[1.06] hover:bg-[#e0edc7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d3e2b4]"
        type="button"
        onClick={() => setPlaying((current) => !current)}
        aria-label={playing ? 'Pause radio' : 'Play radio'}
      >
        {playing ? (
          <Pause size={21} fill="currentColor" />
        ) : (
          <Play size={21} fill="currentColor" className="ml-0.5" />
        )}
      </button>
      <p className="relative mt-2.5 mb-0 text-sm text-[#aab6a7]">
        {playing ? 'Enjoy the moment' : 'Press play to begin'}
      </p>

      <div className="relative mt-auto w-full border-t border-[rgb(226_238_218_/_13%)] pt-4">
        <div className="flex items-center justify-between font-mono text-xs tracking-wider text-[#a5b39a]">
          <span>IN YOUR MIX</span>
          <span className="text-[#839480]">
            {selectedAmbiences.length} LAYERS
          </span>
        </div>
        {selectedAmbiences.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {selectedAmbiences.map((name) => {
              const ambience = ambiences.find((item) => item.name === name);
              const Icon = ambience?.icon ?? Waves;
              return (
                <span
                  className="inline-flex items-center gap-2 rounded-md border border-[rgb(223_235_214_/_13%)] bg-white/[4%] px-2.5 py-1.5 text-sm text-[#d2dec6]"
                  key={name}
                >
                  <Icon size={15} />
                  {name}
                </span>
              );
            })}
          </div>
        ) : (
          <p className="mt-3 mb-0 text-sm text-[#aab6a7]">
            Choose a layer to shape your sound.
          </p>
        )}
      </div>
    </section>
  );
}
