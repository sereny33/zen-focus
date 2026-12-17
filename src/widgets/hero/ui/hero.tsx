import { Eyebrow } from '@/shared/ui/eyebrow';

export function Hero() {
  return (
    <section className="mb-8 flex items-end justify-between gap-5 max-[700px]:mb-6 max-[700px]:items-start">
      <div>
        <Eyebrow className="mb-2">YOUR SPACE TO FOCUS</Eyebrow>
        <h1 className="m-0 text-3xl leading-tight font-semibold tracking-tight text-[#273128] md:text-4xl">
          Find your frequency.
        </h1>
        <p className="mt-2.5 mb-0 text-base text-[#81867d] max-[700px]:max-w-[280px] max-[700px]:leading-relaxed">
          Settle in, tune out the noise, and get into your flow.
        </p>
      </div>
      <div className="mb-1 inline-flex items-center gap-2 rounded-full border border-[#e8e9e2] px-3.5 py-2 font-mono text-xs tracking-wider whitespace-nowrap text-[#777e72] max-[700px]:hidden">
        <span className="size-1.5 rounded-full bg-[#9eb66a]" />
        YOUR PERSONAL SOUNDSPACE
      </div>
    </section>
  );
}
