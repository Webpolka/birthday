import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, Music, Music2 } from 'lucide-react';
import IntroScene from './scenes/IntroScene';
import CelebrationScene from './scenes/CelebrationScene';
import CakeScene from './scenes/CakeScene';
import December25Scene from './scenes/December25Scene';
import FinaleScene from './scenes/FinaleScene';
import ConfettiEffect from './components/ConfettiEffect';
import MusicPlayer from './components/MusicPlayer';
import FullscreenButton from './components/FullscreenButton';
import { useAudio } from './hooks/useAudio';
import { useFullscreen } from './hooks/useFullscreen';
import config from './config/birthday';
import './styles/globals.css';
import './styles/animations.css';

type Scene = 'intro' | 'explosion' | 'celebration' | 'cake' | 'december25' | 'finale';

export default function App() {
  const audio = useAudio(config.audioSrc);
  const { enter: enterFs } = useFullscreen();
  const [scene, setScene] = useState<Scene>('intro');
  const [explosionConfetti, setExplosionConfetti] = useState(false);
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const schedule = (ms: number, cb: () => void) => {
    clearTimer();
    timerRef.current = window.setTimeout(cb, ms);
  };

  const handleOpen = async () => {
    // Must be triggered by user click for audio + fullscreen
    enterFs().catch(() => {});
    audio.play();
    setExplosionConfetti(true);
    setScene('explosion');
  };

  const restart = () => {
    clearTimer();
    audio.stop();
    setExplosionConfetti(false);
    setScene('intro');
  };

  useEffect(() => {
    if (scene === 'explosion') {
      schedule(config.sceneDurations.explosion, () => setScene('celebration'));
    } else if (scene === 'celebration') {
      schedule(config.sceneDurations.celebration, () => setScene('cake'));
    } else if (scene === 'cake') {
      schedule(config.sceneDurations.cake, () => setScene('december25'));
    }

    return clearTimer;
  }, [scene]);

  const showControls = scene !== 'intro';

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        {scene === 'intro' && (
          <motion.div key="intro" className="scene-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            <IntroScene onOpen={handleOpen} />
          </motion.div>
        )}
        {scene === 'explosion' && (
          <motion.div key="explosion" className="scene-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <div className="explosion-scene">
              <div className="explosion-scene__bg" />
              <ConfettiEffect active={explosionConfetti} variant="burst" />
              <motion.h1
                className="explosion-scene__title"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                🎉 Сюрприз! 🎉
              </motion.h1>
            </div>
          </motion.div>
        )}
        {scene === 'celebration' && (
          <motion.div key="celebration" className="scene-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            <CelebrationScene />
          </motion.div>
        )}
        {scene === 'cake' && (
          <motion.div key="cake" className="scene-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            <CakeScene />
          </motion.div>
        )}
        {scene === 'december25' && (
          <motion.div key="december25" className="scene-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            <December25Scene onNext={() => setScene('finale')} />
          </motion.div>
        )}
        {scene === 'finale' && (
          <motion.div key="finale" className="scene-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
            <FinaleScene onRestart={restart} />
          </motion.div>
        )}
      </AnimatePresence>

      {showControls && (
        <div className="app__controls">
          <button
            className="icon-btn"
            onClick={() => audio.toggle()}
            aria-label={audio.playing ? 'Пауза' : 'Воспроизвести'}
            disabled={!audio.available}
          >
            {audio.playing ? <Music2 size={18} /> : <Music size={18} />}
          </button>
          <FullscreenButton />
          <button className="icon-btn" onClick={restart} aria-label="Запустить снова">
            <RotateCcw size={18} />
          </button>
        </div>
      )}

      {showControls && (
        <div className="app__player">
          <MusicPlayer audio={audio} />
        </div>
      )}
    </div>
  );
}