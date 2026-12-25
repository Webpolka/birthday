import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import './styles.css';

interface Props {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
}

export default function BirthdayButton({ children, onClick, disabled }: Props) {
  return (
    <motion.button
      className="birthday-btn"
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      animate={{ scale: [1, 1.04, 1] }}
      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <span className="birthday-btn__glow" />
      <span className="birthday-btn__label">{children}</span>
    </motion.button>
  );
}