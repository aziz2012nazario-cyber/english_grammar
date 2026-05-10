import { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { PlayerCard } from '../components/player/PlayerCard';
import { motion, AnimatePresence } from 'framer-motion';
import { OwnedPlayer } from '../types';
import { X } from 'lucide-react';

export const SquadBuilder = () => {
  const { squad, collection, assignToSquad } = useAppStore();
  const [activeSlot, setActiveSlot] = useState<string | null>(null);

  // Filter out players already in squad
  const availablePlayers = collection.filter(p => !Object.values(squad.players).find(sp => sp?.ownedId === p.ownedId));

  const handleSlotClick = (position: string) => {
    setActiveSlot(position);
  };

  const handleAssignPlayer = (player: OwnedPlayer) => {
    if (activeSlot) {
      assignToSquad(activeSlot, player.ownedId);
      setActiveSlot(null);
    }
  };

  const handleRemovePlayer = (position: string, e: React.MouseEvent) => {
    e.stopPropagation();
    assignToSquad(position, null);
  };

  // 4-3-3 Position layout coords (rough percentages)
  const layout: Record<string, { top: string, left: string }> = {
    LW: { top: '20%', left: '20%' },
    ST: { top: '15%', left: '50%' },
    RW: { top: '20%', left: '80%' },
    CM1: { top: '45%', left: '30%' },
    CM2: { top: '50%', left: '50%' },
    CM3: { top: '45%', left: '70%' },
    LB: { top: '75%', left: '15%' },
    CB1: { top: '80%', left: '35%' },
    CB2: { top: '80%', left: '65%' },
    RB: { top: '75%', left: '85%' },
    GK: { top: '90%', left: '50%' }
  };

  const calculateOVR = () => {
    const players = Object.values(squad.players).filter(Boolean) as OwnedPlayer[];
    if (players.length === 0) return 0;
    const total = players.reduce((sum, p) => sum + p.rating, 0);
    return Math.round(total / 11); // Always divide by 11 for true rating, or length if partial
  };

  return (
    <div className="p-6 max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 min-h-[85vh]">
      
      {/* Left: Pitch */}
      <div className="flex-1 flex flex-col items-center">
        <div className="mb-4 w-full flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold">Squad</h1>
            <p className="text-gray-400">Formation: 4-3-3</p>
          </div>
          <div className="glass-panel px-6 py-2 rounded-xl text-center">
            <div className="text-sm text-gray-400">Team OVR</div>
            <div className="text-3xl font-bold text-premium-gold">{calculateOVR()}</div>
          </div>
        </div>

        <div className="relative w-full max-w-2xl aspect-[2/3] md:aspect-[3/4] bg-green-800 rounded-lg border-2 border-white/20 overflow-hidden shadow-2xl mx-auto">
          {/* Pitch lines */}
          <div className="absolute inset-0 opacity-30 pointer-events-none">
            <div className="absolute top-1/2 left-0 right-0 h-px bg-white"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full border-2 border-white"></div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 border-2 border-t-0 border-white"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-32 border-2 border-b-0 border-white"></div>
          </div>

          {/* Slots */}
          {Object.entries(layout).map(([pos, coords]) => {
            const player = squad.players[pos];
            return (
              <div 
                key={pos}
                onClick={() => handleSlotClick(pos)}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center cursor-pointer group"
                style={{ top: coords.top, left: coords.left }}
              >
                {player ? (
                  <div className="relative">
                    <PlayerCard player={player} size="sm" className="hover:scale-105 transition-transform shadow-xl" />
                    <button 
                      onClick={(e) => handleRemovePlayer(pos, e)}
                      className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity z-10"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ) : (
                  <div className={`w-20 h-28 border-2 border-dashed ${activeSlot === pos ? 'border-premium-gold bg-premium-gold/20' : 'border-white/30 bg-black/20'} rounded-lg flex items-center justify-center backdrop-blur-sm transition-colors`}>
                    <span className="font-bold text-white/50">{pos}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Player Selection Sidebar */}
      <AnimatePresence>
        {activeSlot && (
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="w-full lg:w-96 glass-panel rounded-xl p-4 flex flex-col h-[800px]"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-xl text-premium-gold">Assign {activeSlot}</h3>
              <button onClick={() => setActiveSlot(null)}><X className="text-gray-400 hover:text-white" /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto hide-scrollbar flex flex-col gap-3">
              {availablePlayers.length === 0 ? (
                <div className="text-center text-gray-400 mt-10">No players available</div>
              ) : (
                availablePlayers
                  .sort((a, b) => {
                    // Prioritize players matching the position
                    const aMatch = a.position === activeSlot || a.alt_positions.includes(activeSlot as any) ? 1 : 0;
                    const bMatch = b.position === activeSlot || b.alt_positions.includes(activeSlot as any) ? 1 : 0;
                    if (aMatch !== bMatch) return bMatch - aMatch;
                    return b.rating - a.rating;
                  })
                  .map(player => {
                    const isMatch = player.position === activeSlot || player.alt_positions.includes(activeSlot as any);
                    return (
                      <div 
                        key={player.ownedId}
                        onClick={() => handleAssignPlayer(player)}
                        className={`flex gap-3 p-2 rounded-lg cursor-pointer transition-colors border ${isMatch ? 'bg-white/10 border-premium-gold/30 hover:border-premium-gold' : 'bg-black/20 border-white/5 hover:border-white/20'}`}
                      >
                        <PlayerCard player={player} size="sm" className="scale-75 origin-top-left -mb-[25%]" />
                        <div className="py-1">
                          <div className="font-bold">{player.name}</div>
                          <div className="text-sm text-gray-400">{player.rating} OVR • {player.position}</div>
                          {isMatch && <div className="text-xs text-premium-gold mt-1">Great fit</div>}
                        </div>
                      </div>
                    );
                  })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
