import { useState, useMemo } from 'react';
import { useAppStore, getAllPlayers } from '../store/useAppStore';
import { PlayerCard } from '../components/player/PlayerCard';
import { PlayerModal } from '../components/player/PlayerModal';
import { motion } from 'framer-motion';
import { Search, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Player } from '../types';

export const TransferMarket = () => {
  const { spendCoins, addPlayerToCollection } = useAppStore();
  const [search, setSearch] = useState('');
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);

  const marketPlayers = useMemo(() => {
    let result = getAllPlayers();
    if (search) {
      result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    }
    // Sort by price descending
    return result.sort((a, b) => b.market.price - a.market.price).slice(0, 50); // Show top 50
  }, [search]);

  const handleBuy = (player: Player) => {
    if (spendCoins(player.market.price)) {
      addPlayerToCollection(player);
      alert(`Successfully purchased ${player.name}!`);
      setSelectedPlayer(null);
    } else {
      alert('Not enough coins!');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="p-6 max-w-7xl mx-auto"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-bold">Transfer Market</h1>
          <p className="text-gray-400 mt-1">Live market data for all players</p>
        </div>
        
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search players to buy..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-premium-blue transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {marketPlayers.map(player => (
          <div key={player.id} className="glass-panel p-4 rounded-xl flex gap-4 items-center">
            <PlayerCard player={player} size="sm" onClick={() => setSelectedPlayer(player)} />
            <div className="flex-1">
              <h3 className="font-bold text-lg">{player.name}</h3>
              <div className="text-sm text-gray-400 mb-2">{player.position} • {player.rating} OVR</div>
              
              <div className="flex items-center justify-between mt-4">
                <div>
                  <div className="text-xs text-gray-500">Buy Now</div>
                  <div className="font-bold text-premium-gold flex items-center gap-1">
                    {player.market.price.toLocaleString()}
                    {player.market.trend === 'up' ? <TrendingUp size={14} className="text-green-400" /> :
                     player.market.trend === 'down' ? <TrendingDown size={14} className="text-red-400" /> :
                     <Minus size={14} className="text-gray-400" />}
                  </div>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); handleBuy(player); }}
                  className="bg-premium-blue/20 hover:bg-premium-blue/40 text-blue-100 px-4 py-2 rounded-lg border border-premium-blue/50 transition-colors"
                >
                  Buy
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <PlayerModal 
        player={selectedPlayer} 
        isOpen={!!selectedPlayer} 
        onClose={() => setSelectedPlayer(null)} 
        mode="market"
      />
    </motion.div>
  );
};
