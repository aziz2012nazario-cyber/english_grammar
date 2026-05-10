import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { Home } from './pages/Home';
import { Collection } from './pages/Collection';
import { TransferMarket } from './pages/TransferMarket';
import { SquadBuilder } from './pages/SquadBuilder';
import { Packets } from './pages/Packets';
import { useAppStore } from './store/useAppStore';

const Navbar = () => {
  const { coins, fcPoints, resetGame } = useAppStore();
  
  const handleReset = () => {
    if (window.confirm("Haqiqatan ham o'yinni qaytadan boshlashni xohlaysizmi? Barcha ma'lumotlar o'chib ketadi!")) {
      resetGame();
      window.location.href = '/';
    }
  };

  return (
    <nav className="glass-panel sticky top-0 z-50 flex items-center justify-between px-6 py-4">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-premium-blue to-premium-gold bg-clip-text text-transparent">FC Mobile 26</h1>
        <div className="flex gap-4 ml-8">
          <Link to="/" className="hover:text-premium-gold transition-colors font-semibold">Spin</Link>
          <Link to="/packets" className="hover:text-purple-400 transition-colors font-semibold">Packets</Link>
          <Link to="/collection" className="hover:text-premium-gold transition-colors font-semibold">Collection</Link>
          <Link to="/squad" className="hover:text-premium-gold transition-colors font-semibold">Squad</Link>
          <Link to="/market" className="hover:text-premium-gold transition-colors font-semibold">Market</Link>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 bg-premium-darker/80 px-4 py-2 rounded-full border border-premium-gold/30 gold-glow">
          <span className="text-premium-gold font-bold">{coins.toLocaleString()}</span>
          <span className="text-sm text-gray-400">Coins</span>
        </div>
        <div className="flex items-center gap-2 bg-premium-darker/80 px-4 py-2 rounded-full border border-purple-500/30" style={{ boxShadow: '0 0 15px rgba(139, 92, 246, 0.2)' }}>
          <span className="text-purple-400 font-bold">⚡ {Number.isInteger(fcPoints) ? fcPoints : fcPoints.toFixed(1)}</span>
          <span className="text-sm text-gray-400">FC Points</span>
        </div>
        <button
          onClick={handleReset}
          className="bg-red-500/10 hover:bg-red-500/25 text-red-400 hover:text-red-300 border border-red-500/20 hover:border-red-500/40 px-3 py-2 rounded-full text-sm font-semibold transition-all duration-300"
          title="O'yinni qaytadan boshlash"
        >
          🔄
        </button>
      </div>
    </nav>
  );
};

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-premium-dark flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/packets" element={<Packets />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/squad" element={<SquadBuilder />} />
            <Route path="/market" element={<TransferMarket />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
