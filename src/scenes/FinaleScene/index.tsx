import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ConfettiEffect from '../../components/ConfettiEffect';
import FloatingHearts from '../../components/FloatingHearts';
import config from '../../config/birthday';
import './styles.css';

interface Props {
  onRestart: () => void;
}

const KISSES = ['💋', '😘', '❤️'];

export default function FinaleScene({ onRestart }: Props) {
  const [confettiActive, setConfettiActive] = useState(true);
  const [hugCount, setHugCount] = useState(0);
  const [showReaction, setShowReaction] = useState(false);
  const [kissBurst, setKissBurst] = useState(0);

  const handleHug = () => {
    setHugCount((c) => c + 1);
    setShowReaction(true);
    setKissBurst((c) => c + 1);
    setTimeout(() => setShowReaction(false), 2600);
  };

  const burstItems = Array.from({ length: 14 });

  return (
    <div className="finale">
      <div className="finale__bg" />
      <FloatingHearts count={18} trigger={hugCount} />
      <div className="finale__kisses" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, i) => {
          const left = (i * 41 + 7) % 100;
          const duration = 7 + (i % 4) * 1.2;
          const delay = (i % 6) * 0.7;
          const size = 16 + (i % 3) * 6;
          return (
            <motion.span
              key={`kiss-${i}`}
              className="finale__kiss"
              style={{ left: `${left}%`, fontSize: size }}
              initial={{ y: '110vh', opacity: 0 }}
              animate={{ y: '-15vh', opacity: [0, 0.9, 0.9, 0] }}
              transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
            >
              {KISSES[i % KISSES.length]}
            </motion.span>
          );
        })}
      </div>
      <ConfettiEffect active={confettiActive} variant="shower" onComplete={() => setConfettiActive(false)} />

      {hugCount > 0 && (
        <ConfettiEffect active variant="hearts" key={`hug-${hugCount}`} />
      )}

      <AnimatePresence>
        {kissBurst > 0 && (
          <motion.div
            key={`burst-${kissBurst}`}
            className="finale__burst"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 2, delay: 0.6 }}
            onAnimationComplete={() => setKissBurst(0)}
          >
            {burstItems.map((_, i) => {
              const angle = (i / burstItems.length) * Math.PI * 2;
              const distance = 120 + (i % 3) * 40;
              return (
                <motion.span
                  key={i}
                  className="finale__burst-item"
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.6 }}
                  animate={{
                    x: Math.cos(angle) * distance,
                    y: Math.sin(angle) * distance,
                    opacity: 0,
                    scale: 1.2,
                  }}
                  transition={{ duration: 1.6, ease: 'easeOut' }}
                >
                  {i % 2 === 0 ? '💋' : '❤️'}
                </motion.span>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="finale__content">
        <motion.h1
          className="finale__wish"
          initial={{ opacity: 0, y: 24, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          {config.finalWish}
        </motion.h1>

        <AnimatePresence>
          {showReaction && (
            <motion.p
              className="finale__reaction"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
            >
              {config.hugReaction}
            </motion.p>
          )}
        </AnimatePresence>

        <motion.div
          className="finale__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
        >
          <button className="finale__hug" onClick={handleHug}>
            {config.hugButton}
          </button>
          <button className="finale__restart" onClick={onRestart}>
            ЗАПУСТИТЬ СНОВА
          </button>
        </motion.div>
      </div>
    </div>
  );
}