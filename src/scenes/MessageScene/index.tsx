import { motion } from 'framer-motion';
import config from '../../config/birthday';
import './styles.css';

interface Props {
  onNext: () => void;
}

export default function MessageScene({ onNext }: Props) {
  const paragraphs = config.message.split('\\n\\n').filter(Boolean);
  return (
    <div className="message">
      <div className="message__bg" />
      <div className="message__card">
        {paragraphs.map((p, i) => (
          <motion.p
            key={i}
            className="message__p"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.9, duration: 0.8, ease: 'easeOut' }}
          >
            {p.split('\\n').map((line, j) => (
              <span key={j}>
                {line}
                {j < p.split('\\n').length - 1 && <br />}
              </span>
            ))}
          </motion.p>
        ))}
        <motion.button
          className="message__continue"
          onClick={onNext}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 + paragraphs.length * 0.9, duration: 0.6 }}
        >
          Продолжить
        </motion.button>
      </div>
    </div>
  );
}