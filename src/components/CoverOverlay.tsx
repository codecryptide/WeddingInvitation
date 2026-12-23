import React from 'react';
import { motion } from 'framer-motion';
import { MailOpen, Moon, Sparkles, Sun } from 'lucide-react';
import { WEDDING_DATA } from '../config/weddingData';
import { TimeTheme } from '../utils/audioEngine';
import { CountdownTimer } from './CountdownTimer';
import { FanoosLanternSprite } from './sprites/PixelWorldArt';
import { DaytimeVillageBackdrop } from './sprites/DaytimeVillageBackdrop';
import { PixelGamerText } from './PixelGamerText';

interface CoverOverlayProps {
  guestName: string;
  onOpen: () => void;
  isPhoneFrame?: boolean;
  timeTheme: TimeTheme;
  onToggleTimeTheme: () => void;
}

export const CoverOverlay: React.FC<CoverOverlayProps> = ({
  guestName,
  onOpen,
  isPhoneFrame = false,
  timeTheme,
  onToggleTimeTheme,
}) => {
  const isDay = timeTheme === 'day';

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.55, ease: 'easeInOut' }}
      className={`absolute inset-0 z-50 flex flex-col items-center justify-between overflow-hidden px-4 text-center ${
        isPhoneFrame ? 'pt-11 pb-5' : 'py-6 sm:py-8'
      }`}
    >
      {/* Dynamic Day / Night 2.5D Background */}
      <div className="absolute inset-0 -z-10 transition-opacity duration-500">
        {isDay ? (
          <>
            <div className="w-full h-full flex justify-center overflow-hidden">
              <DaytimeVillageBackdrop width={1600} />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-[#174861]/30 via-transparent to-[#1B3A26]/78" />
          </>
        ) : (
          <>
            <img
              src="./assets/images/world-bg-oasis.jpg"
              alt="Arabian Oasis Harvest Moon Backdrop"
              className="w-full h-full object-cover pixelated scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0A1922]/80 via-[#0E232E]/55 to-[#09161E]/92" />
          </>
        )}
      </div>

      {/* Quick Day/Night Switch Pill on Cover (great for Mobile & Phone Frame) */}
      <button
        type="button"
        onClick={onToggleTimeTheme}
        className={`absolute right-3 z-20 px-2.5 py-1.5 rounded-xl border-2 text-[10px] font-pixel flex items-center gap-1.5 shadow-lg transition-all cursor-pointer ${
          isPhoneFrame ? 'top-10' : 'top-3.5'
        } ${
          isDay
            ? 'bg-[#FFF7E2]/92 border-[#563122] text-[#3E2415] hover:bg-[#FFE8A3]'
            : 'bg-[#102430]/90 border-[#E8B858]/70 text-[#FFE29A] hover:bg-[#18384A]'
        }`}
      >
        {isDay ? (
          <>
            <Sun className="w-3.5 h-3.5 text-[#D9821E]" /> Siang
          </>
        ) : (
          <>
            <Moon className="w-3.5 h-3.5 text-[#FFD166]" /> Malam
          </>
        )}
      </button>

      {/* Hanging Golden Arabian Lanterns at top corners (night glows warm, day subtle brass) */}
      <div
        className={`absolute top-0 left-4 sm:left-10 pointer-events-none ${
          isDay ? 'opacity-80' : 'animate-lantern'
        }`}
      >
        <FanoosLanternSprite className="w-7 h-12 sm:w-9 sm:h-14" />
      </div>
      {!isPhoneFrame && (
        <div
          className={`absolute top-0 right-24 sm:right-28 pointer-events-none ${
            isDay ? 'opacity-80' : 'animate-lantern'
          }`}
        >
          <FanoosLanternSprite className="w-7 h-12 sm:w-9 sm:h-14" />
        </div>
      )}

      {/* Top Calligraphy & Pixel Gamer 3D Couple Wordmark */}
      <motion.div
        initial={{ y: -18, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="relative z-10 flex flex-col items-center mt-1 w-full"
      >
        <p
          className={`font-arabic text-base sm:text-lg drop-shadow ${
            isDay
              ? 'text-[#FFFDF2] px-3 py-0.5 rounded-full bg-[#194658]/55 backdrop-blur-[2px]'
              : 'text-[#FFE29A]'
          }`}
        >
          {WEDDING_DATA.quote.bismillah}
        </p>
        <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FBF4DF]/95 border-2 border-[#3A2123] shadow-md mt-1.5">
          <Sparkles className="w-3 h-3 text-[#C9483B]" />
          <span className="font-pixel text-[8.5px] sm:text-[9.5px] tracking-[0.16em] uppercase text-[#3A2123] font-bold">
            The Wedding Of
          </span>
        </div>

        <h1 className="sr-only">
          {WEDDING_DATA.couple.groomShort} &amp; {WEDDING_DATA.couple.brideShort}
        </h1>
        <div className="mt-2.5 flex justify-center w-full px-2">
          <PixelGamerText
            lines={[
              `${WEDDING_DATA.couple.groomShort} &`,
              WEDDING_DATA.couple.brideShort,
            ]}
            palette={isDay ? 'warm-peach' : 'cream-gold'}
            className={
              isPhoneFrame
                ? 'w-[220px] max-w-full h-auto'
                : 'w-[250px] sm:w-[300px] max-w-full h-auto'
            }
            ariaLabel={`${WEDDING_DATA.couple.groomShort} & ${WEDDING_DATA.couple.brideShort}`}
          />
        </div>

        <p
          className={`font-pixel text-[10px] sm:text-[11px] tracking-widest mt-1.5 px-3 py-0.5 rounded-full border ${
            isDay
              ? 'bg-[#1A4352]/80 border-[#FFF1C4]/70 text-[#FFF8E1]'
              : 'bg-[#0C1D27]/70 border-[#E8B858]/40 text-[#FFE8A3]'
          }`}
        >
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
        <div
          className={`relative p-4 sm:p-5 rounded-t-full rounded-b-3xl border-2 backdrop-blur-sm transition-all ${
            isDay
              ? 'border-[#563122] bg-[#FFF8E8]/85 shadow-[0_14px_34px_rgba(24,52,32,0.4)]'
              : 'border-[#E8B858]/70 bg-[#0E222C]/75 shadow-[0_0_45px_rgba(232,184,88,0.28)]'
          }`}
        >
          <div
            className={`absolute -inset-1.5 rounded-t-full rounded-b-3xl border pointer-events-none ${
              isDay ? 'border-[#E8B858]/60' : 'border-[#FFE8A3]/25'
            }`}
          />
          <img
            src="./assets/images/bara-setiani-cutout.png"
            alt="Bara & Setiani Pixel Couple"
            className={`${
              isPhoneFrame ? 'w-28 h-28' : 'w-32 h-32 sm:w-38 sm:h-38'
            } object-contain pixelated animate-float-bob drop-shadow-[0_10px_14px_rgba(0,0,0,0.45)]`}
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
        <div
          className={`w-full rounded-xl border-2 backdrop-blur-md px-4 py-2.5 shadow-xl ${
            isDay
              ? 'border-[#563122]/75 bg-[#FFF8EA]/92 text-[#2B1B12]'
              : 'border-[#E8B858]/45 bg-[#0F242F]/85 text-[#FFE8A3]'
          }`}
        >
          <p className={`text-[11px] ${isDay ? 'text-[#5C4534]' : 'text-[#9CC0CA]'}`}>
            Kepada Yth. Bapak/Ibu/Saudara/i
          </p>
          <p
            className={`text-base sm:text-lg font-bold mt-0.5 truncate ${
              isDay ? 'text-[#243E29]' : 'text-[#FFE8A3]'
            }`}
          >
            {guestName}
          </p>
        </div>

        <CountdownTimer compact />

        <button
          type="button"
          onClick={onOpen}
          className="gamer-pill-btn w-full sm:w-auto px-7 py-3 bg-gradient-to-b from-[#D9594C] to-[#B53D34] text-[#FFF8E8] font-display text-base sm:text-lg font-bold tracking-wider uppercase flex items-center justify-center gap-2.5 cursor-pointer"
        >
          <MailOpen className="w-4 h-4" />
          Buka Undangan
        </button>
      </motion.div>
    </motion.div>
  );
};
