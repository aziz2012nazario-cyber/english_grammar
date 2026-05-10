import { useState, useMemo } from 'react';
import { useAppStore } from '../store/useAppStore';
import { PlayerCard } from '../components/player/PlayerCard';
import { PlayerModal } from '../components/player/PlayerModal';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { OwnedPlayer } from '../types';

export const Collection = () => {
  const { collection, sellAllPlayers } = useAppStore();
  const [search, setSearch] = useState('');
  const [selectedPlayer, setSelectedPlayer] = useState<OwnedPlayer | null>(null);
  
  const handleSellAll = () => {
    if (collection.length === 0) return;
    const totalValue = collection.reduce((sum, p) => sum + (p.market?.price || 0), 0);
    if (window.confirm(`Haqiqatan ham barcha o'yinchilaringizni ${totalValue.toLocaleString()} Coins evaziga sotmoqchimisiz? Bu amalni ortga qaytarib bo'lmaydi!`)) {
      sellAllPlayers();
    }
  };
  
  // Filters
  const [positionFilter, setPositionFilter] = useState('All');
  const [rarityFilter, setRarityFilter] = useState('All');
  const [sortBy, setSortBy] = useState('rating-desc');

  const filteredCollection = useMemo(() => {
    let result = [...collection];

    if (search) {
      const s = search.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(s));
    }

    if (positionFilter !== 'All') {
      if (positionFilter === 'DEF') result = result.filter(p => ['CB', 'LB', 'RB', 'LWB', 'RWB'].includes(p.position));
      else if (positionFilter === 'MID') result = result.filter(p => ['CDM', 'CM', 'CAM', 'LM', 'RM'].includes(p.position));
      else if (positionFilter === 'ATT') result = result.filter(p => ['LW', 'RW', 'ST', 'CF'].includes(p.position));
      else result = result.filter(p => p.position === positionFilter);
    }

    if (rarityFilter !== 'All') {
      result = result.filter(p => p.rarity === rarityFilter);
    }

    result.sort((a, b) => {
      switch (sortBy) {
        case 'rating-desc': return b.rating - a.rating;
        case 'rating-asc': return a.rating - b.rating;
        case 'price-desc': return b.market.price - a.market.price;
        case 'price-asc': return a.market.price - b.market.price;
        case 'name-asc': return a.name.localeCompare(b.name);
        default: return 0;
      }
    });

    return result;
  }, [collection, search, positionFilter, rarityFilter, sortBy]);

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="p-6 max-w-7xl mx-auto"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-bold">My Club <span className="text-gray-400 text-2xl">({collection.length})</span></h1>
          {collection.length > 0 && (
            <button 
              onClick={handleSellAll}
              className="bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/50 px-4 py-1 rounded-full text-sm font-bold transition-all w-fit"
            >
              Sell All Club
            </button>
          )}
        </div>
        
        <div className="flex flex-wrap gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search players..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:border-premium-blue transition-colors"
            />
          </div>
          
          <select 
            value={positionFilter} 
            onChange={(e) => setPositionFilter(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-lg py-2 px-4 focus:outline-none"
          >
            <option value="All">All Positions</option>
            <option value="ATT">Attackers</option>
            <option value="MID">Midfielders</option>
            <option value="DEF">Defenders</option>
            <option value="GK">Goalkeepers</option>
          </select>

          <select 
            value={rarityFilter} 
            onChange={(e) => setRarityFilter(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-lg py-2 px-4 focus:outline-none"
          >
            <option value="All">All Rarities</option>
            <option value="Gold">Gold</option>
            <option value="Elite">Elite</option>
            <option value="Icon">Icon</option>
            <option value="Hero">Hero</option>
          </select>

          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-lg py-2 px-4 focus:outline-none"
          >
            <option value="rating-desc">Highest Rated</option>
            <option value="rating-asc">Lowest Rated</option>
            <option value="price-desc">Highest Price</option>
            <option value="price-asc">Lowest Price</option>
            <option value="name-asc">Name (A-Z)</option>
          </select>
        </div>
      </div>

      {filteredCollection.length === 0 ? (
        <div className="text-center py-20 text-gray-400 glass-panel rounded-xl">
          <p className="text-xl">No players found matching your filters.</p>
          {collection.length === 0 && (
            <p className="mt-2 text-premium-gold">Go open some packs!</p>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-items-center">
          {filteredCollection.map((player) => (
            <PlayerCard 
              key={player.ownedId} 
              player={player} 
              onClick={() => setSelectedPlayer(player)}
            />
          ))}
        </div>
      )}

      <PlayerModal 
        player={selectedPlayer} 
        isOpen={!!selectedPlayer} 
        onClose={() => setSelectedPlayer(null)} 
        mode="collection"
      />
    </motion.div>
  );
};
