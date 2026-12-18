import { useEffect, useState } from 'react';
import { stations } from '@/shared/api';
import { Controls } from '@/widgets/controls';
import { Hero } from '@/widgets/hero';
import { Info } from '@/widgets/info';
import { MainContent } from '@/widgets/main';

export function Home() {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(42);
  const [station, setStation] = useState(stations[0].name);
  const [selectedAmbiences, setSelectedAmbiences] = useState([
    'Rainfall',
    'Forest',
  ]);

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      const target = event.target;
      if (
        event.code !== 'Space' ||
        target instanceof HTMLInputElement ||
        target instanceof HTMLSelectElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLButtonElement
      ) {
        return;
      }

      event.preventDefault();
      setPlaying((current) => !current);
    }

    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  function toggleAmbience(name: string) {
    setSelectedAmbiences((current) =>
      current.includes(name)
        ? current.filter((ambience) => ambience !== name)
        : [...current, name],
    );
  }

  return (
    <main className="mx-auto w-[calc(100%-72px)] max-w-[1320px] flex-1 py-12 max-[700px]:w-[calc(100%-36px)] max-[700px]:py-[35px]">
      <Hero />
      <div className="grid grid-cols-[minmax(228px,0.82fr)_minmax(360px,1.38fr)_minmax(240px,0.88fr)] items-stretch gap-[18px] max-[1050px]:grid-cols-[minmax(220px,0.85fr)_minmax(340px,1.25fr)] max-[700px]:grid-cols-1 max-[700px]:gap-[14px]">
        <Controls
          station={station}
          setStation={setStation}
          selectedAmbiences={selectedAmbiences}
          toggleAmbience={toggleAmbience}
          volume={volume}
          setVolume={setVolume}
        />
        <MainContent
          station={station}
          playing={playing}
          setPlaying={setPlaying}
          selectedAmbiences={selectedAmbiences}
        />
        <Info />
      </div>
    </main>
  );
}
