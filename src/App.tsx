import { useEffect } from 'react';
import { useGame } from './core/store';
import { audio } from './core/audio';
import { Title, Setup } from './ui/Title';
import { WorldMap } from './ui/WorldMap';
import { Scene } from './ui/Scene';
import { SequencePlayer } from './ui/SequencePlayer';
import { Journal } from './ui/Journal';
import { CreditsSheet, LocalMap, MenuSheet, PostcardSheet, TimeSheet, Toast } from './ui/Overlays';

export function App() {
  const screen = useGame((s) => s.ui.screen);
  const overlay = useGame((s) => s.ui.overlay);
  const sequence = useGame((s) => s.ui.sequence);
  const settings = useGame((s) => s.save.settings);
  const city = useGame((s) => s.save.city);

  useEffect(() => {
    audio.setVolumes({ amb: settings.volAmb, music: settings.volMusic, sfx: settings.volSfx, quiet: settings.quiet });
    document.documentElement.lang = settings.lang === 'zh' ? 'zh-Hans' : 'en';
  }, [settings]);

  // Browsers only allow sound after a gesture; any first touch unlocks it.
  useEffect(() => {
    const unlock = () => audio.unlock();
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);
    return () => { window.removeEventListener('pointerdown', unlock); window.removeEventListener('keydown', unlock); };
  }, []);

  useEffect(() => {
    if (screen === 'title' || screen === 'setup') { audio.setAmbience('wind-open'); audio.setMusic('nordic'); }
  }, [screen]);

  return (
    <div className="app" data-lang={settings.lang}>
      {screen === 'title' && <Title />}
      {screen === 'setup' && <Setup />}
      {screen === 'world' && <WorldMap />}
      {screen === 'scene' && city && <Scene />}
      {sequence && <SequencePlayer />}
      {overlay === 'journal' && <Journal />}
      {overlay === 'map' && city && <LocalMap />}
      {overlay === 'menu' && <MenuSheet />}
      {overlay === 'credits' && <CreditsSheet />}
      {overlay === 'postcard' && city && <PostcardSheet />}
      {overlay === 'time' && city && <TimeSheet />}
      <Toast />
    </div>
  );
}
