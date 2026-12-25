import { motion } from 'framer-motion';
import './styles.css';

interface Props {
  color: string;
  left: string;
  delay: number;
  duration: number;
  size?: number;
}

const COLORS: Record<string, string> = {
  pink: 'linear-gradient(160deg, #ff8fb8 0%, #ff5e9c 60%, #ff3d8a 100%)',
  coral: 'linear-gradient(160deg, #ffb085 0%, #ff8a65 60%, #ff6b4a 100%)',
  lavender: 'linear-gradient(160deg, #d4b5ff 0%, #b388ff 60%, #9a6bff 100%)',
  sky: 'linear-gradient(160deg, #9fd4ff 0%, #64b5f6 60%, #42a5f5 100%)',
  gold: 'linear-gradient(160deg, #ffe082 0%, #ffd54f 60%, #ffc107 100%)',
};

export default function Balloon({ color, left, delay, duration, size = 60 }: Props) {
  const gradient = COLORS[color] ?? color;
  return (
    <motion.div
      className="balloon"
      style={{ left, width: size, height: size * 1.25 }}
      initial={{ y: '110vh', opacity: 0 }}
      animate={{ y: '-20vh', opacity: [0, 1, 1, 0] }}
      transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
    >
      <motion.div
        className="balloon__body"
        style={{ background: gradient }}
        animate={{ x: [0, 8, -6, 4, 0], rotate: [-3, 3, -2, 2, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay }}
      />
      <div className="balloon__string" />
      <div className="balloon__shine" />
    </motion.div>
  );
}