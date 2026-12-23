import React from 'react';
import { PixelGamerText } from '../PixelGamerText';

/**
 * Custom crisp Pixel-Art SVG Sprites inspired directly by:
 * 1) User's uploaded multi-layered mossy earth / birch tree / spotted mushroom / warm amber hearth diorama
 * 2) User's uploaded chibi pixel couple aesthetic (with Arabic accents)
 * 3) Classic Harvest Moon interactive props (mailbox, chicken, cat, notice board, NPC, treasure chest)
 */

export const BirchTreeSprite: React.FC<{ className?: string; variant?: 'tall' | 'medium' }> = ({
  className = '',
  variant = 'tall',
}) => (
  <svg
    viewBox={variant === 'tall' ? '0 0 64 110' : '0 0 56 88'}
    className={`pixelated select-none ${className}`}
    shapeRendering="crispEdges"
  >
    {variant === 'tall' ? (
      <>
        {/* Canopy shadow & lush olive clusters (Image 1 palette) */}
        <rect x="18" y="4" width="24" height="8" fill="#466828" />
        <rect x="10" y="10" width="44" height="14" fill="#638A33" />
        <rect x="4" y="18" width="56" height="18" fill="#52782C" />
        <rect x="12" y="14" width="16" height="10" fill="#89AF42" />
        <rect x="30" y="8" width="16" height="12" fill="#9EC14D" />
        <rect x="18" y="22" width="18" height="12" fill="#89AF42" />
        <rect x="38" y="20" width="16" height="12" fill="#7CA13B" />
        <rect x="8" y="24" width="12" height="10" fill="#729636" />
        <rect x="12" y="34" width="40" height="8" fill="#355220" />
        {/* Birch trunk with dark bark markings */}
        <rect x="26" y="40" width="12" height="70" fill="#D9D6CA" />
        <rect x="26" y="40" width="3" height="70" fill="#9CA39E" />
        <rect x="35" y="40" width="3" height="70" fill="#EDEBE3" />
        {/* Branches */}
        <rect x="18" y="46" width="10" height="5" fill="#C9C5B8" />
        <rect x="36" y="54" width="10" height="5" fill="#D9D6CA" />
        {/* Birch bark horizontal dashes */}
        <rect x="28" y="48" width="5" height="2" fill="#495354" />
        <rect x="31" y="58" width="6" height="2" fill="#495354" />
        <rect x="27" y="69" width="6" height="2" fill="#495354" />
        <rect x="32" y="80" width="5" height="2" fill="#495354" />
        <rect x="28" y="92" width="6" height="2" fill="#495354" />
        {/* Hanging vine */}
        <rect x="10" y="36" width="3" height="16" fill="#4E782B" />
        <rect x="10" y="52" width="3" height="6" fill="#7EA63D" />
        <rect x="50" y="34" width="3" height="12" fill="#4E782B" />
      </>
    ) : (
      <>
        <rect x="14" y="4" width="28" height="10" fill="#52782C" />
        <rect x="6" y="12" width="44" height="18" fill="#638A33" />
        <rect x="12" y="8" width="18" height="12" fill="#9EC14D" />
        <rect x="30" y="14" width="14" height="12" fill="#89AF42" />
        <rect x="10" y="28" width="36" height="6" fill="#355220" />
        <rect x="22" y="32" width="12" height="56" fill="#D9D6CA" />
        <rect x="22" y="32" width="3" height="56" fill="#9CA39E" />
        <rect x="24" y="42" width="5" height="2" fill="#495354" />
        <rect x="27" y="56" width="5" height="2" fill="#495354" />
        <rect x="23" y="70" width="6" height="2" fill="#495354" />
      </>
    )}
  </svg>
);

export const OasisPalmSprite: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 72 104" className={`pixelated select-none ${className}`} shapeRendering="crispEdges">
    {/* Fronds */}
    <rect x="6" y="16" width="24" height="6" fill="#4B7B34" />
    <rect x="2" y="22" width="14" height="5" fill="#365D26" />
    <rect x="16" y="10" width="22" height="6" fill="#6CA044" />
    <rect x="34" y="8" width="24" height="6" fill="#7EB44C" />
    <rect x="44" y="14" width="24" height="6" fill="#548939" />
    <rect x="56" y="20" width="12" height="6" fill="#365D26" />
    <rect x="24" y="16" width="24" height="8" fill="#5D923F" />
    {/* Golden dates cluster */}
    <rect x="30" y="24" width="5" height="6" fill="#E8B858" />
    <rect x="37" y="24" width="5" height="6" fill="#D99432" />
    {/* Curved segmented trunk */}
    <rect x="32" y="28" width="8" height="12" fill="#8B5E3C" />
    <rect x="30" y="40" width="8" height="14" fill="#7A5033" />
    <rect x="28" y="54" width="9" height="16" fill="#8B5E3C" />
    <rect x="26" y="70" width="10" height="16" fill="#6F462C" />
    <rect x="25" y="86" width="12" height="18" fill="#5D3A24" />
    {/* Trunk highlights */}
    <rect x="33" y="32" width="6" height="2" fill="#A6744E" />
    <rect x="31" y="46" width="6" height="2" fill="#A6744E" />
    <rect x="29" y="60" width="6" height="2" fill="#A6744E" />
    <rect x="27" y="76" width="7" height="2" fill="#8F6140" />
  </svg>
);

