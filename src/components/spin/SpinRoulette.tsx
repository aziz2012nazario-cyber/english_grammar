import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore, getAllPlayers } from '../../store/useAppStore';
import { Player } from '../../types';
import { PlayerCard } from '../player/PlayerCard';

interface PackConfig {
  id: string;
  name: string;
  description: string;
  ratingRange: [number, number];
  costFC: number;
  costCoins: number;
  costFC10: number;
  costCoins10: number;
  color: string;
  glow: string;
}

const PACKS: PackConfig[] = [
  {
    id: 'elite',
    name: 'ELITE PACK',
    description: '98-99 OVR High Rated Stars',
    ratingRange: [98, 99],
    costFC: 4,
    costCoins: 250000000,
    costFC10: 35,
    costCoins10: 2000000000,
    color: 'from-amber-400 to-yellow-600',
    glow: 'rgba(251, 191, 36, 0.4)'
  },
  {
    id: 'master',
    name: 'MASTER PACK',
    description: '93-97 OVR Top Performers',
    ratingRange: [93, 97],
    costFC: 2,
    costCoins: 100000000,
    costFC10: 15,
    costCoins10: 900000000,
    color: 'from-purple-500 to-indigo-700',
    glow: 'rgba(139, 92, 246, 0.4)'
  },
  {
    id: 'standard',
    name: 'STANDARD PACK',
    description: 'Under 93 OVR Base Players',
    ratingRange: [0, 92],
    costFC: 0.5,
    costCoins: 30000000,
    costFC10: 10,
    costCoins10: 300000000,
    color: 'from-blue-400 to-blue-600',
    glow: 'rgba(59, 130, 246, 0.4)'
  }
];

const ITEM_WIDTH = 208; // 192px (w-48) + 16px gap
const WINNING_INDEX = 100;
const TOTAL_ITEMS = 110;

