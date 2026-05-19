import { useState, useMemo } from "react";
import { Search, Gamepad2, Filter, Github, Twitter, Info } from "lucide-react";
import { motion, LayoutGroup } from "motion/react";
import gamesData from "./data/games.json";
import GameCard from "./components/GameCard";
import GameViewer from "./components/GameViewer";

const CATEGORIES = ["All", "Arcade", "Puzzle", "Logic", "Action", "Shooter", "Multiplayer", "Classic"];

export default function App() {
  const [selectedGame, setSelectedGame] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const games = gamesData;

  const filteredGames = useMemo(() => {
    return games.filter((game) => {
      const matchesSearch = game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          game.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === "All" || game.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory, games]);

  return (
    <div className="min-h-screen bg-[#0B0E14] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-40 bg-[#0B0E14]/80 backdrop-blur-xl border-b border-white/10 px-4 py-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => { setSearchTerm(""); setActiveCategory("All"); }}>
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-white italic text-xl shadow-lg shadow-indigo-500/20 group-hover:rotate-6 transition-transform">
              G
            </div>
            <h1 className="text-2xl font-black tracking-tighter uppercase text-white">
              GAMER<span className="text-indigo-400">HUB</span> <span className="text-[10px] text-zinc-500 ml-1">v2.0</span>
            </h1>
          </div>

          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input
              type="text"
              placeholder="Search 500+ games..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-12 pr-4 text-sm focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-600 focus:bg-white/10"
              id="search-input"
            />
          </div>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-slate-400">
            <a href="#" className="text-indigo-400">Home</a>
            <a href="#" className="hover:text-white transition-colors">Categories</a>
            <a href="#" className="hover:text-white transition-colors">Trending</a>
            <a href="#" className="hover:text-white transition-colors">Settings</a>
          </nav>
        </div>
      </nav>

      {/* Bento-Style Hero Section */}
      <section className="pt-10 pb-6 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-(--radius-3xl) bg-slate-800/20 border border-white/10 overflow-hidden relative group p-8 sm:p-12 min-h-[360px] flex flex-col justify-end"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10"></div>
            <div className="absolute inset-0 bg-indigo-900/10 group-hover:bg-indigo-900/5 transition-colors"></div>
            
            <div className="relative z-20">
              <span className="bg-indigo-500 text-[10px] font-black uppercase tracking-[0.3em] px-3 py-1.5 rounded-lg mb-4 inline-block shadow-lg shadow-indigo-500/20">
                PRO FEATURED
              </span>
              <h2 className="text-4xl sm:text-6xl font-black text-white leading-[0.9] tracking-tighter mb-4 max-w-2xl">
                UNBLOCK THE <br />
                <span className="text-indigo-400">NEXT GENERATION.</span>
              </h2>
              <p className="max-w-lg text-slate-300 text-sm sm:text-base leading-relaxed mb-8 opacity-80">
                Nexus v2.0 brings physics-based drifting, retro-arcade classics, and high-performance multiplayer access to any network environment.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-white text-black font-black px-8 py-3 rounded-full text-xs tracking-widest hover:bg-indigo-400 hover:text-white transition-all transform active:scale-95 shadow-xl shadow-white/5">
                  PLAY FEATURED NOW
                </button>
                <button className="bg-white/5 backdrop-blur-md text-white font-black px-8 py-3 rounded-full text-xs tracking-widest border border-white/10 hover:bg-white/10 transition-all">
                  VIEW LIBRARY
                </button>
              </div>
            </div>

            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-30 pointer-events-none overflow-hidden hidden md:block">
              <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-indigo-600/30 blur-[120px] rounded-full"></div>
            </div>
          </motion.div>

          {/* Categories Bar Bento Update */}
          <div className="mt-8 flex items-center gap-3 overflow-x-auto pb-4 no-scrollbar">
            <LayoutGroup id="categories">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border ${
                    activeCategory === cat 
                      ? "bg-white text-black border-white" 
                      : "bg-[#1A1F2B] text-slate-400 border-white/5 hover:border-indigo-500/30 hover:text-white"
                  }`}
                  id={`category-btn-${cat}`}
                >
                  <span className="relative z-10">{cat}</span>
                </button>
              ))}
            </LayoutGroup>
          </div>
        </div>
      </section>

      {/* Games Grid Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 pb-20 mt-4">
        {filteredGames.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filteredGames.map((game) => (
              <GameCard 
                key={game.id} 
                game={game} 
                onSelect={(g) => setSelectedGame(g)} 
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 bg-[#1A1F2B] rounded-3xl flex items-center justify-center border border-white/10 mb-6 text-slate-700">
              <Gamepad2 size={32} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Game Not Found</h3>
            <p className="text-slate-500 max-w-sm text-sm">
              We couldn't find any games matching "{searchTerm}". Try checking your spelling.
            </p>
          </div>
        )}
      </main>

      {/* Bento Footer */}
      <footer className="mt-auto">
        <div className="h-10 bg-indigo-600 px-4 sm:px-8 flex items-center justify-between text-[10px] font-black text-white uppercase tracking-widest">
          <div className="flex items-center gap-6 overflow-hidden whitespace-nowrap">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse shadow-sm shadow-white"></span> 
              SERVER STATUS: OPTIMAL
            </span>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:inline">REGION: NORTH AMERICA</span>
            <span className="hidden sm:inline">|</span>
            <span className="hidden md:inline">SYSTEM: v2.0.4 CLOUD-READY</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:underline">TERMS</a>
            <a href="#" className="hover:underline">PROXY</a>
            <a href="#" className="hover:underline">CONTACT</a>
          </div>
        </div>
      </footer>

      {/* Game Viewer Overlay */}
      <GameViewer 
        game={selectedGame} 
        onClose={() => setSelectedGame(null)} 
      />
    </div>
  );
}
