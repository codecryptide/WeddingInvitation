import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { GuestAvatarSprite } from './sprites/PixelWorldArt';

interface CharacterSelectOverlayProps {
  onSelect: (gender: 'male' | 'female') => void;
}

export const CharacterSelectOverlay: React.FC<CharacterSelectOverlayProps> = ({ onSelect }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-40 bg-[#08151D]/82 backdrop-blur-md flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, y: 18 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.92, opacity: 0 }}
        className="w-full max-w-sm rounded-2xl border-2 border-[#E8B858]/70 bg-gradient-to-b from-[#152E3B] to-[#0E212B] p-6 text-center shadow-[0_24px_60px_rgba(0,0,0,0.65)] arabesque-pattern"
      >
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8B858]/15 border border-[#E8B858]/40 text-[#FFE29A] font-pixel text-[9px] uppercase tracking-wider">
          <Sparkles className="w-3 h-3" /> Character Select
        </div>
        <h2 className="font-display text-2xl font-bold text-[#FFF7E6] mt-3">
          Pilih Karaktermu
        </h2>
        <p className="text-xs text-[#A8C7D0] mt-1.5 leading-relaxed">
          Jelajahi desa Harvest Moon Oasis milik Bara &amp; Setiani dan klik tiap stasiun yang menyala.
        </p>

        <div className="grid grid-cols-2 gap-3.5 mt-5">
          <button
            type="button"
            onClick={() => onSelect('male')}
            className="group flex flex-col items-center gap-2.5 p-4 rounded-xl border-2 border-[#4B8596]/60 bg-[#102530]/90 hover:border-[#FFD166] hover:bg-[#173545] transition-all cursor-pointer"
          >
            <div className="w-16 h-20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <GuestAvatarSprite gender="male" facing="right" isMoving={false} className="w-14 h-18" />
            </div>
            <span className="pixel-btn w-full py-1.5 rounded-lg bg-[#2E758C] text-white font-pixel text-[11px]">
              Pria
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelect('female')}
            className="group flex flex-col items-center gap-2.5 p-4 rounded-xl border-2 border-[#C2788D]/60 bg-[#102530]/90 hover:border-[#FFD166] hover:bg-[#173545] transition-all cursor-pointer"
          >
            <div className="w-16 h-20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <GuestAvatarSprite gender="female" facing="right" isMoving={false} className="w-14 h-18" />
            </div>
            <span className="pixel-btn w-full py-1.5 rounded-lg bg-[#B85872] text-white font-pixel text-[11px]">
              Wanita
            </span>
          </button>
        </div>

        <p className="text-[10px] text-[#83A7B2] mt-4">
          Tip: Kamu bisa ganti karakter kapan saja melalui tombol <span className="text-[#FFE29A]">♂ ♀</span> di bawah layar.
        </p>
      </motion.div>
    </motion.div>
  );
};
