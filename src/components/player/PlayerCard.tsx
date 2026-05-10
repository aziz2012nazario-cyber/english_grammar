import { Player } from '../../types';
import clsx from 'clsx';
import { motion } from 'framer-motion';


interface PlayerCardProps {
  player: Player;
  onClick?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const PlayerCard: React.FC<PlayerCardProps> = ({ player, onClick, className, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-24 h-36',
    md: 'w-48 h-72',
    lg: 'w-64 h-96',
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={clsx(
        'relative cursor-pointer rounded-lg overflow-hidden',
        sizeClasses[size],
        className
      )}
    >
      {/* Full Player Card Image */}
      <div className="absolute inset-0 w-full h-full flex justify-center items-center">
        <img 
          src={player.image} 
          alt={player.name} 
          className="w-full h-full object-contain" 
        />
      </div>
    </motion.div>
  );
};
