/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [roses, setRoses] = useState<{ id: number; x: number; y: number }[]>([]);

  const addRose = (e: React.MouseEvent | React.TouchEvent) => {
    // Basic event coordination (handling mouse/touch)
    const clientX = 'clientX' in e ? e.clientX : e.touches[0].clientX;
    const clientY = 'clientY' in e ? e.clientY : e.touches[0].clientY;

    const newRose = {
      id: Date.now(),
      x: clientX,
      y: clientY,
    };
    setRoses((prev) => [...prev, newRose]);
    
    // Cleanup rose after animation
    setTimeout(() => {
      setRoses((prev) => prev.filter((r) => r.id !== newRose.id));
    }, 2000);
  };

  return (
    <div 
      className="min-h-screen bg-rose-50 flex items-center justify-center p-4 overflow-hidden relative"
      onClick={addRose}
      onTouchStart={addRose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
        transition={{ 
          duration: 0.5,
          y: { duration: 3, repeat: Infinity, ease: "easeInOut" }
        }}
        className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-rose-100 max-w-lg w-full text-center z-10"
      >
        <h1 className="text-4xl font-bold text-rose-950 mb-2">Selamat Ulang Tahun, Kak Safa!</h1>
        <p className="text-xl text-rose-700 mb-8 font-medium">7 Juni</p>

        <div className="bg-rose-100/50 p-6 rounded-2xl border border-rose-200 italic text-rose-900 shadow-inner">
          <p>"Semoga di usia yang baru ini, kak Safa selalu diberikan kesehatan, kebahagiaan, dan kesuksesan dalam setiap langkah. Terus bersinar!"</p>
        </div>

        <div className="mt-8">
          <p className="text-rose-600 font-medium">Salam hangat,</p>
          <p className="text-rose-950 font-bold text-lg">Fadel Aqram Marpaung</p>
        </div>

        <div className="mt-8 pt-6 border-t border-rose-100">
          <audio controls className="mx-auto">
            {/* Replace with a valid Indonesian Happy Birthday music URL */}
            <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
            Your browser does not support the audio element.
          </audio>
          <p className="text-xs text-rose-500 mt-2">Sentuh layar untuk menebar mawar!</p>
        </div>
      </motion.div>

      {/* Rose Particles */}
      <AnimatePresence>
        {roses.map((rose) => (
          <motion.div
            key={rose.id}
            initial={{ opacity: 1, y: rose.y, x: rose.x }}
            animate={{ opacity: 0, y: rose.y + 200 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="fixed text-2xl z-0 pointer-events-none"
          >
            🌹
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}


