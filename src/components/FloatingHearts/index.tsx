import { motion } from 'framer-motion';
import './styles.css';

interface Props {
  count?: number;
  trigger?: number;
}

const HEARTS = ['❤️', '💖', '💗', '💕', '💞'];

export default function FloatingHearts({ count = 18, trigger = 0 }: Props) {
  const items = Array.from({ length: count });
  return (
    <div className="floating-hearts" aria-hidden="true">
      {items.map((_, i) => {
        const left = (i * 37 + 11) % 100;
        const duration = 6 + (i % 5) * 1.5;
        const delay = (i % 7) * 0.6;
        const size = 14 + (i % 4) * 6;
        const emoji = HEARTS[i % HEARTS.length];
        return (
          <motion.span
            key={`${trigger}-${i}`}
            className="floating-hearts__item"
            style={{ left: `${left}%`, fontSize: size }}
            initial={{ y: '110vh', opacity: 0, rotate: 0 }}
            animate={{ y: '-15vh', opacity: [0, 1, 1, 0], rotate: [0, 15, -10, 0] }}
            transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
          >
            {emoji}
          </motion.span>
        );
      })}
    </div>
  );
}