export const RedMushroomSprite: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 26" className={`pixelated select-none ${className}`} shapeRendering="crispEdges">
    <rect x="8" y="14" width="8" height="12" fill="#E6DFD0" />
    <rect x="8" y="14" width="2" height="12" fill="#B8B0A0" />
    <rect x="4" y="6" width="16" height="9" fill="#C9382B" />
    <rect x="2" y="9" width="20" height="5" fill="#B52B20" />
    <rect x="6" y="4" width="12" height="4" fill="#DE4B3D" />
    {/* White spots */}
    <rect x="6" y="7" width="3" height="3" fill="#FFF7EB" />
    <rect x="13" y="6" width="3" height="3" fill="#FFF7EB" />
    <rect x="15" y="10" width="2" height="2" fill="#FFF7EB" />
    <rect x="9" y="11" width="2" height="2" fill="#FFF7EB" />
  </svg>
);

export const FanoosLanternSprite: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 24 38" className={`pixelated select-none ${className}`} shapeRendering="crispEdges">
    {/* Hanging chain */}
    <rect x="11" y="0" width="2" height="8" fill="#3A2B1D" />
    {/* Lantern dome top */}
    <rect x="8" y="8" width="8" height="3" fill="#D49B38" />
    <rect x="6" y="11" width="12" height="3" fill="#A97420" />
    {/* Glowing amber glass body */}
    <rect x="6" y="14" width="12" height="14" fill="#3A2B1D" />
    <rect x="8" y="15" width="8" height="12" fill="#FFCB57" />
    <rect x="10" y="17" width="4" height="8" fill="#FFF4C4" />
    {/* Arabesque center bar */}
    <rect x="11" y="15" width="2" height="12" fill="#B87A1E" opacity="0.6" />
    {/* Bottom finial */}
    <rect x="6" y="28" width="12" height="3" fill="#A97420" />
    <rect x="9" y="31" width="6" height="3" fill="#D49B38" />
    <rect x="11" y="34" width="2" height="3" fill="#E8B858" />
  </svg>
);

export const ArabianCottageSprite: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 132 116" className={`pixelated select-none ${className}`} shapeRendering="crispEdges">
    {/* Chimney + smoke puff */}
    <rect x="94" y="10" width="14" height="28" fill="#525C68" />
    <rect x="92" y="8" width="18" height="5" fill="#6E7B89" />
    {/* Sloped cozy mossy roof */}
    <rect x="16" y="30" width="100" height="10" fill="#8E4E2E" />
    <rect x="8" y="38" width="116" height="12" fill="#A95F38" />
    <rect x="4" y="48" width="124" height="8" fill="#6F391F" />
    {/* Roof moss tufts (Image 1 vibe) */}
    <rect x="20" y="28" width="22" height="6" fill="#6C9436" />
    <rect x="26" y="34" width="12" height="6" fill="#89AF42" />
    <rect x="74" y="32" width="18" height="6" fill="#6C9436" />
    <rect x="10" y="46" width="16" height="6" fill="#7EA63D" />
    {/* Stone & plaster cottage walls */}
    <rect x="14" y="56" width="104" height="58" fill="#3B4954" />
    <rect x="18" y="58" width="96" height="54" fill="#4E5F6D" />
    {/* Stone block accents */}
    <rect x="20" y="64" width="16" height="8" fill="#42515E" />
    <rect x="92" y="68" width="18" height="8" fill="#42515E" />
    <rect x="22" y="96" width="14" height="10" fill="#3A4752" />
    {/* Timber framing */}
    <rect x="14" y="56" width="6" height="58" fill="#5D3A24" />
    <rect x="112" y="56" width="6" height="58" fill="#5D3A24" />
    <rect x="14" y="56" width="104" height="4" fill="#492B19" />
    {/* Arabic horseshoe arch doorway with warm interior glow */}
    <rect x="48" y="70" width="28" height="44" fill="#C79A5B" />
    <rect x="52" y="74" width="20" height="40" fill="#5D3A24" />
    <rect x="56" y="78" width="12" height="36" fill="#7D4F31" />
    <rect x="66" y="94" width="3" height="3" fill="#FFD166" />
    {/* Glowing golden arched window */}
    <rect x="84" y="72" width="20" height="22" fill="#2A343D" />
    <rect x="86" y="74" width="16" height="18" fill="#FFBE4D" />
    <rect x="89" y="77" width="10" height="12" fill="#FFF0B8" />
    <rect x="93" y="74" width="2" height="18" fill="#492B19" />
    <rect x="86" y="82" width="16" height="2" fill="#492B19" />
    {/* Small side wooden crate */}
    <rect x="24" y="96" width="16" height="18" fill="#7C5032" />
    <rect x="26" y="98" width="12" height="14" fill="#9A6640" />
    <rect x="26" y="104" width="12" height="2" fill="#5E3A22" />
    {/* Hanging vines on eaves */}
    <rect x="110" y="54" width="4" height="18" fill="#5F8A32" />
    <rect x="106" y="56" width="4" height="10" fill="#89AF42" />
  </svg>
);

