import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Heart,
  Moon,
  Volume2,
  VolumeX,
  Share2,
  Sparkles,
  Sun,
} from 'lucide-react';
import {
  GuestWish,
  StationId,
  WEDDING_DATA,
  WORLD_STATIONS,
  WORLD_WIDTH,
} from '../config/weddingData';
import {
  ArabianCottageSprite,
  ArabianPavilionSprite,
  BirchTreeSprite,
  CatSprite,
  ChickenSprite,
  CrewNpcSprite,
  FanoosLanternSprite,
  GiftChestSprite,
  GuestAvatarSprite,
  MailboxSprite,
  MossyDioramaGround,
  NoticeBoardSprite,
  OasisPalmSprite,
  RedMushroomSprite,
  VillageFenceAndFlowers,
  WeddingEaselSprite,
} from './sprites/PixelWorldArt';
import { DaytimeVillageBackdrop } from './sprites/DaytimeVillageBackdrop';
import { oasisAudio, TimeTheme } from '../utils/audioEngine';
import { PixelGamerText } from './PixelGamerText';

interface World25DProps {
  gender: 'male' | 'female';
  onToggleGender: () => void;
  onOpenStation: (station: StationId) => void;
  onOpenShare: () => void;
  wishes: GuestWish[];
  isPlayingMusic: boolean;
  onToggleMusic: () => void;
  timeTheme: TimeTheme;
  onToggleTimeTheme: () => void;
  enable25DTilt: boolean;
  isPhoneFrame: boolean;
  isInteractive: boolean;
}

const VIRTUAL_SCROLL_HEIGHT = 7600;

