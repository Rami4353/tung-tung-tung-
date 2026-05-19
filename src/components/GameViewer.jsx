import { motion, AnimatePresence } from "motion/react";
import { X, Maximize2, RotateCcw } from "lucide-react";
import { useState, useRef } from "react";

export default function GameViewer({ game, onClose }) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const iframeRef = useRef(null);

  const toggleFullscreen = () => {
    if (!iframeRef.current) return;
    if (!isFullscreen) {
      iframeRef.current.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  const reloadGame = () => {
    if (iframeRef.current) {
      const currentUrl = iframeRef.current.src;
      iframeRef.current.src = "";
      setTimeout(() => {
        if (iframeRef.current) iframeRef.current.src = currentUrl;
      }, 10);
    }
  };

  return (
    <AnimatePresence>
      {game && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-md"
          id="game-viewer-overlay"
        >
          {/* Header Controls */}
          <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-zinc-900/50">
            <div className="flex items-center gap-4">
              <button
                onClick={onClose}
                className="p-2 hover:bg-zinc-800 rounded-full transition-colors text-zinc-400 hover:text-white"
                id="close-game-button"
              >
                <X size={24} />
              </button>
              <div>
                <h2 className="text-xl font-bold text-white leading-tight">
                  {game.title}
                </h2>
                <p className="text-xs text-zinc-500 font-mono">
                  PLAYING: {game.category}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={reloadGame}
                className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-xs font-bold tracking-widest text-white rounded-xl transition-colors uppercase"
                id="reload-game-button"
              >
                <RotateCcw size={14} />
                <span className="hidden sm:inline">RELOAD</span>
              </button>
              <button
                onClick={toggleFullscreen}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold tracking-widest text-white rounded-xl transition-colors uppercase shadow-lg shadow-indigo-500/20"
                id="fullscreen-game-button"
              >
                <Maximize2 size={14} />
                <span className="hidden sm:inline">FULLSCREEN</span>
              </button>
            </div>
          </div>

          {/* Iframe Vessel */}
          <div className="flex-1 relative bg-zinc-950 flex items-center justify-center p-0 sm:p-4 lg:p-8">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", damping: 20 }}
              className="w-full h-full max-w-6xl mx-auto rounded-xl overflow-hidden bg-black shadow-2xl border border-zinc-800/50"
            >
              <iframe
                ref={iframeRef}
                src={game.url}
                className="w-full h-full border-none shadow-inner"
                allow="autoplay; fullscreen; pointer-lock"
                title={game.title}
                id="game-iframe"
              />
            </motion.div>
          </div>
          
          {/* Footer Warning */}
          <div className="p-2 bg-zinc-900 border-t border-zinc-800 text-center">
            <p className="text-[10px] text-zinc-600 uppercase tracking-[0.2em] font-medium">
              Nexus Unblocked Framework • Version 1.0.4 • Experimental Embed
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