export const MailboxSprite: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 40 54" className={`pixelated select-none ${className}`} shapeRendering="crispEdges">
    {/* Wooden post */}
    <rect x="16" y="24" width="8" height="30" fill="#6E4427" />
    <rect x="18" y="24" width="3" height="30" fill="#8C5935" />
    {/* Red mailbox body */}
    <rect x="6" y="8" width="28" height="18" fill="#B83227" />
    <rect x="8" y="6" width="24" height="4" fill="#D94538" />
    <rect x="6" y="22" width="28" height="4" fill="#8A2018" />
    {/* Golden Arabesque mail slot & crescent emblem */}
    <rect x="10" y="12" width="14" height="4" fill="#2A1715" />
    <rect x="12" y="13" width="10" height="2" fill="#FFF2D6" />
    <rect x="26" y="11" width="5" height="9" fill="#E8B858" />
    <rect x="28" y="13" width="3" height="5" fill="#B83227" />
    {/* Raised red flag */}
    <rect x="33" y="4" width="3" height="14" fill="#FFD166" />
    <rect x="36" y="4" width="4" height="5" fill="#F25444" />
  </svg>
);

export const ChickenSprite: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 28 28" className={`pixelated select-none ${className}`} shapeRendering="crispEdges">
    {/* Legs */}
    <rect x="10" y="22" width="2" height="5" fill="#E89E31" />
    <rect x="16" y="22" width="2" height="5" fill="#E89E31" />
    {/* Plump white body */}
    <rect x="6" y="11" width="16" height="11" fill="#FFF9EE" />
    <rect x="4" y="13" width="4" height="7" fill="#EAE2D2" />
    <rect x="8" y="15" width="8" height="5" fill="#E8DFCE" />
    {/* Head */}
    <rect x="16" y="6" width="8" height="8" fill="#FFF9EE" />
    {/* Red comb */}
    <rect x="18" y="3" width="5" height="3" fill="#E53935" />
    {/* Eye & beak */}
    <rect x="21" y="8" width="2" height="2" fill="#1D1D1D" />
    <rect x="24" y="9" width="3" height="3" fill="#F5A623" />
    <rect x="22" y="12" width="2" height="2" fill="#E53935" />
  </svg>
);

export const CatSprite: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 34 26" className={`pixelated select-none ${className}`} shapeRendering="crispEdges">
    {/* Tail */}
    <rect x="2" y="6" width="4" height="10" fill="#E88B38" />
    <rect x="4" y="4" width="4" height="4" fill="#F4A856" />
    {/* Body */}
    <rect x="6" y="12" width="16" height="9" fill="#E88B38" />
    <rect x="9" y="12" width="3" height="5" fill="#B8621E" />
    <rect x="15" y="12" width="3" height="5" fill="#B8621E" />
    {/* Legs */}
    <rect x="7" y="21" width="3" height="5" fill="#FFF4E0" />
    <rect x="18" y="21" width="3" height="5" fill="#FFF4E0" />
    {/* Head & ears */}
    <rect x="20" y="7" width="10" height="9" fill="#F4A856" />
    <rect x="20" y="4" width="3" height="3" fill="#D47428" />
    <rect x="27" y="4" width="3" height="3" fill="#D47428" />
    {/* Cute eyes & nose */}
    <rect x="22" y="10" width="2" height="2" fill="#1A1A1A" />
    <rect x="27" y="10" width="2" height="2" fill="#1A1A1A" />
    <rect x="25" y="12" width="2" height="2" fill="#FF9AA2" />
  </svg>
);