export const World25D: React.FC<World25DProps> = ({
  gender,
  onToggleGender,
  onOpenStation,
  onOpenShare,
  wishes,
  isPlayingMusic,
  onToggleMusic,
  timeTheme,
  onToggleTimeTheme,
  enable25DTilt,
  isPhoneFrame,
  isInteractive,
}) => {
  const isDay = timeTheme === 'day';
  const stageRef = useRef<HTMLDivElement | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const [stageWidth, setStageWidth] = useState(isPhoneFrame ? 390 : 1024);
  const [worldX, setWorldX] = useState(140); // Avatar position in world coords
  const [facing, setFacing] = useState<'right' | 'left'>('right');
  const [isMoving, setIsMoving] = useState(false);
  const [cameraTilt, setCameraTilt] = useState({ rx: 0, ry: 0 });
  const [petHeartBurst, setPetHeartBurst] = useState(false);

  const prevXRef = useRef(140);
  const moveTimeoutRef = useRef<number | null>(null);
  const holdDirRef = useRef<-1 | 0 | 1>(0);
  const dragStateRef = useRef<{ active: boolean; startX: number; startScroll: number }>({
    active: false,
    startX: 0,
    startScroll: 0,
  });

  // Measure active stage container width cleanly (supports instant switching Desktop <-> Phone Frame!)
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const update = () => setStageWidth(el.clientWidth || 390);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isPhoneFrame]);

  // Precomputed floating firefly particles across 2.5D depth planes
  const fireflies = useMemo(
    () =>
      Array.from({ length: 24 }).map((_, i) => ({
        id: i,
        left: `${(i * 4.3 + (i % 3) * 1.7) % 98}%`,
        top: `${16 + ((i * 11) % 58)}%`,
        size: i % 3 === 0 ? 5 : 3.5,
        dur: `${5.5 + (i % 5) * 1.3}s`,
        delay: `${(i % 7) * 0.7}s`,
        depth: i % 2 === 0 ? 'front' : 'mid',
      })),
    []
  );

  // Max avatar coordinate
  const minAvatarX = 140;
  const maxAvatarX = WORLD_WIDTH - 140;

  // Map scrollTop -> avatar X position
  const handleScroll = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const maxScroll = scroller.scrollHeight - scroller.clientHeight;
    if (maxScroll <= 0) return;
    const progress = Math.max(0, Math.min(1, scroller.scrollTop / maxScroll));
    const nextX = minAvatarX + progress * (maxAvatarX - minAvatarX);

    if (Math.abs(nextX - prevXRef.current) > 0.6) {
      setFacing(nextX >= prevXRef.current ? 'right' : 'left');
      prevXRef.current = nextX;
      setIsMoving(true);
      if (moveTimeoutRef.current) window.clearTimeout(moveTimeoutRef.current);
      moveTimeoutRef.current = window.setTimeout(() => setIsMoving(false), 180);
    }
    setWorldX(nextX);
  }, [maxAvatarX]);

  // Smooth jump to any station via Mini-Map
  const scrollToWorldX = useCallback(
    (targetX: number) => {
      const scroller = scrollerRef.current;
      if (!scroller) return;
      const maxScroll = scroller.scrollHeight - scroller.clientHeight;
      const ratio = Math.max(0, Math.min(1, (targetX - minAvatarX) / (maxAvatarX - minAvatarX)));
      scroller.scrollTo({ top: ratio * maxScroll, behavior: 'smooth' });
    },
    [maxAvatarX]
  );

  // Continuous hold-to-walk loop for Arrow buttons & Keyboard
  useEffect(() => {
    let rafId = 0;
    const step = () => {
      if (holdDirRef.current !== 0 && scrollerRef.current && isInteractive) {
        scrollerRef.current.scrollTop += holdDirRef.current * 14;
      }
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInteractive]);

  // Nearest active station for proximity glow & Enter key
  const activeStation = useMemo(() => {
    let closest: (typeof WORLD_STATIONS)[number] | null = null;
    let bestDist = 185;
    for (const st of WORLD_STATIONS) {
      const d = Math.abs(worldX - st.x);
      if (d < bestDist) {
        bestDist = d;
        closest = st;
      }
    }
    return closest;
  }, [worldX]);

  // Keyboard navigation (ArrowLeft / ArrowRight / A / D / Enter)
  useEffect(() => {
    if (!isInteractive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        holdDirRef.current = 1;
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        holdDirRef.current = -1;
      } else if (e.key === 'Enter' && activeStation) {
        if (activeStation.id === 'pets') {
          setPetHeartBurst(true);
          oasisAudio.playChime('heart');
          setTimeout(() => setPetHeartBurst(false), 1200);
        } else {
          oasisAudio.playChime('open');
          onOpenStation(activeStation.id);
        }
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (['ArrowRight', 'ArrowLeft', 'a', 'A', 'd', 'D'].includes(e.key)) {
        holdDirRef.current = 0;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [isInteractive, activeStation, onOpenStation]);

  // Horizontal wheel + pointer drag convenience
  const handleWheel = (e: React.WheelEvent) => {
    if (!scrollerRef.current || !isInteractive) return;
    // Allow both vertical scroll and trackpad horizontal swipe
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    scrollerRef.current.scrollTop += delta * 0.9;
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!isInteractive) return;
    if ((e.target as HTMLElement).closest('button, a')) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: scrollerRef.current?.scrollTop ?? 0,
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    // 2.5D Camera Tilt response to cursor position
    if (enable25DTilt && stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      setCameraTilt({ rx: -ny * 4.5, ry: nx * 5.5 });
    }

    // Drag-to-walk horizontally
    if (dragStateRef.current.active && scrollerRef.current) {
      const dx = dragStateRef.current.startX - e.clientX;
      scrollerRef.current.scrollTop = dragStateRef.current.startScroll + dx * 2.1;
    }
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
  };

  // Camera follow offset (clamped smoothly to world bounds)
  const rawCameraX = worldX - stageWidth * 0.42;
  const maxCameraX = Math.max(0, WORLD_WIDTH - stageWidth);
  const cameraX = Math.max(0, Math.min(maxCameraX, rawCameraX));
  const progressRatio = (worldX - minAvatarX) / (maxAvatarX - minAvatarX);

  const handleStationClick = (id: StationId) => {
    if (id === 'pets') {
      setPetHeartBurst(true);
      oasisAudio.playChime('heart');
      setTimeout(() => setPetHeartBurst(false), 1200);
      return;
    }
    oasisAudio.playChime('open');
    onOpenStation(id);
  };

  return (
    <div
      ref={stageRef}
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => {
        handlePointerUp();
        setCameraTilt({ rx: 0, ry: 0 });
      }}
      className={`relative w-full h-full overflow-clip select-none transition-colors duration-500 ${
        isDay ? 'bg-[#6BCBF0]' : 'bg-[#10242F]'
      }`}
    >
      {/* Hidden native vertical scroll driver for silky mobile touch scrolling */}
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="absolute inset-0 z-10 overflow-y-auto overflow-x-hidden no-scrollbar"
        style={{ pointerEvents: isInteractive ? 'auto' : 'none' }}
      >
        <div style={{ height: VIRTUAL_SCROLL_HEIGHT, width: '100%' }} />
      </div>

      {/* === 2.5D MULTI-PLANE PARALLAX DIORAMA CAMERA (Isolated overflow-clip layer!) === */}
      <div className="absolute inset-0 overflow-clip scene-3d pointer-events-none">
      <div
        className="absolute inset-0 pointer-events-none preserve-3d transition-transform duration-200 ease-out"
        style={{
          transform: enable25DTilt
            ? `rotateX(${cameraTilt.rx}deg) rotateY(${cameraTilt.ry}deg) scale(1.03)`
            : 'none',
        }}
      >
        {/* Z-LAYER 0: Far Panorama (0.16x parallax) — Day Village vs Night Arabian Oasis */}
        <div
          className="absolute inset-y-0 left-0 will-change-transform"
          style={{
            width: Math.max(stageWidth * 1.65, 1920),
            transform: `translate3d(${-cameraX * 0.16}px, 0, -90px) scale(1.12)`,
          }}
        >
          {isDay ? (
            <DaytimeVillageBackdrop width={Math.max(stageWidth * 1.65, 1920)} />
          ) : (
            <>
              <img
                src="./assets/images/world-bg-oasis.jpg"
                alt="Arabian Oasis Sky"
                className="w-full h-full object-cover object-center pixelated brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-[#0C1F2B]/35 via-transparent to-[#0D212B]/65" />
            </>
          )}
        </div>

        {/* Z-LAYER 1: Mid-Distance Trees & Oasis Palm Silhouettes (0.42x parallax) */}
        <div
          className={`absolute inset-x-0 bottom-[175px] h-[250px] will-change-transform ${
            isDay ? 'opacity-80' : 'opacity-65'
          }`}
          style={{
            width: WORLD_WIDTH * 0.72,
            transform: `translate3d(${-cameraX * 0.42}px, 0, -35px)`,
          }}
        >
          {[140, 460, 820, 1180, 1520, 1890].map((px, i) => (
            <div key={px} className="absolute bottom-0" style={{ left: px }}>
              {i % 2 === 0 ? (
                <BirchTreeSprite
                  variant="medium"
                  className={`w-16 h-24 ${isDay ? 'brightness-95 saturate-110' : 'brightness-50'}`}
                />
              ) : (
                <OasisPalmSprite
                  className={`w-20 h-28 ${isDay ? 'brightness-95 saturate-110' : 'brightness-50'}`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Mid-depth atmospheric particles: Daytime Blossom Petals vs Night Fireflies */}
        <div className="absolute inset-0 overflow-hidden">
          {fireflies
            .filter((f) => f.depth === 'mid')
            .map((f) =>
              isDay ? (
                <span
                  key={f.id}
                  className="absolute rounded-sm animate-petal"
                  style={
                    {
                      left: f.left,
                      top: f.top,
                      width: f.size + 2,
                      height: f.size,
                      backgroundColor: f.id % 4 === 0 ? '#FFE680' : '#FFF4F7',
                      boxShadow: '0 1px 4px rgba(255,255,255,0.65)',
                      '--dur': f.dur,
                      '--delay': f.delay,
                    } as React.CSSProperties
                  }
                />
              ) : (
                <span
                  key={f.id}
                  className="absolute rounded-full bg-[#FFE28A] shadow-[0_0_10px_#FFBE4D] animate-firefly"
                  style={
                    {
                      left: f.left,
                      top: f.top,
                      width: f.size,
                      height: f.size,
                      '--dur': f.dur,
                      '--delay': f.delay,
                    } as React.CSSProperties
                  }
                />
              )
            )}
        </div>

        {/* Z-LAYER 2: MAIN INTERACTIVE 2.5D HARVEST MOON × ARABIC STAGE (1.0x speed) */}
        <div
          className="absolute bottom-0 left-0 will-change-transform"
          style={{
            width: WORLD_WIDTH,
            height: '100%',
            transform: `translate3d(${-cameraX}px, 0, 0px)`,
          }}
        >
          {/* Overhead Arabian Fanoos Lanterns (glowing amber at night, crisp golden brass by day) */}
          <div className="absolute bottom-[360px] left-0 right-0 flex justify-around pointer-events-none px-12">
            {[260, 620, 1020, 1420, 1840, 2240, 2660].map((lx, idx) => (
              <div
                key={lx}
                className={`absolute ${isDay ? '' : 'animate-lantern'}`}
                style={{ left: lx, top: idx % 2 === 0 ? 0 : 14 }}
              >
                {!isDay && (
                  <div
                    className="absolute -inset-6 rounded-full pointer-events-none"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(255,209,102,0.34) 0%, transparent 70%)',
                    }}
                  />
                )}
                <FanoosLanternSprite className="w-6 h-10 relative z-10" />
              </div>
            ))}
          </div>

          {/* === STAGE SCENERY PROPS (Birch Trees, Oasis Palms, Fence & Flowers, Cottage, Pavilion) === */}
          <div
            className={`absolute bottom-[174px] inset-x-0 h-[340px] transition-[filter] duration-500 ${
              isDay ? 'brightness-108 saturate-112' : ''
            }`}
          >
            {/* Daytime Harvest Moon Wooden Village Fence & Wildflowers */}
            {isDay && (
              <div className="absolute bottom-0 left-0 right-0 z-0 opacity-95">
                <VillageFenceAndFlowers worldWidth={WORLD_WIDTH} />
              </div>
            )}
            {/* Left Starter Zone: Birch Trees + Harvest Moon Arabesque Cottage */}
            <BirchTreeSprite variant="tall" className="absolute bottom-0 left-[55px] w-24 h-40" />
            <ArabianCottageSprite className="absolute bottom-0 left-[145px] w-[185px] h-[162px] drop-shadow-[0_12px_18px_rgba(0,0,0,0.6)]" />
            <RedMushroomSprite className="absolute bottom-0 left-[335px] w-7 h-8" />

            {/* Scenic mid-world trees & mushrooms */}
            <BirchTreeSprite variant="medium" className="absolute bottom-0 left-[545px] w-20 h-32" />
            <OasisPalmSprite className="absolute bottom-0 left-[940px] w-24 h-36" />
            <RedMushroomSprite className="absolute bottom-0 left-[1045px] w-8 h-9" />
            <BirchTreeSprite variant="tall" className="absolute bottom-0 left-[1390px] w-24 h-40" />
            <RedMushroomSprite className="absolute bottom-0 left-[1495px] w-6 h-7" />
            <OasisPalmSprite className="absolute bottom-0 left-[1870px] w-24 h-36" />
            <BirchTreeSprite variant="medium" className="absolute bottom-0 left-[2235px] w-20 h-32" />

            {/* Wedding Easel Sign before Pavilion */}
            <WeddingEaselSprite
              dateShort={WEDDING_DATA.dateShort}
              className="absolute bottom-0 left-[2300px] drop-shadow-[0_8px_12px_rgba(0,0,0,0.5)]"
            />

            {/* GRAND ARABIAN WEDDING PAVILION (Backdrop for Bara & Setiani) */}
            <ArabianPavilionSprite className="absolute bottom-0 left-[2425px] w-[290px] h-[240px] drop-shadow-[0_16px_26px_rgba(0,0,0,0.65)]" />
            <OasisPalmSprite className="absolute bottom-0 left-[2725px] w-24 h-36" />

            {/* === INTERACTIVE STATIONS (clickable via pointer-events-auto!) === */}

            {/* STATION 1: RED MAILBOX (Invitation & Quranic Verse) */}
            <button
              type="button"
              onClick={() => handleStationClick('mailbox')}
              className={`absolute bottom-0 left-[395px] z-20 pointer-events-auto group flex flex-col items-center cursor-pointer transition-transform hover:scale-105 ${
                activeStation?.id === 'mailbox' ? 'station-glow' : 'station-idle-hover'
              }`}
            >
              <span
                className={`mb-2 px-2.5 py-1 rounded-lg border font-pixel text-[9px] whitespace-nowrap shadow-lg transition-all ${
                  activeStation?.id === 'mailbox'
                    ? 'bg-[#FFE8A3] text-[#172830] border-[#8A5A18] opacity-100 -translate-y-1'
                    : 'bg-[#112632]/90 text-[#FFE8A3] border-[#E8B858]/50 opacity-85'
                }`}
              >
                ✉ Surat Undangan
              </span>
              <MailboxSprite className="w-12 h-16" />
            </button>

            {/* STATION 2: HARVEST MOON PATROLLING CHICKEN & CAT */}
            <div className="absolute bottom-0 left-[630px] z-20 pointer-events-none">
              <div className="animate-chick-patrol">
                <ChickenSprite className="w-9 h-9" />
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleStationClick('pets')}
              className={`absolute bottom-0 left-[795px] z-20 pointer-events-auto flex flex-col items-center cursor-pointer ${
                activeStation?.id === 'pets' ? 'station-glow' : ''
              }`}
            >
              {petHeartBurst ? (
                <span className="mb-1 px-2 py-0.5 rounded-full bg-[#E53935] text-white font-pixel text-[9px] animate-bounce">
                  ♥ Meow! Selamat Bara &amp; Setiani!
                </span>
              ) : (
                activeStation?.id === 'pets' && (
                  <span className="mb-1 px-2 py-0.5 rounded-lg bg-[#112632]/90 border border-[#E8B858]/50 text-[#FFE8A3] font-pixel text-[9px]">
                    ... Meow? (Klik)
                  </span>
                )
              )}
              <div className="animate-cat-patrol">
                <CatSprite className="w-11 h-9" />
              </div>
            </button>

            {/* STATION 3: NOTICE BOARD (LOVE STORY & 2.5D GALLERY) */}
            <button
              type="button"
              onClick={() => handleStationClick('gallery')}
              className={`absolute bottom-0 left-[1135px] z-20 pointer-events-auto flex flex-col items-center cursor-pointer transition-transform hover:scale-105 ${
                activeStation?.id === 'gallery' ? 'station-glow' : 'station-idle-hover'
              }`}
            >
              <span
                className={`mb-2 px-3 py-1 rounded-lg border font-pixel text-[9px] whitespace-nowrap shadow-lg transition-all ${
                  activeStation?.id === 'gallery'
                    ? 'bg-[#FFE8A3] text-[#172830] border-[#8A5A18] -translate-y-1'
                    : 'bg-[#112632]/90 text-[#FFE8A3] border-[#E8B858]/50'
                }`}
              >
                ★ Kisah &amp; Galeri 2.5D
              </span>
              <NoticeBoardSprite className="w-24 h-24" />
            </button>

            {/* STATION 4: WEDDING CREW NPC (EVENTS, MAPS & RSVP) */}
            <button
              type="button"
              onClick={() => handleStationClick('event')}
              className={`absolute bottom-0 left-[1655px] z-20 pointer-events-auto flex flex-col items-center cursor-pointer transition-transform hover:scale-105 ${
                activeStation?.id === 'event' ? 'station-glow' : 'station-idle-hover'
              }`}
            >
              <span
                className={`mb-2 px-3 py-1 rounded-lg border font-pixel text-[9px] whitespace-nowrap shadow-lg transition-all ${
                  activeStation?.id === 'event'
                    ? 'bg-[#FFE8A3] text-[#172830] border-[#8A5A18] -translate-y-1'
                    : 'bg-[#112632]/90 text-[#FFE8A3] border-[#E8B858]/50'
                }`}
              >
                📅 Jadwal &amp; RSVP
              </span>
              <CrewNpcSprite className="w-14 h-20" />
            </button>

            {/* STATION 5: ARABIAN GIFT CHEST (GIFT & AMPLOP DIGITAL) */}
            <button
              type="button"
              onClick={() => handleStationClick('gift')}
              className={`absolute bottom-0 left-[2080px] z-20 pointer-events-auto flex flex-col items-center cursor-pointer transition-transform hover:scale-105 ${
                activeStation?.id === 'gift' ? 'station-glow' : 'station-idle-hover'
              }`}
            >
              <span
                className={`mb-2 px-3 py-1 rounded-lg border font-pixel text-[9px] whitespace-nowrap shadow-lg transition-all ${
                  activeStation?.id === 'gift'
                    ? 'bg-[#FFE8A3] text-[#172830] border-[#8A5A18] -translate-y-1'
                    : 'bg-[#112632]/90 text-[#FFE8A3] border-[#E8B858]/50'
                }`}
              >
                🎁 Kado &amp; Amplop
              </span>
              <GiftChestSprite className="w-16 h-14" />
            </button>

            {/* STATION 6: BARA & SETIANI CHIBI PIXEL COUPLE AT THE PAVILION */}
            <button
              type="button"
              onClick={() => handleStationClick('couple')}
              className={`absolute bottom-2 left-[2510px] z-20 pointer-events-auto flex flex-col items-center cursor-pointer transition-transform hover:scale-105 ${
                activeStation?.id === 'couple' ? 'station-glow' : 'station-idle-hover'
              }`}
            >
              <span
                className={`mb-1 px-3 py-1 rounded-lg border font-pixel text-[9px] whitespace-nowrap shadow-lg transition-all ${
                  activeStation?.id === 'couple'
                    ? 'bg-[#FFE8A3] text-[#172830] border-[#8A5A18] -translate-y-1'
                    : 'bg-[#112632]/90 text-[#FFE8A3] border-[#E8B858]/50'
                }`}
              >
                ♥ Bara &amp; Setiani
              </span>
              <img
                src="./assets/images/bara-setiani-cutout.png"
                alt="Bara & Setiani"
                className="w-[116px] h-[106px] object-contain pixelated animate-float-bob drop-shadow-[0_10px_12px_rgba(0,0,0,0.7)]"
              />
            </button>

            {/* STATION 7: GUESTBOOK / WISHES WALL AT END OF VILLAGE */}
            <div className="absolute bottom-2 left-[2815px] z-20 w-[225px] pointer-events-auto">
              <button
                type="button"
                onClick={() => handleStationClick('wishes')}
                className={`w-full rounded-xl border-2 p-3 text-left transition-all cursor-pointer bg-[#102430]/92 backdrop-blur-sm shadow-2xl ${
                  activeStation?.id === 'wishes'
                    ? 'border-[#FFD166] station-glow'
                    : 'border-[#E8B858]/60 hover:border-[#FFD166]'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-2">
                  <span className="font-pixel text-[9px] text-[#FFE29A] uppercase">
                    ★ Dinding Doa ({wishes.length})
                  </span>
                  <Heart className="w-3.5 h-3.5 text-[#FF6B6B] fill-[#FF6B6B]" />
                </div>
                <div className="space-y-1.5 max-h-[125px] overflow-hidden">
                  {wishes.slice(0, 2).map((w) => (
                    <div
                      key={w.id}
                      className="rounded-lg bg-[#0A1922]/90 border border-[#30505E] p-2"
                    >
                      <p className="text-[10px] font-bold text-[#FFE8A3] truncate">{w.name}</p>
                      <p className="text-[9.5px] text-[#C5DDE2] line-clamp-2 leading-snug mt-0.5">
                        “{w.message}”
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-2 text-center font-pixel text-[9px] py-1.5 rounded-lg bg-[#69A83B] text-white">
                  + Tulis Doa &amp; Lihat Semua
                </div>
              </button>
            </div>

            {/* === PLAYER WALKING AVATAR === */}
            <div
              className="absolute bottom-0 z-30 pointer-events-none will-change-transform"
              style={{
                left: worldX - 28,
              }}
            >
              <GuestAvatarSprite
                gender={gender}
                facing={facing}
                isMoving={isMoving}
                className="w-14 h-[74px] drop-shadow-[0_8px_10px_rgba(0,0,0,0.65)]"
              />
            </div>
          </div>

          {/* === MULTI-LEVEL CUTAWAY MOSSY EARTH DIORAMA FLOOR (Image 1 Signature!) === */}
          <div className="absolute bottom-0 left-0 right-0 z-20">
            <MossyDioramaGround worldWidth={WORLD_WIDTH} isDay={isDay} />
          </div>
        </div>

        {/* Z-LAYER 3: Foreground Depth Parallax Particles (Petals by Day, Fireflies by Night) */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden"
          style={{ transform: 'translateZ(35px)' }}
        >
          {fireflies
            .filter((f) => f.depth === 'front')
            .map((f) =>
              isDay ? (
                <span
                  key={f.id}
                  className="absolute rounded-sm animate-petal"
                  style={
                    {
                      left: f.left,
                      top: f.top,
                      width: f.size + 3,
                      height: f.size + 1,
                      backgroundColor: f.id % 3 === 0 ? '#FFE885' : '#FFFFFF',
                      boxShadow: '0 2px 6px rgba(255,244,210,0.75)',
                      '--dur': f.dur,
                      '--delay': f.delay,
                    } as React.CSSProperties
                  }
                />
              ) : (
                <span
                  key={f.id}
                  className="absolute rounded-full bg-[#FFF0B3] shadow-[0_0_14px_#FFD166] animate-firefly"
                  style={
                    {
                      left: f.left,
                      top: f.top,
                      width: f.size + 1,
                      height: f.size + 1,
                      '--dur': f.dur,
                      '--delay': f.delay,
                    } as React.CSSProperties
                  }
                />
              )
            )}
        </div>
      </div>
      </div>

      {/* === FIXED IN-STAGE HUD CONTROLS (PINNED OUTSIDE 3D/SCROLL LAYER!) === */}
      {isInteractive && (
        <div className="absolute inset-0 z-30 pointer-events-none">
          {/* Top-Left: Audio Toggle + Day/Night Theme Switch + Share Link Button */}
          <div
            className={`absolute left-3 z-30 flex items-center gap-1.5 sm:gap-2 pointer-events-auto ${
              isPhoneFrame ? 'top-10' : 'top-3'
            }`}
          >
            <button
              type="button"
              onClick={onToggleMusic}
              title={
                isPlayingMusic
                  ? `Matikan Musik (${oasisAudio.getTrackLabel(timeTheme)})`
                  : `Putar Musik (${oasisAudio.getTrackLabel(timeTheme)})`
              }
              className={`h-9 px-2.5 rounded-xl border flex items-center justify-center gap-1.5 backdrop-blur-md transition-all cursor-pointer shadow-lg ${
                isPlayingMusic
                  ? 'bg-[#122B38]/90 border-[#E8B858]/70 text-[#FFE29A]'
                  : 'bg-[#0C1B24]/80 border-[#4A6A76] text-[#8AA7B2]'
              }`}
            >
              {isPlayingMusic ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              {!isPhoneFrame && isPlayingMusic && (
                <span className="hidden lg:inline font-pixel text-[8.5px] text-[#FFE8A3]">
                  ♪ {oasisAudio.getTrackLabel(timeTheme)}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={onToggleTimeTheme}
              title={isDay ? 'Ganti ke Mode Malam (Oasis Lullaby)' : 'Ganti ke Mode Siang (Morning Meadow)'}
              className={`w-9 h-9 rounded-xl border flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-lg ${
                isDay
                  ? 'bg-[#FFF6DD]/92 border-[#563122] text-[#C97316] hover:bg-[#FFE6A3]'
                  : 'bg-[#122B38]/90 border-[#E8B858]/70 text-[#FFD166] hover:bg-[#1B3E50]'
              }`}
            >
              {isDay ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => {
                oasisAudio.playChime('open');
                onOpenShare();
              }}
              title="Buat Link Undangan Tamu (?to=)"
              className="h-9 px-2.5 rounded-xl bg-[#122B38]/90 border border-[#E8B858]/55 text-[#FFE29A] backdrop-blur-md flex items-center gap-1.5 text-[10px] font-pixel hover:bg-[#E8B858] hover:text-[#10222B] transition-colors cursor-pointer shadow-lg"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className={isPhoneFrame ? 'hidden' : 'hidden sm:inline'}>Link Tamu</span>
            </button>
          </div>

          {/* Top-Center: Floating Pixel Gamer Title Emblem (safely below Dynamic Island in Phone Frame) */}
          <div
            className={`absolute left-1/2 -translate-x-1/2 z-20 pointer-events-none text-center ${
              isPhoneFrame ? 'top-[86px]' : 'top-2.5'
            }`}
          >
            <div
              className={`px-3.5 py-1 rounded-2xl border-2 backdrop-blur-md shadow-lg flex items-center justify-center ${
                isDay
                  ? 'bg-[#1A4252]/82 border-[#FFF1C4]/70'
                  : 'bg-[#0D202A]/82 border-[#E8B858]/55'
              }`}
            >
              <PixelGamerText
                lines={[`${WEDDING_DATA.couple.groomShort} & ${WEDDING_DATA.couple.brideShort}`]}
                palette={isDay ? 'warm-peach' : 'cream-gold'}
                className={isPhoneFrame ? 'h-5 w-auto' : 'h-6 sm:h-7 w-auto'}
              />
            </div>
          </div>

          {/* Top-Right: Direct 2.5D Gallery Shortcut Pill */}
          <div
            className={`absolute right-3 z-30 pointer-events-auto ${
              isPhoneFrame ? 'top-10' : 'top-3'
            }`}
          >
            <button
              type="button"
              onClick={() => handleStationClick('gallery')}
              className="h-9 px-2.5 sm:px-3 rounded-xl bg-gradient-to-b from-[#E8B858] to-[#C89132] border border-[#3E270B] text-[#14232B] font-pixel text-[9px] sm:text-[10px] font-bold flex items-center gap-1.5 shadow-lg hover:brightness-110 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Galeri 2.5D</span>
            </button>
          </div>

          {/* Side Walk Hold Arrows (strictly pinned inside stage!) */}
          <button
            type="button"
            aria-label="Jalan ke kiri"
            onPointerDown={() => (holdDirRef.current = -1)}
            onPointerUp={() => (holdDirRef.current = 0)}
            onPointerLeave={() => (holdDirRef.current = 0)}
            className="pointer-events-auto absolute left-2.5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#0D202A]/80 border border-[#E8B858]/60 text-[#FFE29A] flex items-center justify-center hover:bg-[#E8B858] hover:text-[#11222B] active:scale-95 transition-all cursor-pointer shadow-lg"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Jalan ke kanan"
            onPointerDown={() => (holdDirRef.current = 1)}
            onPointerUp={() => (holdDirRef.current = 0)}
            onPointerLeave={() => (holdDirRef.current = 0)}
            className="pointer-events-auto absolute right-2.5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-[#0D202A]/80 border border-[#E8B858]/60 text-[#FFE29A] flex items-center justify-center hover:bg-[#E8B858] hover:text-[#11222B] active:scale-95 transition-all cursor-pointer shadow-lg"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Bottom Interactive HUD: Quick-Jump Mini-Map + Active Action Button + Gender Switcher */}
          <div className="absolute bottom-2.5 inset-x-2.5 z-30 flex flex-col items-center gap-2 pointer-events-none">
            {/* Active Station Contextual Prompt Button */}
            {activeStation && activeStation.interactiveModal && (
              <button
                type="button"
                onClick={() => handleStationClick(activeStation.id)}
                className="pointer-events-auto pixel-btn px-4 py-1.5 rounded-full bg-gradient-to-b from-[#69A83B] to-[#4A7D27] text-white font-pixel text-[10px] flex items-center gap-1.5 animate-bounce cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" /> {activeStation.bubbleText}
              </button>
            )}

            {/* Mini-Map Navigation Pill + Gender Switcher */}
            <div className="pointer-events-auto w-full max-w-2xl flex items-center gap-1.5 px-2 py-1.5 rounded-2xl bg-[#0B1C25]/92 border border-[#E8B858]/45 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
              {/* Gender Switcher */}
              <button
                type="button"
                onClick={() => {
                  onToggleGender();
                  oasisAudio.playChime('open');
                }}
                title="Ganti Karakter Pria / Wanita"
                className={`shrink-0 rounded-full bg-gradient-to-tr from-[#2E758C] via-[#6D68A8] to-[#D46A84] border-2 border-[#FFE29A]/80 text-white text-xs font-bold flex items-center justify-center shadow-md hover:scale-105 transition-transform cursor-pointer ${
                  isPhoneFrame ? 'w-8 h-8' : 'w-9 h-9'
                }`}
              >
                {gender === 'male' ? '♂' : '♀'}
              </button>

              {/* Station Quick-Jump Buttons (all 6 fit cleanly inside Phone Frame!) */}
              <div
                className={`flex-1 flex items-center ${
                  isPhoneFrame ? 'justify-between gap-0.5' : 'gap-1 overflow-x-auto no-scrollbar'
                }`}
              >
                {WORLD_STATIONS.filter((s) => s.interactiveModal).map((st) => {
                  const isNear = activeStation?.id === st.id;
                  const compactLabelMap: Record<string, string> = {
                    mailbox: 'Surat',
                    gallery: 'Galeri',
                    event: 'Acara',
                    gift: 'Kado',
                    couple: 'Couple',
                    wishes: 'Doa',
                  };
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => {
                        scrollToWorldX(st.x);
                        oasisAudio.playChime('open');
                      }}
                      className={`shrink-0 rounded-lg font-pixel transition-all cursor-pointer ${
                        isPhoneFrame
                          ? 'px-1.5 py-1.5 text-[7.5px]'
                          : 'px-2.5 py-1.5 text-[8.5px] sm:text-[9px]'
                      } ${
                        isNear
                          ? 'bg-[#E8B858] text-[#11222B] font-bold shadow'
                          : 'bg-[#132C38] text-[#B7D3DA] hover:bg-[#1C3E4F] hover:text-white'
                      }`}
                    >
                      {isPhoneFrame ? compactLabelMap[st.id] ?? st.shortLabel : st.shortLabel}
                    </button>
                  );
                })}
              </div>

              {/* Compact World Progress Indicator */}
              {!isPhoneFrame && (
                <div className="hidden md:flex items-center gap-1.5 pl-1 shrink-0">
                  <div className="w-16 h-1.5 rounded-full bg-[#193542] overflow-hidden">
                    <div
                      className="h-full bg-[#E8B858] rounded-full transition-all duration-100"
                      style={{ width: `${Math.max(5, Math.round(progressRatio * 100))}%` }}
                    />
                  </div>
                  <span className="font-pixel text-[8.5px] text-[#9BC0CA] w-7 text-right">
                    {Math.round(progressRatio * 100)}%
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
