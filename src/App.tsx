import React, { useEffect, useState, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Monitor, Moon, Smartphone, Sparkles, Sun } from 'lucide-react';
import { GuestWish, StationId, WEDDING_DATA } from './config/weddingData';
import { CoverOverlay } from './components/CoverOverlay';
import { CharacterSelectOverlay } from './components/CharacterSelectOverlay';
import { World25D } from './components/World25D';
import { ActiveModalType, StationModals } from './components/modals/StationModals';
import { oasisAudio, TimeTheme } from './utils/audioEngine';
import { PixelGamerText } from './components/PixelGamerText';

const WISHES_STORAGE_KEY = 'bara_setiani_wishes_v1';
const RSVP_STORAGE_KEY = 'bara_setiani_rsvp_v1';

export default function App() {
  // Parse ?to=Nama+Tamu from URL cleanly
  const guestName = useMemo(() => {
    if (typeof window === 'undefined') return 'Tamu Undangan';
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('to') || params.get('tamu') || params.get('guest');
    return raw && raw.trim().length > 0 ? raw.trim() : 'Tamu Undangan';
  }, []);

  // Desktop View Mode Switcher: Desktop Widescreen 2.5D vs Phone Frame Mockup
  const [isDesktopScreen, setIsDesktopScreen] = useState(
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [desktopMode, setDesktopMode] = useState<'widescreen' | 'phone'>('widescreen');
  const [timeTheme, setTimeTheme] = useState<TimeTheme>('day');
  const [enable25DTilt, setEnable25DTilt] = useState(true);

  // Invitation Progression State
  const [stage, setStage] = useState<'cover' | 'select' | 'playing'>('cover');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  // Persistent Wishes (seeded with dummy data)
  const [wishes, setWishes] = useState<GuestWish[]>(() => {
    try {
      const saved = localStorage.getItem(WISHES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return WEDDING_DATA.initialWishes;
  });

  // Persistent RSVP
  const [rsvpSubmitted, setRsvpSubmitted] = useState<{
    name: string;
    guests: number;
    status: 'hadir' | 'ragu' | 'tidak';
  } | null>(() => {
    try {
      const saved = localStorage.getItem(RSVP_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const onResize = () => setIsDesktopScreen(window.innerWidth >= 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Escape key closes active modal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const musicUrls = useMemo(
    () => ({
      day: WEDDING_DATA.customMusicDayUrl || undefined,
      night: WEDDING_DATA.customMusicNightUrl || undefined,
    }),
    []
  );

  const handleSetTimeTheme = (next: TimeTheme) => {
    setTimeTheme(next);
    oasisAudio.setTheme(next);
    if (!oasisAudio.getPlaying()) {
      oasisAudio.playChime(next === 'day' ? 'day' : 'night');
    }
  };

  const handleToggleTimeTheme = () => {
    handleSetTimeTheme(timeTheme === 'day' ? 'night' : 'day');
  };

  const handleOpenInvitation = () => {
    oasisAudio.start(timeTheme, musicUrls);
    setIsPlayingMusic(true);
    oasisAudio.playChime('open');
    setStage('select');
  };

  const handleSelectCharacter = (chosen: 'male' | 'female') => {
    setGender(chosen);
    oasisAudio.playChime('success');
    setStage('playing');
  };

  const handleToggleMusic = () => {
    const nowPlaying = oasisAudio.toggle(timeTheme, musicUrls);
    setIsPlayingMusic(nowPlaying);
  };

  const handleAddWish = (wish: Omit<GuestWish, 'id' | 'createdAt'>) => {
    const next: GuestWish = {
      ...wish,
      id: `w-${Date.now()}`,
      createdAt: 'Baru saja',
    };
    setWishes((prev) => {
      const updated = [next, ...prev];
      try {
        localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  const handleSubmitRsvp = (data: {
    name: string;
    guests: number;
    status: 'hadir' | 'ragu' | 'tidak';
  }) => {
    setRsvpSubmitted(data);
    try {
      localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore
    }
  };

  const isPhoneFrameActive = isDesktopScreen && desktopMode === 'phone';

  const invitationContent = (
    <div className="relative w-full h-full overflow-hidden bg-[#0E202A]">
      {/* Core 2.5D World */}
      <World25D
        gender={gender}
        onToggleGender={() => setGender((g) => (g === 'male' ? 'female' : 'male'))}
        onOpenStation={(st: StationId) => setActiveModal(st)}
        onOpenShare={() => setActiveModal('share')}
        wishes={wishes}
        isPlayingMusic={isPlayingMusic}
        onToggleMusic={handleToggleMusic}
        timeTheme={timeTheme}
        onToggleTimeTheme={handleToggleTimeTheme}
        enable25DTilt={enable25DTilt}
        isPhoneFrame={isPhoneFrameActive}
        isInteractive={stage === 'playing' && activeModal === null}
      />

      {/* Cover Screen Overlay */}
      <AnimatePresence>
        {stage === 'cover' && (
          <CoverOverlay
            guestName={guestName}
            onOpen={handleOpenInvitation}
            isPhoneFrame={isPhoneFrameActive}
            timeTheme={timeTheme}
            onToggleTimeTheme={handleToggleTimeTheme}
          />
        )}
      </AnimatePresence>

      {/* Character Select Overlay */}
      <AnimatePresence>
        {stage === 'select' && (
          <CharacterSelectOverlay onSelect={handleSelectCharacter} />
        )}
      </AnimatePresence>

      {/* Interactive Modals (trapped cleanly inside Phone Frame OR Desktop Viewport!) */}
      <StationModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        guestName={guestName}
        wishes={wishes}
        onAddWish={handleAddWish}
        rsvpSubmitted={rsvpSubmitted}
        onSubmitRsvp={handleSubmitRsvp}
        isPhoneFrame={isPhoneFrameActive}
      />
    </div>
  );

  return (
    <div className="relative w-screen h-[100dvh] overflow-hidden bg-[#09161E] flex flex-col">
      {/* Desktop Mode Switcher Toolbar (Visible on Desktop >= 768px) */}
      {isDesktopScreen && (
        <header className="shrink-0 z-[100] h-11 px-4 bg-[#08141C]/95 border-b border-[#E8B858]/30 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E8B858] shadow-[0_0_8px_#FFD166]" />
            <PixelGamerText
              lines={[`${WEDDING_DATA.couple.groomShort} & ${WEDDING_DATA.couple.brideShort}`]}
              palette="cream-gold"
              className="h-5 w-auto"
            />
            <span className="hidden lg:inline font-pixel text-[9px] text-[#7EA6B2] px-2 py-0.5 rounded bg-[#102530] border border-[#244757]">
              2.5D Harvest Moon × Arabesque
            </span>
          </div>

          {/* Instant Day/Night + Desktop/Phone Switchers */}
          <div className="flex items-center gap-2">
            {/* Day / Night Theme Switch */}
            <div className="inline-flex items-center rounded-lg bg-[#0E222D] border border-[#E8B858]/40 p-0.5">
              <button
                type="button"
                onClick={() => handleSetTimeTheme('day')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                  timeTheme === 'day'
                    ? 'bg-[#FFE082] text-[#2B1B10] shadow'
                    : 'text-[#A8C6CF] hover:text-white'
                }`}
              >
                <Sun className="w-3.5 h-3.5" /> Siang
              </button>
              <button
                type="button"
                onClick={() => handleSetTimeTheme('night')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                  timeTheme === 'night'
                    ? 'bg-[#2C5A70] text-[#FFE8A3] shadow'
                    : 'text-[#A8C6CF] hover:text-white'
                }`}
              >
                <Moon className="w-3.5 h-3.5" /> Malam
              </button>
            </div>

            <div className="inline-flex items-center rounded-lg bg-[#0E222D] border border-[#E8B858]/40 p-0.5">
              <button
                type="button"
                onClick={() => setDesktopMode('widescreen')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                  desktopMode === 'widescreen'
                    ? 'bg-[#E8B858] text-[#10212A] shadow'
                    : 'text-[#A8C6CF] hover:text-white'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" /> Desktop 2.5D
              </button>
              <button
                type="button"
                onClick={() => setDesktopMode('phone')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all cursor-pointer ${
                  desktopMode === 'phone'
                    ? 'bg-[#E8B858] text-[#10212A] shadow'
                    : 'text-[#A8C6CF] hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" /> Phone Frame
              </button>
            </div>

            <button
              type="button"
              onClick={() => setEnable25DTilt((v) => !v)}
              title="Aktifkan/Nonaktifkan Efek Tilt Kamera 2.5D"
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-[10px] font-pixel transition-colors cursor-pointer ${
                enable25DTilt
                  ? 'bg-[#173545] border-[#E8B858]/60 text-[#FFE29A]'
                  : 'bg-[#0C1C25] border-[#33505E] text-[#7B9AA4]'
              }`}
            >
              <Sparkles className="w-3 h-3" /> 2.5D: {enable25DTilt ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="hidden xl:flex items-center gap-2 text-[10px] text-[#83A7B2] font-pixel">
            <span>
              ♪ {oasisAudio.getTrackLabel(timeTheme)} · Scroll / ← → berjalan
            </span>
          </div>
        </header>
      )}

      {/* Main Viewport Area */}
      <main className="relative flex-1 w-full overflow-hidden flex items-center justify-center">
        {isPhoneFrameActive ? (
          /* === SLEEK PHONE FRAME MODE ON DESKTOP === */
          <div className="relative w-full h-full flex items-center justify-center p-4 overflow-hidden">
            {/* Ambient Day / Night Backdrop behind Phone Frame */}
            {timeTheme === 'day' ? (
              <div
                className="absolute inset-0 pointer-events-none transition-all duration-500"
                style={{
                  background:
                    'linear-gradient(145deg, #1E5770 0%, #2C778D 45%, #2D5A3D 100%)',
                }}
              />
            ) : (
              <>
                <img
                  src="./assets/images/world-bg-oasis.jpg"
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover pixelated blur-md opacity-30 scale-110 pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#07131B]/85 via-[#0F2430]/70 to-[#07131B]/90 pointer-events-none" />
              </>
            )}

            {/* Decorative side info card on wide monitors */}
            <div className="hidden lg:flex flex-col gap-3 max-w-[270px] mr-10 relative z-10 text-left">
              <span className="font-pixel text-[10px] uppercase tracking-widest text-[#E8B858]">
                ★ The Wedding Of
              </span>
              <PixelGamerText
                lines={[
                  `${WEDDING_DATA.couple.groomShort} &`,
                  WEDDING_DATA.couple.brideShort,
                ]}
                palette="cream-gold"
                align="left"
                className="w-[225px] h-auto"
              />
              <p className="text-xs text-[#B4CFD6] leading-relaxed">
                Seluruh kontrol navigasi, musik, mini-map, galeri 2.5D, dan modal terkunci rapi di
                dalam layar ponsel tanpa ada elemen yang keluar batas.
              </p>
              <div className="rounded-xl border border-[#E8B858]/35 bg-[#0D202A]/80 p-3 text-[11px] text-[#CFE2E7] space-y-1">
                <p className="font-pixel text-[9px] text-[#FFE29A]">Kontrol Cepat:</p>
                <p>• Scroll / Drag layar untuk berjalan</p>
                <p>• Tombol panah ← → atau A / D</p>
                <p>• Klik objek bercahaya / tekan Enter</p>
              </div>
            </div>

            {/* Realistic Smartphone Hardware Bezel */}
            <div className="relative z-10 h-full max-h-[820px] aspect-[390/820] w-auto max-w-full rounded-[44px] p-[11px] bg-gradient-to-b from-[#2B3D48] via-[#15222A] to-[#0E181E] border-[3px] border-[#E8B858]/60 shadow-[0_30px_90px_rgba(0,0,0,0.85),0_0_40px_rgba(232,184,88,0.18)] flex flex-col">
              {/* Hardware Dynamic Island / Speaker Notch */}
              <div className="absolute top-[19px] left-1/2 -translate-x-1/2 z-[110] w-24 h-5 rounded-full bg-[#060C10] border border-[#22323C] flex items-center justify-center gap-2 pointer-events-none">
                <span className="w-8 h-1 rounded-full bg-[#1E2E38]" />
                <span className="w-2 h-2 rounded-full bg-[#142C3D] ring-1 ring-[#35637D]/60" />
              </div>

              {/* Inner Phone Screen */}
              <div className="relative flex-1 w-full rounded-[34px] overflow-hidden bg-[#0E202A] ring-1 ring-black/60">
                {invitationContent}
              </div>
            </div>
          </div>
        ) : (
          /* === FULL DESKTOP WIDESCREEN 2.5D OR NATIVE MOBILE === */
          <div className="relative w-full h-full">{invitationContent}</div>
        )}
      </main>
    </div>
  );
}
