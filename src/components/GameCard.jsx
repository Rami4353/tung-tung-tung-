import { motion } from "motion/react";
import { Play } from "lucide-react";

export default function GameCard({ game, onSelect }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="group relative overflow-hidden rounded-3xl bg-[#1A1F2B] border border-white/10 hover:border-indigo-500/50 transition-all shadow-2xl flex flex-col"
      id={`game-card-${game.id}`}
    >
      <div className="aspect-video w-full overflow-hidden relative">
        <img
          src={game.thumbnail}
          alt={game.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1F2B] via-transparent to-transparent opacity-60" />
      </div>
      
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400">
              {game.category}
            </span>
          </div>
          <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors tracking-tight">
            {game.title}
          </h3>
          <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
            {game.description}
          </p>
        </div>
        
        <button
          onClick={() => onSelect(game)}
          className="mt-5 w-full flex items-center justify-center gap-2 bg-white text-black font-black text-xs tracking-widest py-3 rounded-2xl hover:bg-indigo-500 hover:text-white transition-all transform active:scale-95"
          id={`play-button-${game.id}`}
        >
          <Play size={14} fill="currentColor" />
          PLAY NOW
        </button>
      </div>

      {/* Decorative corner accent */}
      <div className="absolute top-0 right-0 w-12 h-12 bg-indigo-500/5 rounded-bl-full pointer-events-none group-hover:bg-indigo-500/10 transition-colors" />
    </motion.div>
  );
}
