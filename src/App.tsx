/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Activity, Terminal, ShieldAlert, Cpu } from 'lucide-react';

export default function App() {
  return (
    <div className="relative min-h-screen bg-black text-neon-cyan font-pixel selection:bg-neon-magenta selection:text-black p-4 md:p-8">
      {/* Visual Artifacts */}
      <div className="crt-overlay" />
      <div className="noise-overlay" />
      
      <header className="relative z-10 border-4 border-neon-cyan p-4 mb-12 flex flex-col md:flex-row items-center justify-between shadow-[8px_8px_0_0_#ff00ff]">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-neon-magenta flex items-center justify-center p-2">
            <Terminal className="text-black w-full h-full" />
          </div>
          <div>
            <h1 className="text-4xl font-black tracking-tighter glitch-cyan leading-none uppercase">NEON_PULSE_v2.0.42</h1>
            <p className="text-sm text-neon-magenta tracking-[0.3em] font-sans">STATUS: SIGNAL_UNSTABLE // AUTH: COMPROMISED</p>
          </div>
        </div>
        
        <div className="hidden lg:flex items-center gap-8 mt-4 md:mt-0">
          <div className="flex items-center gap-2 animate-pulse text-neon-lime">
            <Activity size={16} />
            <span className="text-xs uppercase">DATA_STREAM_FIXED</span>
          </div>
          <div className="flex items-center gap-2 text-neon-magenta">
            <ShieldAlert size={16} />
            <span className="text-xs uppercase">VOX_CORE_CONNECTED</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Main Interface Module */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-8 flex flex-col items-center bg-black border-2 border-neon-cyan p-1 shadow-[12px_12px_0_0_#ff00ff] overflow-hidden"
        >
          <div className="w-full bg-neon-cyan text-black px-4 py-1 mb-4 flex items-center justify-between font-bold text-xs uppercase tracking-widest flicker">
            <span>[ PROTOCOL: SNAKE_RETRIEVAL ]</span>
            <span>0xDEADBEEF</span>
          </div>
          <div className="w-full screen-tear">
            <SnakeGame />
          </div>
          <div className="w-full mt-8 p-4 border-t-2 border-neon-cyan/30 text-[10px] uppercase tracking-widest leading-relaxed opacity-60">
            SYSTEM_MESSAGE: PLEASE_MAINTAIN_COGNITIVE_SYNC. ANY_DATA_LOSS_IS_IRREVERSIBLE.
            LAST_LOGIN: ERROR_NULL_PTR
          </div>
        </motion.section>

        {/* Audio/Data Module */}
        <motion.section 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-4 flex flex-col gap-8"
        >
          <div className="bg-black border-2 border-neon-magenta p-1 shadow-[8px_8px_0_0_#00ffff]">
            <div className="bg-neon-magenta text-black px-4 py-1 mb-4 font-bold text-xs uppercase tracking-widest flicker">
              [ SUBSYSTEM: SONIC_ARRAY ]
            </div>
            <MusicPlayer />
          </div>

          <div className="bg-black border-2 border-neon-lime/30 p-6 text-neon-lime space-y-4 shadow-[4px_4px_0_0_#00ff0030]">
            <div className="flex items-center gap-2">
              <Cpu size={16} />
              <span className="text-xs font-bold uppercase tracking-widest">Core_Log</span>
            </div>
            <div className="font-sans text-[10px] space-y-1 opacity-80 overflow-hidden h-32 flex flex-col-reverse">
              <p>{'>>'} RECALIBRATING_SENSORS...</p>
              <p className="text-neon-magenta">{'>>'} WARNING: VOID_SYNC_FAIL</p>
              <p>{'>>'} FETCHING_SYNTH_DRIVERS... OK</p>
              <p>{'>>'} INITIALIZING_NEURAL_BUS...</p>
              <p>{'>>'} MEMORY_DUMP_SEGMENT_02_SUCCESS</p>
              <p className="text-neon-cyan">{'>>'} HANDSHAKE_SUCCESSFUL</p>
              <p>{'>>'} BOOT_SEQUENCE_INITIATED</p>
            </div>
          </div>
        </motion.section>
      </main>

      <footer className="relative z-10 mt-20 border-t-2 border-neon-cyan/20 pt-8 pb-12 flex flex-col md:flex-row justify-between items-center opacity-50 text-[10px] uppercase tracking-[0.5em]">
        <p>RAW_VERSION: SIGIL_7_BETA</p>
        <p className="flicker text-neon-magenta">VOID_CORE_ACTIVE</p>
        <p>© PULSE_CORP_2026_ARCHIVE</p>
      </footer>
    </div>
  );
}