export const NoticeBoardSprite: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 76 76" className={`pixelated select-none ${className}`} shapeRendering="crispEdges">
    {/* Legs */}
    <rect x="14" y="48" width="8" height="28" fill="#5D3A24" />
    <rect x="54" y="48" width="8" height="28" fill="#5D3A24" />
    {/* Roof overhang + moss */}
    <rect x="4" y="10" width="68" height="8" fill="#7D4829" />
    <rect x="8" y="8" width="20" height="4" fill="#6F9835" />
    <rect x="48" y="8" width="16" height="4" fill="#89AF42" />
    {/* Cork / wooden board frame */}
    <rect x="8" y="18" width="60" height="34" fill="#5D3A24" />
    <rect x="12" y="22" width="52" height="26" fill="#A67449" />
    {/* Pinned pixel photos / parchment notes */}
    <rect x="16" y="25" width="16" height="18" fill="#FFF5DF" />
    <rect x="18" y="28" width="12" height="9" fill="#3B6E80" />
    <rect x="22" y="30" width="4" height="4" fill="#E8B858" />
    <rect x="23" y="24" width="2" height="2" fill="#E53935" />

    <rect x="36" y="26" width="24" height="10" fill="#FDEBC8" />
    <rect x="39" y="29" width="18" height="2" fill="#6E4B2F" />
    <rect x="39" y="33" width="12" height="2" fill="#6E4B2F" />
    <rect x="47" y="25" width="2" height="2" fill="#E53935" />

    <rect x="38" y="38" width="20" height="8" fill="#FFE0A3" />
    <rect x="41" y="41" width="14" height="2" fill="#8C5935" />

    {/* Little white dove perched on roof */}
    <rect x="54" y="2" width="10" height="6" fill="#FFFFFF" />
    <rect x="62" y="4" width="3" height="2" fill="#F5A623" />
    <rect x="60" y="3" width="2" height="2" fill="#1D1D1D" />
  </svg>
);

export const CrewNpcSprite: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 42 58" className={`pixelated select-none ${className}`} shapeRendering="crispEdges">
    {/* Outline shadow */}
    <rect x="10" y="54" width="22" height="3" fill="rgba(0,0,0,0.35)" />
    {/* Feet */}
    <rect x="12" y="48" width="7" height="6" fill="#3A2518" />
    <rect x="23" y="48" width="7" height="6" fill="#3A2518" />
    {/* Traditional neat dark-emerald & gold tunic */}
    <rect x="11" y="29" width="20" height="20" fill="#1F5F5B" />
    <rect x="18" y="29" width="6" height="20" fill="#E8B858" />
    <rect x="19" y="31" width="4" height="16" fill="#F9E5B4" />
    {/* Arms + scroll */}
    <rect x="7" y="31" width="4" height="12" fill="#184C49" />
    <rect x="31" y="31" width="4" height="12" fill="#184C49" />
    <rect x="31" y="36" width="8" height="6" fill="#FFF3D1" />
    <rect x="33" y="38" width="4" height="2" fill="#B87A1E" />
    {/* Chibi head */}
    <rect x="10" y="10" width="22" height="19" fill="#1A1614" />
    <rect x="12" y="12" width="18" height="15" fill="#FDE0C6" />
    {/* Kopiah / Peci cap with gold trim */}
    <rect x="11" y="5" width="20" height="8" fill="#1E2832" />
    <rect x="11" y="11" width="20" height="2" fill="#E8B858" />
    {/* Eyes & smile */}
    <rect x="15" y="17" width="3" height="4" fill="#1A1614" />
    <rect x="24" y="17" width="3" height="4" fill="#1A1614" />
    <rect x="13" y="21" width="3" height="2" fill="#F5A69E" />
    <rect x="26" y="21" width="3" height="2" fill="#F5A69E" />
    <rect x="19" y="22" width="4" height="2" fill="#D46A5E" />
  </svg>
);

export const GiftChestSprite: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 54 46" className={`pixelated select-none ${className}`} shapeRendering="crispEdges">
    {/* Ornate Arabian gift chest */}
    <rect x="4" y="14" width="46" height="28" fill="#4A2512" />
    <rect x="6" y="16" width="42" height="24" fill="#9E2A2B" />
    {/* Gold bands */}
    <rect x="6" y="16" width="42" height="4" fill="#E8B858" />
    <rect x="6" y="26" width="42" height="4" fill="#E8B858" />
    <rect x="23" y="14" width="8" height="28" fill="#F4C96B" />
    {/* Center clasp gem */}
    <rect x="24" y="23" width="6" height="8" fill="#FFF3B0" />
    <rect x="25" y="25" width="4" height="4" fill="#2EC4B6" />
    {/* Ribbon bow on top */}
    <rect x="15" y="6" width="10" height="8" fill="#FFD166" />
    <rect x="29" y="6" width="10" height="8" fill="#FFD166" />
    <rect x="23" y="8" width="8" height="6" fill="#E8B858" />
    {/* Pixel sparkles */}
    <rect x="2" y="4" width="3" height="3" fill="#FFF3B0" />
    <rect x="48" y="2" width="3" height="3" fill="#FFF3B0" />
    <rect x="44" y="8" width="2" height="2" fill="#FFD166" />
  </svg>
);

