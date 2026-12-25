import { motion } from 'framer-motion';
import './styles.css';

interface Props {
  candles?: number;
}

export default function BirthdayCake({ candles = 5 }: Props) {
  return (
    <motion.div
      className="cake"
      initial={{ scale: 0.4, opacity: 0, y: 40 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 14 }}
    >
      <div className="cake__glow" />
      <div className="cake__plate" />
      <div className="cake__tier cake__tier--bottom" />
      <div className="cake__tier cake__tier--middle" />
      <div className="cake__tier cake__tier--top" />
      <div className="cake__cream cake__cream--bottom" />
      <div className="cake__cream cake__cream--middle" />
      <div className="cake__cream cake__cream--top" />
      <div className="cake__swirls" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className="cake__swirl" style={{ left: `${14 + i * 18}%` }} />
        ))}
      </div>
      <div className="cake__flowers" aria-hidden="true">
        {Array.from({ length: 4 }).map((_, i) => (
          <span key={i} className="cake__flower" style={{ left: `${22 + i * 19}%` }} />
        ))}
      </div>
      <div className="cake__candles">
        {Array.from({ length: candles }).map((_, i) => (
          <div key={i} className="cake__candle" style={{ left: `${(i + 1) * (100 / (candles + 1))}%` }}>
            <div className="cake__flame">
              <span className="cake__flame-core" />
              <span className="cake__spark" />
            </div>
          </div>
        ))}
      </div>
      <div className="cake__decor" />
    </motion.div>
  );
}