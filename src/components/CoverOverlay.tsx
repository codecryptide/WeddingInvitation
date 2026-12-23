import React from 'react';
import { motion } from 'framer-motion';
import { MailOpen, Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../config/weddingData';
import { CountdownTimer } from './CountdownTimer';
import { FanoosLanternSprite } from './sprites/PixelWorldArt';

interface CoverOverlayProps {
  guestName: string;
  onOpen: () => void;
  isPhoneFrame?: boolean;
}

export const CoverOverlay: React.FC<CoverOverlayProps> = ({
  guestName,
  onOpen,
  isPhoneFrame = false,
}) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.55, ease: 'easeInOut' }}
      className={`absolute inset-0 z-50 flex flex-col items-center justify-between overflow-hidden px-4 text-center ${
        isPhoneFrame ? 'pt-11 pb-5' : 'py-6 sm:py-8'
      }`}
    >
      {/* Rich 2.5D Twilight Oasis Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="./assets/images/world-bg-oasis.jpg"
          alt="Arabian Oasis Harvest Moon Backdrop"
          className="w-full h-full object-cover pixelated scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1922]/80 via-[#0E232E]/55 to-[#09161E]/92" />
      </div>

      {/* Hanging Golden Arabian Lanterns at top corners */}
      <div className="absolute top-0 left-5 sm:left-10 pointer-events-none animate-lantern">
        <FanoosLanternSprite className="w-7 h-12 sm:w-9 sm:h-14" />
      </div>
      <div className="absolute top-0 right-5 sm:right-10 pointer-events-none animate-lantern">
        <FanoosLanternSprite className="w-7 h-12 sm:w-9 sm:h-14" />
      </div>

      {/* Top Calligraphy & Title */}
      <motion.div
        initial={{ y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="relative z-10 flex flex-col items-center mt-1"
      >
        <p className="font-arabic text-lg sm:text-xl text-[#FFE29A] drop-shadow">
          {WEDDING_DATA.quote.bismillah}
        </p>
        <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#E8B858]/15 border border-[#E8B858]/50 mt-2">
          <Sparkles className="w-3 h-3 text-[#FFD166]" />
          <span className="font-pixel text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-[#FFE8A3]">
            2.5D Interactive Wedding
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#FFF8E8] tracking-wide mt-2.5 drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
          {WEDDING_DATA.couple.groomShort}{' '}
          <span className="text-[#E8B858]">&amp;</span>{' '}
          {WEDDING_DATA.couple.brideShort}
        </h1>
        <p className="font-pixel text-[11px] text-[#B8D7DE] tracking-widest mt-1">
          {WEDDING_DATA.dateShort} · {WEDDING_DATA.hijriDate}
        </p>
      </motion.div>

      {/* Center Bara & Setiani Chibi Pixel Couple Portrait (Arabesque Arch Halo) */}
      <motion.div
        initial={{ scale: 0.88, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 180 }}
        className="relative z-10 my-2 flex flex-col items-center"
      >
        <div className="relative p-4 sm:p-5 rounded-t-full rounded-b-3xl border-2 border-[#E8B858]/70 bg-[#0E222C]/75 backdrop-blur-sm shadow-[0_0_45px_rgba(232,184,88,0.28)]">
          <div className="absolute -inset-1.5 rounded-t-full rounded-b-3xl border border-[#FFE8A3]/25 pointer-events-none" />
          <img
            src="./assets/images/bara-setiani-cutout.png"
            alt="Bara & Setiani Pixel Couple"
            className="w-36 h-36 sm:w-44 sm:h-44 object-contain pixelated animate-float-bob drop-shadow-[0_10px_14px_rgba(0,0,0,0.65)]"
          />
        </div>
      </motion.div>

      {/* Bottom Guest Invitation Card + Countdown + Open CTA */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="relative z-10 w-full max-w-sm flex flex-col items-center gap-3"
      >
        <div className="w-full rounded-xl border border-[#E8B858]/45 bg-[#0F242F]/85 backdrop-blur-md px-4 py-2.5 shadow-xl">
          <p className="text-[11px] text-[#9CC0CA]">Kepada Yth. Bapak/Ibu/Saudara/i</p>
          <p className="text-base sm:text-lg font-bold text-[#FFE8A3] mt-0.5 truncate">
            {guestName}
          </p>
        </div>

        <CountdownTimer compact />

        <button
          type="button"
          onClick={onOpen}
          className="pixel-btn w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-b from-[#69A83B] to-[#4A7D27] text-[#FFFDF5] font-pixel text-xs sm:text-sm tracking-wider uppercase flex items-center justify-center gap-2.5 cursor-pointer"
        >
          <MailOpen className="w-4 h-4" />
          Buka Undangan
        </button>
      </motion.div>
    </motion.div>
  );
};