export const WeddingEaselSprite: React.FC<{ className?: string; dateShort?: string }> = ({
  className = '',
  dateShort = '22.05.27',
}) => (
  <div className={`relative select-none ${className}`} style={{ width: 92, height: 108 }}>
    <svg viewBox="0 0 92 108" className="w-full h-full pixelated" shapeRendering="crispEdges">
      {/* Easel legs */}
      <rect x="20" y="72" width="6" height="34" fill="#5D3A24" />
      <rect x="66" y="72" width="6" height="34" fill="#5D3A24" />
      <rect x="43" y="6" width="6" height="10" fill="#5D3A24" />
      {/* Gold bordered frame */}
      <rect x="8" y="14" width="76" height="62" fill="#4A2E1A" />
      <rect x="12" y="18" width="68" height="54" fill="#E8B858" />
      <rect x="15" y="21" width="62" height="48" fill="#18323F" />
      {/* Tiny crescent accent */}
      <rect x="44" y="25" width="4" height="4" fill="#FFD166" />
      {/* Floral corner dots */}
      <rect x="17" y="23" width="3" height="3" fill="#E53935" />
      <rect x="72" y="23" width="3" height="3" fill="#E53935" />
    </svg>
    <div className="absolute inset-x-3 top-[26px] flex flex-col items-center text-center pointer-events-none">
      <PixelGamerText
        lines={['BARA ♥', 'SETIANI']}
        palette="cream-gold"
        className="w-[54px] h-auto"
      />
      <span className="font-pixel text-[6px] text-[#9ED8DF] mt-0.5">{dateShort}</span>
    </div>
  </div>
);

export const ArabianPavilionSprite: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 280 230" className={`pixelated select-none ${className}`} shapeRendering="crispEdges">
    {/* Finial & Golden Crescent Spire */}
    <rect x="138" y="4" width="4" height="14" fill="#FFD166" />
    <rect x="134" y="2" width="8" height="6" fill="#FFE8A3" />
    <rect x="136" y="3" width="5" height="4" fill="#18323F" />

    {/* Main Arabian Onion Dome */}
    <rect x="122" y="18" width="36" height="8" fill="#2A6F7B" />
    <rect x="108" y="26" width="64" height="12" fill="#245E69" />
    <rect x="100" y="38" width="80" height="14" fill="#1E4E58" />
    <rect x="116" y="22" width="14" height="24" fill="#3B8C99" opacity="0.55" />
    {/* Gold dome trim */}
    <rect x="96" y="52" width="88" height="5" fill="#E8B858" />

    {/* Side Mini Domes / Minarets */}
    <rect x="44" y="40" width="24" height="14" fill="#245E69" />
    <rect x="40" y="54" width="32" height="4" fill="#E8B858" />
    <rect x="54" y="30" width="4" height="10" fill="#FFD166" />

    <rect x="212" y="40" width="24" height="14" fill="#245E69" />
    <rect x="208" y="54" width="32" height="4" fill="#E8B858" />
    <rect x="222" y="30" width="4" height="10" fill="#FFD166" />

    {/* Sandstone Entablature + Battlements */}
    <rect x="24" y="58" width="232" height="18" fill="#D5B58A" />
    <rect x="24" y="58" width="232" height="4" fill="#E8CBA0" />
    <rect x="24" y="72" width="232" height="4" fill="#B58E5C" />
    {/* Geometric Gold Inlay frieze */}
    {Array.from({ length: 14 }).map((_, i) => (
      <rect key={i} x={34 + i * 16} y="63" width="8" height="6" fill="#9E6F36" />
    ))}

    {/* Outer Stone Pillars */}
    <rect x="28" y="76" width="22" height="146" fill="#C7A477" />
    <rect x="32" y="76" width="6" height="146" fill="#DFC096" />
    <rect x="230" y="76" width="22" height="146" fill="#C7A477" />
    <rect x="234" y="76" width="6" height="146" fill="#DFC096" />

    {/* Inner Pillars */}
    <rect x="74" y="76" width="16" height="146" fill="#B89364" />
    <rect x="190" y="76" width="16" height="146" fill="#B89364" />

    {/* Warm Glowing Interior Backdrop under Grand Horseshoe Arch */}
    <rect x="90" y="84" width="100" height="138" fill="#1C3642" />
    <rect x="96" y="96" width="88" height="126" fill="#294854" />
    {/* Warm amber glow radiance inside pavilion */}
    <rect x="106" y="114" width="68" height="108" fill="#594635" opacity="0.55" />
    <rect x="118" y="132" width="44" height="90" fill="#8C6239" opacity="0.45" />

    {/* Grand Horseshoe Arch Spandrels */}
    <rect x="90" y="76" width="100" height="18" fill="#C7A477" />
    <rect x="90" y="94" width="18" height="18" fill="#C7A477" />
    <rect x="172" y="94" width="18" height="18" fill="#C7A477" />
    <rect x="90" y="112" width="10" height="14" fill="#C7A477" />
    <rect x="180" y="112" width="10" height="14" fill="#C7A477" />
    {/* Gold Arch Trim */}
    <rect x="108" y="90" width="64" height="4" fill="#E8B858" />
    <rect x="100" y="94" width="10" height="14" fill="#E8B858" />
    <rect x="170" y="94" width="10" height="14" fill="#E8B858" />

    {/* Side Arches (warm lantern niches) */}
    <rect x="52" y="94" width="20" height="128" fill="#18303B" />
    <rect x="56" y="116" width="12" height="18" fill="#FFCB57" />
    <rect x="208" y="94" width="20" height="128" fill="#18303B" />
    <rect x="212" y="116" width="12" height="18" fill="#FFCB57" />

    {/* Lush Hanging Moss Vines (connecting Image 1 aesthetic!) */}
    <rect x="26" y="74" width="14" height="10" fill="#638A33" />
    <rect x="30" y="84" width="6" height="18" fill="#7EA63D" />
    <rect x="240" y="74" width="14" height="10" fill="#638A33" />
    <rect x="242" y="84" width="6" height="22" fill="#7EA63D" />
    <rect x="82" y="76" width="12" height="8" fill="#52782C" />
    <rect x="184" y="76" width="12" height="8" fill="#52782C" />

    {/* Royal Crimson & Gold Wedding Carpet Steps */}
    <rect x="16" y="218" width="248" height="12" fill="#B58E5C" />
    <rect x="86" y="218" width="108" height="12" fill="#9E2A2B" />
    <rect x="86" y="218" width="108" height="3" fill="#E8B858" />
  </svg>
);