export const SpinRoulette = () => {
  const { spendFcPoints, spendCoins, addPlayerToCollection, collection } = useAppStore();
  const [selectedPackId, setSelectedPackId] = useState<string>('master');
  const [isSpinning, setIsSpinning] = useState(false);
  const [rewards, setRewards] = useState<Player[]>([]);
  const [showRewards, setShowRewards] = useState(false);
  const [rouletteItems, setRouletteItems] = useState<Player[]>([]);
  const [targetX, setTargetX] = useState(0);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const selectedPack = PACKS.find(p => p.id === selectedPackId)!;

  const handleSpin = (paymentType: 'fcPoints' | 'coins', count: 1 | 10) => {
    if (isSpinning) return;
    
    const allPlayersInDB = getAllPlayers();
    const ownedIds = new Set(collection.map(p => p.id));
    const unownedPlayers = allPlayersInDB.filter(p => !ownedIds.has(p.id));

    // Calculate costs
    const fcCost = count === 1 ? selectedPack.costFC : selectedPack.costFC10;
    const coinCost = count === 1 ? selectedPack.costCoins : selectedPack.costCoins10;

    // Check payment
    if (paymentType === 'fcPoints') {
      if (!spendFcPoints(fcCost)) {
        alert('FC Points yetarli emas!');
        return;
      }
    } else {
      if (!spendCoins(coinCost)) {
        alert('Coins yetarli emas!');
        return;
      }
    }

    setIsSpinning(true);
    setShowRewards(false);
    setRewards([]);

    // Logic to pull players
    const pulledPlayers: Player[] = [];
    
    if (count === 1) {
      // Single pull logic
      let pool = unownedPlayers.filter(p => p.rating >= selectedPack.ratingRange[0] && p.rating <= selectedPack.ratingRange[1]);
      if (pool.length === 0) pool = allPlayersInDB.filter(p => p.rating >= selectedPack.ratingRange[0] && p.rating <= selectedPack.ratingRange[1]);
      if (pool.length === 0) pool = unownedPlayers; // Absolute fallback
      
      pulledPlayers.push(pool[Math.floor(Math.random() * pool.length)]);
    } else {
      // 10x pull logic
      if (selectedPack.id === 'standard') {
        // Guaranteed: 1x 97, 1x 96, 1x 95. Others < 93.
        const findByRating = (r: number) => {
          let p = allPlayersInDB.filter(pl => pl.rating === r);
          if (p.length === 0) return allPlayersInDB[Math.floor(Math.random() * allPlayersInDB.length)];
          return p[Math.floor(Math.random() * p.length)];
        };
        pulledPlayers.push(findByRating(97));
        pulledPlayers.push(findByRating(96));
        pulledPlayers.push(findByRating(95));
        
        let pool92 = allPlayersInDB.filter(p => p.rating <= 92);
        for (let i = 0; i < 7; i++) {
          pulledPlayers.push(pool92[Math.floor(Math.random() * pool92.length)]);
        }
      } else {
        // Normal 10x for Elite/Master
        let pool = allPlayersInDB.filter(p => p.rating >= selectedPack.ratingRange[0] && p.rating <= selectedPack.ratingRange[1]);
        for (let i = 0; i < 10; i++) {
          pulledPlayers.push(pool[Math.floor(Math.random() * pool.length)]);
        }
      }
    }

    // Roulette setup (always show the first or a random one from the pull if multiple)
    const displayPlayer = pulledPlayers[0];
    const items: Player[] = [];
    for (let i = 0; i < TOTAL_ITEMS; i++) {
      if (i === WINNING_INDEX) {
        items.push(displayPlayer);
      } else {
        items.push(allPlayersInDB[Math.floor(Math.random() * allPlayersInDB.length)]);
      }
    }
    setRouletteItems(items);
    setTargetX(0);

    setTimeout(() => {
      if (containerRef.current) {
        const winningItemCenter = WINNING_INDEX * ITEM_WIDTH + (ITEM_WIDTH / 2);
        const variance = (Math.random() * 80) - 40; 
        setTargetX(-(winningItemCenter + variance));
      }
    }, 50);

    setTimeout(() => {
      setIsSpinning(false);
      setRewards(pulledPlayers);
      setShowRewards(true);
      pulledPlayers.forEach(p => addPlayerToCollection(p));
    }, 9050);
  };

  return (
    <div className="flex flex-col items-center py-12 px-4 min-h-[85vh] w-full max-w-7xl mx-auto overflow-hidden">
      <div className="text-center mb-12">
        <h2 className="text-5xl font-black mb-4 tracking-tighter bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">STORE PACKS</h2>
        <p className="text-gray-400 text-lg uppercase tracking-widest font-semibold">Select your destiny</p>
      </div>

      {/* Pack Selection Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-16">
        {PACKS.map(pack => (
          <motion.div
            key={pack.id}
            whileHover={{ y: -10 }}
            onClick={() => !isSpinning && setSelectedPackId(pack.id)}
            className={`cursor-pointer rounded-3xl p-1 transition-all duration-500 relative group ${selectedPackId === pack.id ? 'scale-105' : 'opacity-60 scale-95 grayscale-[50%]'}`}
          >
            <div className={`absolute inset-0 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity bg-gradient-to-br ${pack.color}`} />
            <div className={`h-full bg-premium-card rounded-3xl p-8 border-2 flex flex-col items-center text-center relative z-10 ${selectedPackId === pack.id ? 'border-white/40' : 'border-white/5'}`}>
              <div className={`w-20 h-20 rounded-2xl mb-6 bg-gradient-to-br ${pack.color} flex items-center justify-center shadow-2xl`}>
                <span className="text-4xl">⚽</span>
              </div>
              <h3 className="text-2xl font-black mb-2 tracking-tight">{pack.name}</h3>
              <p className="text-gray-400 text-sm mb-6 leading-tight">{pack.description}</p>
              
              <div className="mt-auto pt-6 border-t border-white/5 w-full space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">SINGLE</span>
                  <span className="font-bold text-premium-gold">💰 {(pack.costCoins / 1000000).toFixed(0)}M</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-500">10x BUNDLE</span>
                  <span className="font-bold text-purple-400">⚡ {pack.costFC10} FC</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Action Buttons for Selected Pack */}
      {!isSpinning && !showRewards && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-8 w-full max-w-4xl"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            {/* Single Open */}
            <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4 border-white/10">
              <h4 className="text-center font-bold text-gray-400 uppercase tracking-widest text-xs">Single Opening</h4>
              <div className="flex gap-2">
                <button
                  onClick={() => handleSpin('fcPoints', 1)}
                  className="flex-1 glass-button py-4 rounded-xl font-bold hover:bg-white/5 transition-all flex items-center justify-center gap-2"
                >
                  <span className="text-purple-400">⚡</span> {selectedPack.costFC} FC
                </button>
                <button
                  onClick={() => handleSpin('coins', 1)}
                  className="flex-1 glass-button py-4 rounded-xl font-bold hover:bg-white/5 transition-all flex items-center justify-center gap-2"
                >
                  <span className="text-premium-gold">💰</span> {(selectedPack.costCoins/1000000).toFixed(0)}M
                </button>
              </div>
            </div>

            {/* 10x Open */}
            <div className="glass-panel p-6 rounded-2xl flex flex-col gap-4 border-purple-500/20 bg-purple-500/5">
              <h4 className="text-center font-bold text-purple-400 uppercase tracking-widest text-xs">10x Multi Opening</h4>
              <div className="flex gap-2">
                <button
                  onClick={() => handleSpin('fcPoints', 10)}
                  className="flex-1 bg-purple-600 hover:bg-purple-500 text-white py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                >
                  <span className="text-white">⚡</span> {selectedPack.costFC10} FC
                </button>
                <button
                  onClick={() => handleSpin('coins', 10)}
                  className="flex-1 bg-premium-gold hover:bg-yellow-500 text-black py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(251,191,36,0.4)]"
                >
                  <span>💰</span> {(selectedPack.costCoins10/1000000 >= 1000) ? (selectedPack.costCoins10/1000000000).toFixed(1) + 'B' : (selectedPack.costCoins10/1000000).toFixed(0) + 'M'}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Roulette Slider */}
      <AnimatePresence>
        {(isSpinning || (showRewards && rewards.length === 1)) && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="w-screen relative overflow-hidden my-8"
          >
             <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-white z-20 transform -translate-x-1/2 shadow-[0_0_20px_white]" />
             <div ref={containerRef} className="h-[20rem] bg-black/40 border-y border-white/10 relative">
                <motion.div
                  className="flex h-full items-center px-[50vw] gap-4"
                  initial={{ x: 0 }}
                  animate={{ x: targetX }}
                  transition={isSpinning ? { duration: 9, ease: [0.05, 0.05, 0.1, 1] } : { duration: 0 }}
                >
                  {rouletteItems.map((p, i) => (
                    <div key={i} className={`flex-shrink-0 w-48 ${!isSpinning && i !== WINNING_INDEX ? 'opacity-20 scale-90' : 'opacity-100'}`}>
                      <PlayerCard player={p} size="md" />
                    </div>
                  ))}
                </motion.div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rewards Grid (for 10x or final result) */}
      <AnimatePresence>
        {showRewards && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-12 mt-8 w-full"
          >
            <div className={`grid gap-6 ${rewards.length > 1 ? 'grid-cols-2 sm:grid-cols-5' : 'grid-cols-1'} max-w-6xl`}>
              {rewards.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <PlayerCard player={p} size={rewards.length > 1 ? "md" : "lg"} className={rewards.length === 1 ? "animate-float" : ""} />
                </motion.div>
              ))}
            </div>

            <button 
              onClick={() => { setShowRewards(false); setRewards([]); }}
              className="px-12 py-4 bg-white text-black font-black rounded-full hover:bg-gray-200 transition-colors uppercase tracking-widest text-sm"
            >
              Continue
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
