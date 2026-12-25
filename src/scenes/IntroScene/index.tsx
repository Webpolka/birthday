import BirthdayButton from '../../components/BirthdayButton';
import config from '../../config/birthday';
import './styles.css';

interface Props {
  onOpen: () => void;
}

export default function IntroScene({ onOpen }: Props) {
  return (
    <div className="intro">
      <div className="intro__bg" />
      <div className="intro__particles" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className="intro__star" style={{
            left: `${(i * 41) % 100}%`,
            top: `${(i * 29) % 100}%`,
            animationDelay: `${(i % 6) * 0.5}s`,
            fontSize: `${8 + (i % 4) * 4}px`,
          }}>✦</span>
        ))}
      </div>
      <div className="intro__balloons" aria-hidden="true">
        {['pink', 'lavender', 'sky', 'gold', 'coral'].map((c, i) => (
          <span key={c} className={`intro__balloon intro__balloon--${c}`} style={{ left: `${10 + i * 17}%`, animationDelay: `${i * 0.8}s` }} />
        ))}
      </div>
      <div className="intro__content">
        <p className="intro__sub">{config.introSubtitle}</p>
        <h1 className="intro__title">{config.introTitle}</h1>
        <p className="intro__q">{config.introQuestion}</p>
        <BirthdayButton onClick={onOpen}>{config.openButton}</BirthdayButton>
        <p className="intro__hint">{config.openHint}</p>
      </div>
    </div>
  );
}