export const GuestAvatarSprite: React.FC<{
  gender: 'male' | 'female';
  facing: 'right' | 'left';
  isMoving: boolean;
  className?: string;
}> = ({ gender, facing, isMoving, className = '' }) => (
  <div
    className={`relative select-none transition-transform duration-150 ${className}`}
    style={{
      transform: `scaleX(${facing === 'left' ? -1 : 1})`,
    }}
  >
    <div className={isMoving ? 'animate-walk-bob' : ''}>
      <svg viewBox="0 0 44 58" className="w-full h-full pixelated" shapeRendering="crispEdges">
        {/* Ground shadow */}
        <rect x="10" y="54" width="24" height="3" fill="rgba(0,0,0,0.4)" />
        {/* Boots */}
        <rect x="12" y="48" width="7" height="6" fill="#3B2416" />
        <rect x="25" y="48" width="7" height="6" fill="#3B2416" />

        {gender === 'male' ? (
          <>
            {/* Pants */}
            <rect x="13" y="41" width="18" height="8" fill="#2A4054" />
            {/* Cozy Harvest Moon adventurer tunic + golden Arabesque scarf */}
            <rect x="11" y="29" width="22" height="14" fill="#3D7080" />
            <rect x="17" y="29" width="10" height="14" fill="#F5EFE2" />
            <rect x="12" y="28" width="20" height="4" fill="#C94A38" />
            {/* Arms */}
            <rect x="7" y="31" width="4" height="10" fill="#2F5966" />
            <rect x="33" y="31" width="4" height="10" fill="#2F5966" />
            {/* Chibi Head (Image 2 thick black pixel outline style!) */}
            <rect x="9" y="8" width="26" height="21" fill="#1A1512" />
            <rect x="11" y="13" width="22" height="14" fill="#FDE0C8" />
            {/* Cute brown hair + explorer bandana */}
            <rect x="10" y="6" width="24" height="8" fill="#5D3723" />
            <rect x="10" y="11" width="24" height="3" fill="#C94A38" />
            <rect x="13" y="8" width="6" height="2" fill="#7D4E34" />
            {/* Big chibi eyes & blush */}
            <rect x="14" y="17" width="4" height="4" fill="#1A1512" />
            <rect x="26" y="17" width="4" height="4" fill="#1A1512" />
            <rect x="15" y="17" width="1" height="1" fill="#FFFFFF" />
            <rect x="27" y="17" width="1" height="1" fill="#FFFFFF" />
            <rect x="12" y="21" width="3" height="2" fill="#F7A8A0" />
            <rect x="29" y="21" width="3" height="2" fill="#F7A8A0" />
            <rect x="20" y="22" width="4" height="2" fill="#D96B5E" />
          </>
        ) : (
          <>
            {/* Modest flowing emerald/ivory skirt */}
            <rect x="10" y="36" width="24" height="13" fill="#2E6F68" />
            <rect x="12" y="46" width="20" height="2" fill="#E8B858" />
            {/* Tunic top */}
            <rect x="12" y="28" width="20" height="10" fill="#FBF5E6" />
            <rect x="8" y="30" width="4" height="10" fill="#F2E7CF" />
            <rect x="32" y="30" width="4" height="10" fill="#F2E7CF" />
            {/* Chibi Head with graceful pastel Arabic Hijab (matching Setiani aesthetic!) */}
            <rect x="8" y="6" width="28" height="24" fill="#1A1512" />
            <rect x="10" y="8" width="24" height="21" fill="#FBF2DE" />
            {/* Gold trim on hijab */}
            <rect x="12" y="9" width="20" height="2" fill="#E8B858" />
            {/* Cute side rose pin */}
            <rect x="29" y="11" width="4" height="4" fill="#E24E42" />
            <rect x="30" y="12" width="2" height="2" fill="#FFD166" />
            {/* Face opening */}
            <rect x="13" y="13" width="18" height="13" fill="#FDE0C8" />
            {/* Happy smiling eyes & blush */}
            <rect x="15" y="17" width="4" height="2" fill="#1A1512" />
            <rect x="25" y="17" width="4" height="2" fill="#1A1512" />
            <rect x="13" y="20" width="3" height="2" fill="#F7A8A0" />
            <rect x="28" y="20" width="3" height="2" fill="#F7A8A0" />
            <rect x="20" y="21" width="4" height="2" fill="#D96B5E" />
          </>
        )}
      </svg>
    </div>
  </div>
);

