import { SpinRoulette } from '../components/spin/SpinRoulette';
import { motion } from 'framer-motion';

export const Home = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="p-8 max-w-7xl mx-auto"
    >
      <SpinRoulette />
    </motion.div>
  );
};
