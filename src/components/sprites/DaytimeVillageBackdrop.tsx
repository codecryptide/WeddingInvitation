import React from 'react';

/**
 * Bespoke Multi-Layer 2.5D Pixel-Art Sunlit Harvest Moon × Arabian Village Panorama
 * for the Daytime Theme ("☀ Siang Desa"):
 * - Vibrant sky-blue to golden-apricot sunlit horizon (echoing the sunny Pixel Gamer poster!)
 * - Glowing pixel sun + warm diagonal sunbeams
 * - Fluffy layered pixel clouds drifting gently
 * - Rolling emerald terraced hills, oasis date palms, sunlit cream-sandstone Arabian domes,
 *   cozy Harvest Moon barns, and a gently spinning pixel windmill!
 */
export const DaytimeVillageBackdrop: React.FC<{ width?: number }> = ({ width = 1920 }) => {
  return (
    <div
      className="relative h-full overflow-hidden select-none pointer-events-none"
      style={{
        width,
        background:
          'linear-gradient(180deg, #4FBCE8 0%, #7BD4F5 32%, #B4E9FA 58%, #EBF6D5 78%, #FCE9BA 100%)',
      }}
    >
      {/* Warm Sunlight Diagonal Sunbeams */}
      <div
        className="absolute inset-0 opacity-35"
        style={{
          background:
            'radial-gradient(circle at 72% 18%, rgba(255,250,214,0.95) 0%, rgba(255,233,156,0.45) 18%, transparent 52%)',
        }}
      />

      {/* Crisp Pixel Sun */}
      <svg
        viewBox="0 0 80 80"
        className="absolute top-[7%] left-[68%] w-20 h-20 sm:w-24 sm:h-24 pixelated drop-shadow-[0_0_24px_rgba(255,238,150,0.9)]"
        shapeRendering="crispEdges"
      >
        <rect x="24" y="12" width="32" height="56" fill="#FFE885" />
        <rect x="12" y="24" width="56" height="32" fill="#FFE885" />
        <rect x="18" y="18" width="44" height="44" fill="#FFF4B8" />
        <rect x="24" y="24" width="32" height="32" fill="#FFFDF0" />
        {/* Pixel sun rays */}
        <rect x="38" y="2" width="4" height="7" fill="#FFF2A8" />
        <rect x="38" y="71" width="4" height="7" fill="#FFF2A8" />
        <rect x="2" y="38" width="7" height="4" fill="#FFF2A8" />
        <rect x="71" y="38" width="7" height="4" fill="#FFF2A8" />
      </svg>

      {/* Fluffy Pixel Clouds (Layered & Drifting) */}
      {[
        { left: '6%', top: '10%', scale: 1.15, slow: true },
        { left: '30%', top: '15%', scale: 0.9, slow: false },
        { left: '52%', top: '9%', scale: 1.05, slow: true },
        { left: '82%', top: '14%', scale: 1.1, slow: false },
      ].map((cl, idx) => (
        <svg
          key={idx}
          viewBox="0 0 120 48"
          className={`absolute pixelated ${cl.slow ? 'animate-cloud-slow' : 'animate-cloud-med'}`}
          style={{
            left: cl.left,
            top: cl.top,
            width: 150 * cl.scale,
            height: 60 * cl.scale,
          }}
          shapeRendering="crispEdges"
        >
          {/* Soft sky-lavender cloud underside shadow */}
          <rect x="14" y="30" width="92" height="12" fill="#D5EDF7" />
          <rect x="6" y="24" width="108" height="12" fill="#EDF9FF" />
          {/* Main bright fluffy pixel puffs */}
          <rect x="16" y="16" width="36" height="18" fill="#FFFFFF" />
          <rect x="44" y="8" width="38" height="24" fill="#FFFFFF" />
          <rect x="72" y="16" width="32" height="18" fill="#FFFFFF" />
          <rect x="26" y="12" width="18" height="8" fill="#FFFFFF" />
          <rect x="52" y="4" width="20" height="8" fill="#FFFFFF" />
          {/* Warm sunlight rim highlight */}
          <rect x="52" y="4" width="20" height="3" fill="#FFFDF4" />
        </svg>
      ))}

      {/* Tiny Flying Pixel Birds */}
      {[
        { left: '22%', top: '23%' },
        { left: '25%', top: '20%' },
        { left: '58%', top: '24%' },
      ].map((b, i) => (
        <svg
          key={i}
          viewBox="0 0 20 10"
          className="absolute w-5 h-2.5 pixelated opacity-70 animate-float-bob"
          style={{ left: b.left, top: b.top }}
          shapeRendering="crispEdges"
        >
          <rect x="0" y="2" width="6" height="2" fill="#2A586B" />
          <rect x="6" y="4" width="4" height="2" fill="#2A586B" />
          <rect x="10" y="4" width="4" height="2" fill="#2A586B" />
          <rect x="14" y="2" width="6" height="2" fill="#2A586B" />
        </svg>
      ))}

      {/* === FAR HORIZON: Sunlit Turquoise Mountains & Distant Oasis Spires === */}
      <svg
        viewBox="0 0 1920 460"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-[135px] w-full h-[58%] pixelated"
        shapeRendering="crispEdges"
      >
        {/* Far blue-teal mountain silhouettes */}
        <path
          d="M0 320 L160 190 L310 265 L490 140 L670 250 L840 165 L1040 260 L1220 150 L1410 245 L1610 155 L1780 230 L1920 175 L1920 460 L0 460 Z"
          fill="#85C7CF"
        />
        {/* Mid-far sunlit sage mountain ridge */}
        <path
          d="M0 350 L130 260 L290 315 L440 235 L620 310 L790 245 L970 320 L1150 235 L1330 310 L1520 230 L1700 295 L1860 240 L1920 270 L1920 460 L0 460 Z"
          fill="#6EB48D"
        />

        {/* Sunlit Warm Arabian Oasis Town on Distant Hills (Left & Right clusters) */}
        {[240, 890, 1480].map((ox, idx) => (
          <g key={idx} transform={`translate(${ox}, 215)`}>
            {/* Minaret tower */}
            <rect x="16" y="10" width="16" height="82" fill="#F2DEC0" />
            <rect x="12" y="26" width="24" height="6" fill="#D9B382" />
            <rect x="18" y="0" width="12" height="12" fill="#3B98A4" />
            <rect x="23" y="-8" width="2" height="8" fill="#E8B858" />
            {/* Main Turquoise & Sandstone Arabian Dome */}
            <rect x="44" y="34" width="64" height="58" fill="#F5E5C8" />
            <rect x="44" y="34" width="64" height="6" fill="#D4AC77" />
            <rect x="54" y="14" width="44" height="20" fill="#2E8B99" />
            <rect x="62" y="6" width="28" height="10" fill="#3CA4B3" />
            <rect x="74" y="-4" width="4" height="10" fill="#E8B858" />
            {/* Arched doorway & warm terracotta windows */}
            <rect x="68" y="60" width="16" height="32" fill="#5A7E8A" />
            <rect x="52" y="50" width="8" height="12" fill="#7CA8B3" />
            <rect x="92" y="50" width="8" height="12" fill="#7CA8B3" />
            {/* Side Cozy Harvest Moon Terracotta House */}
            <rect x="114" y="48" width="48" height="44" fill="#EFE0C6" />
            <rect x="108" y="38" width="60" height="12" fill="#C96444" />
            <rect x="114" y="32" width="48" height="8" fill="#DF7857" />
            <rect x="132" y="66" width="12" height="26" fill="#7A4C2E" />
            <rect x="120" y="58" width="8" height="8" fill="#6BB6C9" />
          </g>
        ))}

        {/* Lush Sunlit Meadow Rolling Foreground Hills */}
        <path
          d="M0 370 Q240 310 480 355 T960 345 T1440 355 T1920 335 L1920 460 L0 460 Z"
          fill="#6AA844"
        />
        <path
          d="M0 400 Q320 355 640 385 T1280 375 T1920 390 L1920 460 L0 460 Z"
          fill="#558F36"
        />

        {/* Sunlit Farm Fields / Furrow Stripes on Meadow Hill */}
        <rect x="540" y="385" width="120" height="8" fill="#78B84E" />
        <rect x="560" y="398" width="100" height="8" fill="#88C65B" />
        <rect x="1160" y="382" width="140" height="8" fill="#78B84E" />
        <rect x="1180" y="395" width="115" height="8" fill="#88C65B" />
      </svg>

      {/* === CLASSIC HARVEST MOON SPINNING WINDMILL ON THE SUNLIT HILL === */}
      <div className="absolute bottom-[250px] left-[35%] w-24 h-36 pointer-events-none">
        {/* Windmill stone/cream tower */}
        <svg viewBox="0 0 64 96" className="w-full h-full pixelated" shapeRendering="crispEdges">
          <rect x="20" y="18" width="24" height="14" fill="#C96444" />
          <rect x="24" y="12" width="16" height="8" fill="#DF7857" />
          <rect x="18" y="32" width="28" height="64" fill="#F5E8CE" />
          <rect x="14" y="64" width="36" height="32" fill="#EBD8B7" />
          <rect x="26" y="72" width="12" height="24" fill="#6E4427" />
          <rect x="28" y="42" width="8" height="10" fill="#4B8EA3" />
        </svg>
        {/* Rotating Wooden Windmill Blades */}
        <div className="absolute top-[10px] left-[12px] w-[72px] h-[72px] animate-windmill">
          <svg viewBox="0 0 72 72" className="w-full h-full pixelated" shapeRendering="crispEdges">
            {/* Vertical blades */}
            <rect x="34" y="4" width="4" height="64" fill="#6E4427" />
            <rect x="38" y="6" width="10" height="24" fill="#FFF3D6" opacity="0.92" />
            <rect x="24" y="42" width="10" height="24" fill="#FFF3D6" opacity="0.92" />
            {/* Horizontal blades */}
            <rect x="4" y="34" width="64" height="4" fill="#6E4427" />
            <rect x="42" y="38" width="24" height="10" fill="#FFF3D6" opacity="0.92" />
            <rect x="6" y="24" width="24" height="10" fill="#FFF3D6" opacity="0.92" />
            {/* Center axle */}
            <rect x="31" y="31" width="10" height="10" fill="#4A2B18" />
            <rect x="33" y="33" width="6" height="6" fill="#E8B858" />
          </svg>
        </div>
      </div>

      {/* Soft sunlit atmospheric mist at bottom connecting seamlessly to stage ground */}
      <div
        className="absolute inset-x-0 bottom-0 h-44"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, rgba(86, 146, 56, 0.25) 60%, rgba(56, 102, 39, 0.55) 100%)',
        }}
      />
    </div>
  );
};
