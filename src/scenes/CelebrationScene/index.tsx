import { motion } from 'framer-motion';
import Balloon from '../../components/Balloon';
import FloatingHearts from '../../components/FloatingHearts';
import './styles.css';


const BALLOONS = [
  { color: 'pink', left: '6%', delay: 0, duration: 18 },
  { color: 'lavender', left: '18%', delay: 1.2, duration: 20 },
  { color: 'sky', left: '32%', delay: 0.6, duration: 17 },
  { color: 'gold', left: '50%', delay: 2, duration: 22 },
  { color: 'coral', left: '66%', delay: 0.3, duration: 19 },
  { color: 'pink', left: '80%', delay: 1.8, duration: 21 },
  { color: 'lavender', left: '92%', delay: 0.9, duration: 16 },
];

export default function CelebrationScene() {
  return (
    <div className="celebration">
      <div className="celebration__bg" />
      <FloatingHearts count={14} />
      {BALLOONS.map((b, i) => (
        <Balloon key={i} {...b} size={52 + (i % 3) * 10} />
      ))}
      <div className="celebration__stars" aria-hidden="true">
        {Array.from({ length: 30 }).map((_, i) => (
          <span key={i} className="celebration__star" style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 23) % 90}%`,
            animationDelay: `${(i % 8) * 0.3}s`,
          }} />
        ))}
      </div>
      <motion.div
        className="celebration__text"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        <h2>Праздник начинается! 🎉</h2>
        <p>Самое интересное ещё впереди!</p>
      </motion.div>
    </div>
  );
}