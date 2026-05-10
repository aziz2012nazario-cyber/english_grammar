import { Player, OwnedPlayer } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { PlayerCard } from './PlayerCard';
import { useAppStore } from '../../store/useAppStore';

interface PlayerModalProps {
  player: Player | OwnedPlayer | null;
  isOpen: boolean;
  onClose: () => void;
  mode?: 'view' | 'market' | 'collection';
}

export const PlayerModal: React.FC<PlayerModalProps> = ({ player, isOpen, onClose, mode = 'view' }) => {
  const { sellPlayer } = useAppStore();

  if (!isOpen || !player) return null;

  const isOwned = 'ownedId' in player;

  const handleSell = () => {
    if (isOwned) {
      sellPlayer((player as OwnedPlayer).ownedId, player.market.price);
      onClose();
    }
  };

  const trendIcon = player.market.trend === 'up' ? <TrendingUp className="text-green-400" /> : 
                    player.market.trend === 'down' ? <TrendingDown className="text-red-400" /> : 
                    <Minus className="text-gray-400" />;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div 
          initial={{ scale: 0.9, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 50 }}
          onClick={(e) => e.stopPropagation()}
          className="glass-panel w-full max-w-4xl rounded-2xl border border-premium-gold/30 p-6 flex flex-col md:flex-row gap-8 relative overflow-hidden"
        >
          {/* Close button */}
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-10">
            <X size={24} />
          </button>

          {/* Left Column: Card */}
          <div className="flex flex-col items-center gap-6 shrink-0 z-10">
            <PlayerCard player={player} size="lg" className="animate-float" />
            
            <div className="glass-panel rounded-xl p-4 w-full text-center">
              <p className="text-gray-400 text-sm mb-1">Estimated Value</p>
              <div className="flex items-center justify-center gap-2 text-2xl font-bold text-premium-gold">
                {player.market.price.toLocaleString()} <span className="text-sm">Coins</span>
              </div>
              <div className="flex items-center justify-center gap-2 mt-2 text-sm">
                Trend: {trendIcon}
              </div>
            </div>

            {/* Actions based on mode */}
            {mode === 'collection' && isOwned && (
              <button 
                onClick={handleSell}
                className="w-full glass-button bg-red-500/20 hover:bg-red-500/40 text-red-100 font-bold py-3 rounded-lg border-red-500/50"
              >
                Quick Sell
              </button>
            )}
            
            {mode === 'market' && !isOwned && (
              <button 
                className="w-full glass-button bg-premium-blue/20 hover:bg-premium-blue/40 text-blue-100 font-bold py-3 rounded-lg border-premium-blue/50"
              >
                Buy Now
              </button>
            )}
          </div>

          {/* Right Column: Stats & Details */}
          <div className="flex-1 overflow-y-auto hide-scrollbar z-10">
            <h2 className="text-3xl font-bold mb-2">{player.name}</h2>
            <div className="flex flex-wrap gap-3 mb-6 text-sm">
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20">{player.position}</span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20">{player.nation}</span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20">{player.club}</span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20">{player.league}</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="glass-panel p-3 rounded-lg text-center">
                <div className="text-gray-400 text-xs mb-1">Height</div>
                <div className="font-bold">{player.height} cm</div>
              </div>
              <div className="glass-panel p-3 rounded-lg text-center">
                <div className="text-gray-400 text-xs mb-1">Weight</div>
                <div className="font-bold">{player.weight} kg</div>
              </div>
              <div className="glass-panel p-3 rounded-lg text-center">
                <div className="text-gray-400 text-xs mb-1">Weak Foot</div>
                <div className="font-bold">{'★'.repeat(player.weak_foot)}</div>
              </div>
              <div className="glass-panel p-3 rounded-lg text-center">
                <div className="text-gray-400 text-xs mb-1">Skill Moves</div>
                <div className="font-bold">{'★'.repeat(player.skill_moves)}</div>
              </div>
              <div className="glass-panel p-3 rounded-lg text-center">
                <div className="text-gray-400 text-xs mb-1">Work Rate (Att)</div>
                <div className="font-bold">{player.work_rate_attack}</div>
              </div>
              <div className="glass-panel p-3 rounded-lg text-center">
                <div className="text-gray-400 text-xs mb-1">Work Rate (Def)</div>
                <div className="font-bold">{player.work_rate_defense}</div>
              </div>
              <div className="glass-panel p-3 rounded-lg text-center">
                <div className="text-gray-400 text-xs mb-1">Matches</div>
                <div className="font-bold">{player.performance.matches}</div>
              </div>
              <div className="glass-panel p-3 rounded-lg text-center">
                <div className="text-gray-400 text-xs mb-1">Goals</div>
                <div className="font-bold">{player.performance.goals}</div>
              </div>
            </div>

            <h3 className="text-xl font-bold mb-4 border-b border-white/10 pb-2">Detailed Stats</h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
              {Object.entries(player.detailed_stats).map(([stat, value]) => (
                <div key={stat} className="flex items-center justify-between">
                  <span className="text-gray-400 capitalize">{stat.replace('_', ' ')}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${Number(value) > 85 ? 'bg-green-500' : Number(value) > 70 ? 'bg-yellow-500' : 'bg-red-500'}`}
                        style={{ width: `${value}%` }}
                      />
                    </div>
                    <span className="font-bold w-6 text-right">{String(value)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Decorative background element */}
          <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-premium-blue/10 rounded-full blur-[100px] pointer-events-none" />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
