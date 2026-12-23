import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Layers, Grid, Maximize2, X, Sparkles } from 'lucide-react';
import { GalleryItem, WEDDING_DATA } from '../config/weddingData';
import { ArabianPavilionSprite, FanoosLanternSprite } from './sprites/PixelWorldArt';

/**
 * True 2.5D Multi-Layer Parallax Depth Card:
 * Layer 0 (Z=0):  Scenic pixel backdrop
 * Layer 1 (Z=18): Arabesque arched frame & glowing vignette
 * Layer 2 (Z=38): Floating 2.5D foreground subject (e.g., Bara & Setiani cutout / lanterns)
 * Layer 3 (Z=54): Title pill, date badge & dynamic specular light glint
 */
const DepthCard25D: React.FC<{
  item: GalleryItem;
  isActive?: boolean;
  onClick?: () => void;
  size?: 'stage' | 'grid' | 'lightbox';
}> = ({ item, isActive = true, onClick, size = 'stage' }) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (clientX: number, clientY: number) => {
    const el = cardRef.current;
    if (!el || !isActive) return;
    const rect = el.getBoundingClientRect();
    const px = (clientX - rect.left) / rect.width;
    const py = (clientY - rect.top) / rect.height;
    const maxAngle = size === 'lightbox' ? 11 : 15;
    setTilt({
      rx: (0.5 - py) * maxAngle * 2,
      ry: (px - 0.5) * maxAngle * 2,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const resetTilt = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const renderSceneLayers = () => {
    switch (item.sceneType) {
      case 'couple-portrait':
        return (
          <>
            {/* Layer 0: Deep oasis background */}
            <img
              src="./assets/images/world-bg-oasis.jpg"
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover pixelated brightness-75 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1E28] via-[#132B38]/35 to-transparent" />
            {/* Layer 2: Floating transparent Bara & Setiani chibi cutout in true Z-depth! */}
            <div
              className="absolute inset-0 flex items-center justify-center pb-8 pointer-events-none"
              style={{ transform: 'translateZ(42px)' }}
            >
              <img
                src="./assets/images/bara-setiani-cutout.png"
                alt="Bara & Setiani Arabesque Pixel Couple"
                className="w-[62%] max-w-[230px] object-contain pixelated drop-shadow-[0_14px_18px_rgba(0,0,0,0.75)]"
              />
            </div>
            {/* Hanging lanterns in front depth plane */}
            <div
              className="absolute top-2 left-4 pointer-events-none animate-lantern"
              style={{ transform: 'translateZ(52px)' }}
            >
              <FanoosLanternSprite className="w-6 h-10" />
            </div>
            <div
              className="absolute top-2 right-4 pointer-events-none animate-lantern"
              style={{ transform: 'translateZ(52px)' }}
            >
              <FanoosLanternSprite className="w-6 h-10" />
            </div>
          </>
        );

      case 'moonlit-arch':
        return (
          <>
            <img
              src="./assets/images/world-bg-oasis.jpg"
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover pixelated scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1E28] via-transparent to-[#0A1820]/40" />
            {/* Layer 1: Arabesque Arch silhouette */}
            <div
              className="absolute inset-4 rounded-t-full border-2 border-[#E8B858]/60 pointer-events-none"
              style={{
                transform: 'translateZ(20px)',
                boxShadow: 'inset 0 0 28px rgba(232,184,88,0.22)',
              }}
            />
            {/* Layer 2: Floating calligraphy crest + miniature couple */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center pb-10 pointer-events-none"
              style={{ transform: 'translateZ(44px)' }}
            >
              <p className="font-arabic text-2xl sm:text-3xl text-[#FFE29A] drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
                بَارَا &amp; سِتِيَانِي
              </p>
              <img
                src="./assets/images/bara-setiani-cutout.png"
                alt="Bara & Setiani"
                className="w-28 sm:w-32 mt-2 pixelated drop-shadow-[0_10px_14px_rgba(0,0,0,0.8)]"
              />
            </div>
          </>
        );

      case 'lantern-pavilion':
        return (
          <>
            <img
              src="./assets/images/world-bg-oasis.jpg"
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover pixelated brightness-60 scale-105"
            />
            <div
              className="absolute inset-x-0 bottom-8 flex justify-center pointer-events-none"
              style={{ transform: 'translateZ(22px)' }}
            >
              <ArabianPavilionSprite className="w-[82%] max-w-[260px] drop-shadow-[0_12px_20px_rgba(0,0,0,0.8)]" />
            </div>
            <div
              className="absolute inset-x-0 bottom-12 flex justify-center pointer-events-none"
              style={{ transform: 'translateZ(46px)' }}
            >
              <img
                src="./assets/images/bara-setiani-cutout.png"
                alt="Bara & Setiani at Pavilion"
                className="w-24 sm:w-28 pixelated drop-shadow-[0_10px_12px_rgba(0,0,0,0.85)]"
              />
            </div>
          </>
        );

      default:
        return (
          <>
            <img
              src={item.image}
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover pixelated scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D1E28]/90 via-transparent to-[#0D1E28]/25" />
            {/* Floating 2.5D glowing sparkles */}
            <div
              className="absolute top-11 right-3 pointer-events-none"
              style={{ transform: 'translateZ(36px)' }}
            >
              <FanoosLanternSprite className="w-5 h-8 animate-lantern" />
            </div>
          </>
        );
    }
  };

  const heightCls =
    size === 'lightbox'
      ? 'h-[340px] sm:h-[420px] w-full'
      : size === 'grid'
        ? 'h-[210px] sm:h-[235px] w-full'
        : 'h-[275px] sm:h-[315px] w-[235px] sm:w-[275px]';

  return (
    <div
      ref={cardRef}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={(e) => handleMove(e.clientX, e.clientY)}
      onMouseLeave={resetTilt}
      onTouchMove={(e) => {
        if (e.touches[0]) handleMove(e.touches[0].clientX, e.touches[0].clientY);
      }}
      onTouchEnd={resetTilt}
      onClick={onClick}
      className={`relative select-none ${heightCls} ${isActive ? 'cursor-pointer' : 'cursor-pointer opacity-75'}`}
      style={{ perspective: 950 }}
    >
      <div
        className="relative w-full h-full rounded-2xl border-2 border-[#E8B858]/70 bg-[#10232E] shadow-[0_20px_40px_rgba(0,0,0,0.55)] transition-transform duration-150 ease-out preserve-3d"
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) ${hovered && isActive ? 'scale3d(1.03,1.03,1.03)' : ''}`,
        }}
      >
        {/* Clipped scenic interior */}
        <div className="absolute inset-0 rounded-[14px] overflow-hidden preserve-3d">
          {renderSceneLayers()}

          {/* Dynamic holographic warm specular glare following pointer */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-200"
            style={{
              opacity: hovered ? 0.32 : 0.08,
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,232,163,0.85) 0%, rgba(232,184,88,0.18) 38%, transparent 70%)`,
            }}
          />
        </div>

        {/* Layer 1: Inner gold Arabesque border floating in Z */}
        <div
          className="absolute inset-2 rounded-xl border border-[#FFD166]/45 pointer-events-none"
          style={{ transform: 'translateZ(18px)' }}
        />

        {/* Layer 3: Floating date badge */}
        <div
          className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0E202A]/85 border border-[#E8B858]/60 text-[10px] font-pixel text-[#FFE39A] shadow-lg pointer-events-none"
          style={{ transform: 'translateZ(50px)' }}
        >
          {item.dateLabel}
        </div>

        {/* Floating 2.5D depth tag (top-right, completely clear of bottom caption bar) */}
        <div
          className="absolute top-3 right-3 px-2 py-1 rounded-md bg-[#0E202A]/85 border border-[#E8B858]/60 text-[9px] font-pixel text-[#FFD166] shadow-lg pointer-events-none flex items-center gap-1"
          style={{ transform: 'translateZ(52px)' }}
        >
          <Sparkles className="w-2.5 h-2.5" /> 2.5D
        </div>

        {/* Layer 3: Floating bottom caption bar */}
        <div
          className="absolute inset-x-3 bottom-3 rounded-xl bg-[#0D1F29]/90 border border-[#E8B858]/45 px-3 py-2 backdrop-blur-md shadow-xl pointer-events-none"
          style={{ transform: 'translateZ(56px)' }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="font-display text-[11px] sm:text-xs font-bold text-[#FFE8A3] leading-snug line-clamp-2">
                {item.title}
              </p>
              <p className="text-[10px] text-[#9BC4CD] truncate mt-0.5">{item.subtitle}</p>
            </div>
            {size !== 'lightbox' && (
              <Maximize2 className="w-3.5 h-3.5 text-[#E8B858] shrink-0" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Gallery25D: React.FC = () => {
  const items = WEDDING_DATA.gallery;
  const [viewMode, setViewMode] = useState<'coverflow' | 'grid'>('coverflow');
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const prev = () => setActiveIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIndex((i) => (i + 1) % items.length);

  const activeItem = items[activeIndex];

  return (
    <div className="flex flex-col gap-4">
      {/* Header + 2.5D View Mode Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-pixel text-[10px] tracking-widest uppercase text-[#E8B858]">
            ★ Interactive Spatial Album
          </p>
          <p className="text-xs text-[#B5D2D9] mt-0.5">
            Geser kursor atau sentuh kartu untuk merasakan efek kedalaman 2.5D
          </p>
        </div>
        <div className="inline-flex rounded-lg bg-[#0B1922] border border-[#E8B858]/40 p-1">
          <button
            type="button"
            onClick={() => setViewMode('coverflow')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
              viewMode === 'coverflow'
                ? 'bg-[#E8B858] text-[#14232B]'
                : 'text-[#C6DCE1] hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> 2.5D Stage
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-[#E8B858] text-[#14232B]'
                : 'text-[#C6DCE1] hover:text-white'
            }`}
          >
            <Grid className="w-3.5 h-3.5" /> Depth Grid
          </button>
        </div>
      </div>

      {viewMode === 'coverflow' ? (
        <div className="flex flex-col items-center">
          {/* 3D Perspective Coverflow Stage */}
          <div
            className="relative w-full h-[310px] sm:h-[345px] flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#0A1922] via-[#122B37] to-[#0B1C25] border border-[#E8B858]/30"
            style={{ perspective: 1200 }}
          >
            {/* Subtle ambient spotlight */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(232,184,88,0.16) 0%, transparent 62%)',
              }}
            />

            {items.map((item, idx) => {
              let offset = idx - activeIndex;
              if (offset > items.length / 2) offset -= items.length;
              if (offset < -items.length / 2) offset += items.length;

              const abs = Math.abs(offset);
              const isVisible = abs <= 2;
              if (!isVisible) return null;

              const translateX = offset * 150;
              const translateZ = -abs * 125;
              const rotateY = offset * -34;
              const scale = abs === 0 ? 1 : abs === 1 ? 0.84 : 0.68;

              return (
                <motion.div
                  key={item.id}
                  animate={{
                    x: translateX,
                    z: translateZ,
                    rotateY,
                    scale,
                    opacity: abs === 0 ? 1 : abs === 1 ? 0.68 : 0.32,
                  }}
                  transition={{ type: 'spring', stiffness: 230, damping: 24 }}
                  style={{
                    position: 'absolute',
                    zIndex: 20 - abs * 5,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <DepthCard25D
                    item={item}
                    isActive={abs === 0}
                    size="stage"
                    onClick={() => {
                      if (abs === 0) setLightboxItem(item);
                      else setActiveIndex(idx);
                    }}
                  />
                </motion.div>
              );
            })}

            {/* Prev / Next Navigation Buttons */}
            <button
              type="button"
              onClick={prev}
              aria-label="Sebelumnya"
              className="absolute left-2.5 z-30 w-9 h-9 rounded-full bg-[#0D1E28]/85 border border-[#E8B858]/60 text-[#FFE29A] flex items-center justify-center hover:bg-[#E8B858] hover:text-[#12232B] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Berikutnya"
              className="absolute right-2.5 z-30 w-9 h-9 rounded-full bg-[#0D1E28]/85 border border-[#E8B858]/60 text-[#FFE29A] flex items-center justify-center hover:bg-[#E8B858] hover:text-[#12232B] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Active Caption + Dots */}
          <div className="mt-3 text-center max-w-md px-2">
            <p className="text-xs text-[#D6E8EC] leading-relaxed">{activeItem.caption}</p>
            <div className="flex items-center justify-center gap-1.5 mt-3">
              {items.map((it, idx) => (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex ? 'w-6 bg-[#E8B858]' : 'w-2 bg-[#4A6B78] hover:bg-[#82A8B5]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((item) => (
            <DepthCard25D
              key={item.id}
              item={item}
              size="grid"
              onClick={() => setLightboxItem(item)}
            />
          ))}
        </div>
      )}

      {/* 2.5D Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 18 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg flex flex-col gap-3"
            >
              <div className="flex items-center justify-between text-[#FFE8A3]">
                <span className="font-pixel text-[11px] uppercase tracking-wider">
                  2.5D Lightbox · {lightboxItem.title}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  className="w-8 h-8 rounded-full bg-[#152D38] border border-[#E8B858]/50 flex items-center justify-center hover:bg-[#E8B858] hover:text-[#12232B] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <DepthCard25D item={lightboxItem} size="lightbox" />
              <div className="rounded-xl bg-[#112631] border border-[#E8B858]/35 p-3.5 text-center">
                <p className="text-xs sm:text-sm text-[#E4F0F2] leading-relaxed">
                  {lightboxItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
