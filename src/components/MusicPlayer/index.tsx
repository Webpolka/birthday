import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '../../hooks/useAudio';
import './styles.css';

interface Props {
  audio: ReturnType<typeof useAudio>;
}

function fmt(t: number) {
  if (!isFinite(t)) return '0:00';
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function MusicPlayer({ audio }: Props) {
  return (
    <div className="music-player">
      <div className="music-player__row">
        <button
          className="music-player__btn"
          onClick={() => audio.toggle()}
          aria-label={audio.playing ? 'Пауза' : 'Воспроизвести'}
          disabled={!audio.available}
        >
          {audio.playing ? <Pause size={18} /> : <Play size={18} />}
        </button>
        <div className="music-player__info">
          <div className="music-player__title">
            <Music size={14} />
            <span>birthday.mp3</span>
          </div>
          <div className="music-player__progress">
            <input
              type="range"
              min={0}
              max={audio.duration || 0}
              step={0.1}
              value={audio.currentTime}
              onChange={(e) => audio.seek(Number(e.target.value))}
              disabled={!audio.available}
              aria-label="Прогресс"
            />
          </div>
          <div className="music-player__times">
            <span>{fmt(audio.currentTime)}</span>
            <span>{fmt(audio.duration)}</span>
          </div>
        </div>
        <div className="music-player__vol">
          <button
            className="music-player__btn music-player__btn--sm"
            onClick={() => audio.toggleMute()}
            aria-label="Звук"
            disabled={!audio.available}
          >
            {audio.muted || audio.volume === 0 ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={audio.muted ? 0 : audio.volume}
            onChange={(e) => audio.setVolume(Number(e.target.value))}
            disabled={!audio.available}
            aria-label="Громкость"
            className="music-player__volrange"
          />
        </div>
      </div>
      {!audio.available && audio.error && (
        <div className="music-player__error">{audio.error}</div>
      )}
    </div>
  );
}