/**
 * Multi-level Cutaway Mossy Earth Diorama Floor (signature homage to User's Image 1!)
 * Renders thick mossy grass lip, textured pixel brown soil blocks, overhanging green vines,
 * AND subterranean stone-dungeon cutaway rooms with glowing amber hearth, wooden ladder, barrels & gold coins!
 */
export const VillageFenceAndFlowers: React.FC<{ worldWidth: number }> = ({ worldWidth }) => {
  const postCount = Math.ceil(worldWidth / 44);
  return (
    <div
      className="relative select-none pointer-events-none flex items-end"
      style={{ width: worldWidth, height: 34 }}
    >
      {/* Continuous horizontal wooden fence rails */}
      <div className="absolute inset-x-0 bottom-[18px] h-1.5 bg-[#A46B3E] border-y border-[#5D381C]" />
      <div className="absolute inset-x-0 bottom-[8px] h-1.5 bg-[#8E5931] border-y border-[#4F2F17]" />
      {Array.from({ length: postCount }).map((_, idx) => (
        <div key={idx} className="relative shrink-0" style={{ width: 44, height: 32 }}>
          {/* Wooden fence post */}
          <div className="absolute left-1 bottom-0 w-2.5 h-7 bg-[#B87B49] border border-[#5D381C] rounded-t-[1px]" />
          {/* Little daytime meadow wildflowers between posts */}
          {idx % 2 === 0 && (
            <div className="absolute left-5 bottom-0 flex items-end gap-1">
              <div className="flex flex-col items-center">
                <div className="w-2 h-2 bg-[#FFE066] border border-[#C98A1A]" />
                <div className="w-0.5 h-2 bg-[#4C8C2B]" />
              </div>
              <div className="flex flex-col items-center">
                <div className="w-2 h-2 bg-[#FF8FA3] border border-[#B84A62]" />
                <div className="w-0.5 h-1.5 bg-[#4C8C2B]" />
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export const MossyDioramaGround: React.FC<{ worldWidth: number; isDay?: boolean }> = ({
  worldWidth,
  isDay = false,
}) => {
  const segmentCount = Math.ceil(worldWidth / 320);

  return (
    <div
      className="relative w-full select-none pointer-events-none"
      style={{ width: worldWidth, height: 185 }}
    >
      {/* Top sunlit olive-emerald grass ledge + overhanging moss tufts */}
      <div
        className={`w-full h-5 border-t-2 transition-colors duration-500 ${
          isDay ? 'border-[#C9F06E]' : 'border-[#A7CE56]'
        }`}
        style={{
          background: isDay
            ? 'repeating-linear-gradient(90deg, #6BB33B 0px, #6BB33B 24px, #85C947 24px, #85C947 44px, #5A9D30 44px, #5A9D30 64px)'
            : 'repeating-linear-gradient(90deg, #6A9434 0px, #6A9434 24px, #7CA53D 24px, #7CA53D 44px, #587D2A 44px, #587D2A 64px)',
        }}
      />

      {/* Overhanging pixel moss scalloped drips */}
      <div className="relative w-full h-4 -mt-0.5 overflow-hidden">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: isDay
              ? 'repeating-linear-gradient(90deg, #5AA032 0 12px, #83C448 12px 26px, transparent 26px 34px, #6BB33B 34px 52px, transparent 52px 62px)'
              : 'repeating-linear-gradient(90deg, #527829 0 12px, #7DA63F 12px 26px, transparent 26px 34px, #628A30 34px 52px, transparent 52px 62px)',
          }}
        />
      </div>

      {/* Rich brown pixel dirt/brick layer (Image 1 signature texture) */}
      <div
        className="relative w-full h-[148px] -mt-3 border-t-4 border-[#3E2415] overflow-hidden transition-colors duration-500"
        style={{
          backgroundColor: isDay ? '#6B432A' : '#4E301F',
          backgroundImage: isDay
            ? `
            linear-gradient(90deg, rgba(46,25,13,0.36) 2px, transparent 2px),
            linear-gradient(rgba(46,25,13,0.36) 2px, transparent 2px),
            radial-gradient(circle at 18px 18px, #8A5B3D 6px, transparent 7px),
            radial-gradient(circle at 46px 38px, #7C5035 7px, transparent 8px)
          `
            : `
            linear-gradient(90deg, rgba(28,16,10,0.45) 2px, transparent 2px),
            linear-gradient(rgba(28,16,10,0.45) 2px, transparent 2px),
            radial-gradient(circle at 18px 18px, #6E462E 6px, transparent 7px),
            radial-gradient(circle at 46px 38px, #5F3B26 7px, transparent 8px)
          `,
          backgroundSize: '32px 24px, 32px 24px, 64px 48px, 64px 48px',
        }}
      >
        {/* Cutaway subterranean cozy stone chambers inspired directly by Image 1! */}
        {Array.from({ length: segmentCount }).map((_, idx) => {
          const left = idx * 320 + 48;
          const isHearthRoom = idx % 2 === 0;
          return (
            <div
              key={idx}
              className="absolute top-6 h-[112px] w-[224px] border-4 border-[#231915] bg-[#212A33] shadow-inner overflow-hidden"
              style={{ left }}
            >
              {/* Dark stone brick texture */}
              <div
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    'linear-gradient(90deg, #12181E 2px, transparent 2px), linear-gradient(#12181E 2px, transparent 2px)',
                  backgroundSize: '20px 14px',
                }}
              />

              {/* Dangling subterranean moss & vines */}
              <div className="absolute top-0 left-3 w-8 h-4 bg-[#4F7729]" />
              <div className="absolute top-0 left-12 w-3 h-9 bg-[#6C9636]" />
              <div className="absolute top-0 right-14 w-10 h-3 bg-[#4F7729]" />
              <div className="absolute top-0 right-6 w-3 h-7 bg-[#7AA63E]" />

              {isHearthRoom ? (
                <>
                  {/* Glowing warm amber fireplace hearth (straight from Image 1 center!) */}
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-5 w-16 h-16 bg-[#34404C] border-2 border-[#151B21] flex items-end justify-center p-1.5">
                    <div className="w-full h-11 bg-[#1B120C] relative overflow-hidden flex items-end justify-center">
                      <div className="w-10 h-8 bg-[#E67E22] animate-lantern rounded-t-sm" />
                      <div className="absolute bottom-0 w-6 h-5 bg-[#FFD166] animate-lantern" />
                    </div>
                  </div>
                  {/* Soft amber hearth halo */}
                  <div
                    className="absolute left-1/2 -translate-x-1/2 bottom-3 w-36 h-24 rounded-full pointer-events-none animate-lantern"
                    style={{
                      background:
                        'radial-gradient(circle, rgba(255,193,77,0.34) 0%, rgba(230,126,34,0.12) 48%, transparent 72%)',
                    }}
                  />
                  {/* Wooden ladder to surface (Image 1 signature!) */}
                  <div className="absolute right-4 top-0 bottom-2 w-6 border-x-4 border-[#6E4427] flex flex-col justify-evenly">
                    {Array.from({ length: 7 }).map((__, r) => (
                      <div key={r} className="w-full h-1 bg-[#8C5935]" />
                    ))}
                  </div>
                  {/* Tiny golden coins/treasure nuggets */}
                  <div className="absolute bottom-2 left-4 flex gap-1">
                    <div className="w-2.5 h-2 bg-[#F4C95D]" />
                    <div className="w-3 h-3 bg-[#E8A838]" />
                    <div className="w-2 h-2 bg-[#FFD166]" />
                  </div>
                </>
              ) : (
                <>
                  {/* Cozy cellar wooden door, barrels & blue lantern jar (Image 1 lower chamber!) */}
                  <div className="absolute left-6 bottom-2 w-12 h-16 bg-[#5D3A24] border-2 border-[#2A1910] flex flex-col justify-between p-1">
                    <div className="w-full h-6 border border-[#3E2415] bg-[#6E452B]" />
                    <div className="w-1.5 h-1.5 bg-[#FFD166] self-end" />
                  </div>
                  {/* Barrels */}
                  <div className="absolute left-22 bottom-2 w-9 h-12 bg-[#7A4B2A] border-2 border-[#2A1910] flex flex-col justify-evenly">
                    <div className="w-full h-1 bg-[#3A434D]" />
                    <div className="w-full h-1 bg-[#3A434D]" />
                  </div>
                  {/* Glowing turquoise crystal & mini mushroom */}
                  <div className="absolute right-8 bottom-2 w-5 h-7 bg-[#45B6C8] border border-[#1B3A44] animate-lantern" />
                  <div className="absolute right-16 bottom-2 w-4 h-4 bg-[#C9382B] rounded-t-sm" />
                </>
              )}

              {/* Chamber stone floor */}
              <div className="absolute bottom-0 inset-x-0 h-2.5 bg-[#3A4752] border-t border-[#556675]" />
            </div>
          );
        })}
      </div>
    </div>
  );
};
