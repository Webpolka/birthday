import { motion } from 'framer-motion';
import BirthdayCake from '../../components/BirthdayCake';
import config from '../../config/birthday';
import './styles.css';

export default function CakeScene() {
  return (
    <div className="cakescene">
      <div className="cakescene__bg" />
      <motion.h1
        className="cakescene__title"
        initial={{ opacity: 0, y: -30, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.4, duration: 0.9, ease: 'easeOut' }}
      >
        {config.mainHeading}
      </motion.h1>
      <div className="cakescene__cake-wrap">
        <BirthdayCake candles={6} />
      </div>
      <motion.p
        className="cakescene__sub"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
      >
        Загадай желание и задуй свечи ✨
      </motion.p>
    </div>
  );
}