import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAtlasStore } from '../store/atlasStore';
import styles from './WorldMap.module.css';

const TERRITORIES_DATA = [
  {
    id: 'forge',
    name: 'THE SILICON FORGE',
    sub: 'Hardware · VLSI · Physical Design',
    accent: '#c9a84c',
    accentRgb: '201,168,76',
    rune: 'ᚠ',
    nodes: '9 Quests',
    lx: 500, ly: 90,
    px: 300, py: 120,
  },
  {
    id: 'nexus',
    name: 'CELESTIAL NEXUS',
    sub: 'Varun Sai Kumar Gadipalli · Level 19',
    accent: '#e8d8a8',
    accentRgb: '232,216,168',
    rune: '✦',
    nodes: 'Player Profile & Honors',
    isSpecial: true,
    lx: 500, ly: 220,
    px: 300, py: 270,
  },
  {
    id: 'armory',
    name: 'THE ARMORY',
    sub: 'Skills · Tech Inventory · Arsenal',
    accent: '#ffd700',
    accentRgb: '255,215,0',
    rune: 'ᚾ',
    nodes: '38 Items',
    lx: 420, ly: 340,
    px: 300, py: 440,
  },
  {
    id: 'hall',
    name: 'THE GREAT HALL',
    sub: 'Identity · Honors · Affiliations',
    accent: '#b845ff',
    accentRgb: '184,69,255',
    rune: 'ᚱ',
    nodes: 'Profile & Achievements',
    lx: 260, ly: 470,
    px: 160, py: 660,
  },
  {
    id: 'citadel',
    name: 'THE CLOUD CITADEL',
    sub: 'Software · ML · Applied AI',
    accent: '#40c8d0',
    accentRgb: '64,200,208',
    rune: 'ᚢ',
    nodes: '12 Quests',
    lx: 650, ly: 440,
    px: 440, py: 660,
  },
];

const CONSTELLATION_LINES = [
  { id: 'l1', from: 'forge', to: 'nexus' },
  { id: 'l2', from: 'nexus', to: 'armory' },
  { id: 'l3', from: 'armory', to: 'hall' },
  { id: 'l4', from: 'armory', to: 'citadel' },
];

const LORE_CATALOG = {
  forge: 'Where silicon gates are forged in molten magma and circuits are bound with ancient high-frequency logic gates.',
  nexus: 'The core stellar gateway linking all technical pathways to Varun Sai Kumar Gadipalli\'s primary profile and honors.',
  armory: 'The technical inventory vault housing mastered skills, hardware tools, coding languages, and edge intelligence engines.',
  hall: 'The honors hall of achievements, publications, and cross-functional deliberative Model UN honors.',
  citadel: 'A sprawling logical metropolis where deep convolutional neural networks, computer vision, and agentic systems run infinite logic flows.'
};

export default function WorldMap() {
  const [hovered, setHovered] = useState(null);
  const [tooltip, setTooltip] = useState(null);
  const { setTerritory, getProgress } = useAtlasStore();
  const progress = getProgress();

  // Dynamic orientation tracker
  const [isPortrait, setIsPortrait] = useState(false);

  useEffect(() => {
    const checkOrientation = () => {
      setIsPortrait(window.innerHeight > window.innerWidth && window.innerWidth < 768);
    };
    checkOrientation();
    window.addEventListener('resize', checkOrientation);
    return () => window.removeEventListener('resize', checkOrientation);
  }, []);

  // Compute active coordinates based on portrait state
  const territories = useMemo(() => {
    return TERRITORIES_DATA.map(t => ({
      ...t,
      markerX: isPortrait ? t.px : t.lx,
      markerY: isPortrait ? t.py : t.ly,
    }));
  }, [isPortrait]);

  // Procedural stable stars
  const stars = useMemo(() => {
    return Array.from({ length: 100 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      r: Math.random() * 1.5 + 0.4,
      delay: `${Math.random() * 6}s`,
      duration: `${Math.random() * 4 + 3}s`,
    }));
  }, []);

  const handleTerritoryClick = (id) => {
    if (id === 'nexus') {
      setTerritory('hall');
    } else {
      setTerritory(id);
    }
  };

  // Find star coordinates
  const getStarCoords = (id) => {
    const star = territories.find(t => t.id === id);
    return star ? { x: star.markerX, y: star.markerY } : { x: 0, y: 0 };
  };

  // Find hovered star node metadata
  const hoveredStar = useMemo(() => {
    return territories.find(t => t.id === hovered);
  }, [hovered, territories]);

  // Responsive layout values
  const viewBoxWidth = isPortrait ? 600 : 1000;
  const viewBoxHeight = isPortrait ? 900 : 600;
  const compassX = isPortrait ? 510 : 900;
  const compassY = isPortrait ? 800 : 500;
  const titleX = isPortrait ? 300 : 500;
  const titleLineX1 = isPortrait ? 140 : 360;
  const titleLineX2 = isPortrait ? 460 : 640;

  return (
    <motion.div
      className={styles.wrap}
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      {/* Infinite Twinkling Cosmos Background (Z-Index 0 & 1) */}
      <div className={styles.starsBackground}>
        {stars.map(s => (
          <div
            key={s.id}
            className={styles.cssStar}
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.r * 2}px`,
              height: `${s.r * 2}px`,
              '--delay': s.delay,
              '--duration': s.duration,
            }}
          />
        ))}
      </div>
      <div className={styles.nebulasBackground}>
        <div className={`${styles.cssNebula} ${styles.nebulaGold}`} />
        <div className={`${styles.cssNebula} ${styles.nebulaPurple}`} />
        <div className={`${styles.cssNebula} ${styles.nebulaTeal}`} />
      </div>

      {/* HUD (Z-Index 200) */}
      <div className={styles.hud}>
        <div className={styles.hudLeft}>
          <span className={styles.hudRune}>ᚠ</span>
          <span className={styles.hudTitle}>TECH ATLAS — CELESTIAL REALM</span>
        </div>
        <div className={styles.hudCenter}>
          <span className={styles.hudLabel}>CONSTELLATION EXPLORED</span>
          <div className={styles.progressBar}>
            <motion.div
              className={styles.progressFill}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.6 }}
            />
          </div>
          <span className={styles.hudPct}>{progress}%</span>
        </div>
        <div className={styles.hudRight}>
          <a href="https://github.com/23071A0422" target="_blank" rel="noreferrer" className={styles.hudLink}>GH</a>
          <a href="https://www.linkedin.com/in/varun-sai-kumar-gadipalli/" target="_blank" rel="noreferrer" className={styles.hudLink}>LI</a>
        </div>
      </div>

      {/* MAP DASHBOARD GRID (Z-Index 5) */}
      <div className={styles.mapContainer}>
        {/* 1. Celestial Codex Panel (Laptop/Desktop View) */}
        {!isPortrait && (
          <div className={styles.codexPanel}>
            <div className={styles.cornerTL} />
            <div className={styles.cornerTR} />
            <div className={styles.cornerBL} />
            <div className={styles.cornerBR} />
            
            <div className={styles.codexHeader}>
              <div className={styles.codexTitle}>CELESTIAL CODEX // REGISTER v3.8</div>
            </div>

            <div className={styles.codexBody}>
              {hoveredStar ? (
                // Selected/Hovered Star Details
                <div className={styles.codexActiveState} style={{ '--accent': hoveredStar.accent, '--accent-rgb': hoveredStar.accentRgb }}>
                  <div className={styles.codexRuneCircle}>{hoveredStar.rune}</div>
                  <h3 className={styles.codexName}>{hoveredStar.name}</h3>
                  <div className={styles.codexSub}>{hoveredStar.sub}</div>
                  <p className={styles.codexLore}>
                    {LORE_CATALOG[hoveredStar.id]}
                  </p>
                  <div className={styles.codexStats}>
                    <span style={{ color: 'var(--text-dim)' }}>INDEX STATE:</span>
                    <span style={{ fontWeight: 'bold', color: '#ffffff' }}>{hoveredStar.nodes}</span>
                  </div>
                  <button className={styles.codexCtaBtn} onClick={() => handleTerritoryClick(hoveredStar.id)}>
                    WARP TO COORDINATES ›
                  </button>
                </div>
              ) : (
                // Default System Overview
                <div className={styles.codexEmptyState}>
                  <div style={{ fontSize: '24px', color: 'var(--gold)', marginBottom: '10px' }}>✦</div>
                  <div className={styles.codexEmptyTitle}>CONSTELLATION: CANCER</div>
                  <div style={{ fontSize: '10.5px', color: 'var(--text-dim)', lineHeight: '1.6', marginBottom: '20px' }}>
                    PILOT: VARUN SAI KUMAR<br/>
                    SYSTEM COMPILATION: ACTIVE<br/>
                    TAPOUT NODES: CLOSED<br/>
                    ECE LEVEL: 19
                  </div>
                  <div style={{ fontSize: '9px', color: 'var(--gold-dim)', border: '1px solid rgba(201,168,76,0.15)', padding: '10px', background: 'rgba(255,255,255,0.01)', borderRadius: '2px', lineHeight: '1.4' }}>
                    Hover cursor over any stellar constellation coordinates to establish a warp interface bridge.
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 2. Constellation SVG wrapper */}
        <div className={styles.svgWrapper}>
          <svg
            viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
            className={styles.mapSvg}
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              {/* Glowing marker filters */}
              {territories.map(t => (
                <filter key={`glow-${t.id}`} id={`glow-${t.id}`} x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
                  <feFlood floodColor={t.accent} floodOpacity="0.8" result="color" />
                  <feComposite in="color" in2="blur" operator="in" result="glow" />
                  <feMerge>
                    <feMergeNode in="glow" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              ))}

              {/* General shadow for marker runes */}
              <filter id="markerShadow" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="rgba(0,0,0,0.9)" />
              </filter>

              {/* Radial Vignette Overlay */}
              <radialGradient id="spaceVignette" cx="50%" cy="50%" r="70%">
                <stop offset="0%" stopColor="transparent" />
                <stop offset="50%" stopColor="rgba(2, 2, 4, 0.2)" />
                <stop offset="100%" stopColor="rgba(0, 0, 0, 0.85)" />
              </radialGradient>
            </defs>

            {/* SVG background remains transparent so CSS background shows through! */}
            <rect width={viewBoxWidth} height={viewBoxHeight} fill="transparent" />

            {/* Constellation lines */}
            {CONSTELLATION_LINES.map((line) => {
              const fromCoords = getStarCoords(line.from);
              const toCoords = getStarCoords(line.to);
              const isActive = hovered === line.from || hovered === line.to;

              const fromStar = territories.find(t => t.id === line.from);
              const activeColor = fromStar?.accent || '#ffffff';

              return (
                <g key={line.id}>
                  {/* Underlay glow line */}
                  <line
                    x1={fromCoords.x}
                    y1={fromCoords.y}
                    x2={toCoords.x}
                    y2={toCoords.y}
                    stroke={isActive ? activeColor : 'rgba(255,255,255,0.04)'}
                    strokeWidth={isActive ? 3 : 1}
                    className={isActive ? `${styles.constellationLineGlow} ${styles.constellationLineGlowActive}` : styles.constellationLineGlow}
                    style={{ '--accent-glow': fromStar?.accentGlow }}
                  />
                  {/* Foreground line */}
                  <line
                    x1={fromCoords.x}
                    y1={fromCoords.y}
                    x2={toCoords.x}
                    y2={toCoords.y}
                    stroke={isActive ? activeColor : 'rgba(255,255,255,0.18)'}
                    strokeWidth={isActive ? 1.5 : 0.8}
                    className={isActive ? `${styles.constellationLine} ${styles.constellationLineActive}` : styles.constellationLine}
                    style={{ '--accent-glow': fromStar?.accentGlow }}
                  />
                </g>
              );
            })}

            {/* Vignette Overlay */}
            <rect width={viewBoxWidth} height={viewBoxHeight} fill="url(#spaceVignette)" pointerEvents="none" />

            {/* Star Node Interactive Group */}
            {territories.map((t) => {
              const isHovered = hovered === t.id;
              return (
                <g
                  key={t.id}
                  className={styles.starGroup}
                  style={{ '--accent-color': t.accent }}
                  onMouseEnter={() => { setHovered(t.id); setTooltip(t); }}
                  onMouseLeave={() => { setHovered(null); setTooltip(null); }}
                  onClick={() => handleTerritoryClick(t.id)}
                >
                  {/* Generous touch target circle optimized for tablet & mobile gestures */}
                  <circle
                    cx={t.markerX}
                    cy={t.markerY}
                    r="32"
                    fill="transparent"
                    style={{ cursor: 'pointer' }}
                  />

                  {/* Pulsing Sonar Ring */}
                  <motion.circle
                    cx={t.markerX}
                    cy={t.markerY}
                    r="12"
                    initial={{ r: 12, opacity: 0.9 }}
                    animate={{ r: 48, opacity: 0 }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: "easeOut"
                    }}
                    fill="none"
                    stroke={t.accent}
                    strokeWidth="1.2"
                    className={styles.sonarRing}
                  />

                  {/* Sub-halo / Outer Ring */}
                  <motion.circle
                    cx={t.markerX}
                    cy={t.markerY}
                    r="17"
                    initial={{ r: 17 }}
                    animate={{
                      r: isHovered ? 21 : 17,
                      stroke: isHovered ? t.accent : 'rgba(255, 255, 255, 0.25)'
                    }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    fill="none"
                    strokeWidth="1"
                  />

                  {/* Star Inner Core Shield */}
                  <motion.circle
                    cx={t.markerX}
                    cy={t.markerY}
                    r="12"
                    initial={{ r: 12 }}
                    animate={{
                      r: isHovered ? 15 : 12,
                      fill: isHovered ? t.accent : '#08080c'
                    }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    stroke={t.accent}
                    strokeWidth="1.5"
                    filter={`url(#glow-${t.id})`}
                    className={styles.starCore}
                  />

                  {/* Rune text inside core */}
                  <motion.text
                    x={t.markerX}
                    y={t.markerY + 4.5}
                    textAnchor="middle"
                    animate={{
                      fill: isHovered ? '#000000' : t.accent,
                      scale: isHovered ? 1.15 : 1
                  }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  style={{ transformOrigin: `${t.markerX}px ${t.markerY}px` }}
                  className={styles.runeText}
                >
                  {t.rune}
                </motion.text>
              </g>
            );
          })}

          {/* Constellation Node Labels */}
          {territories.map((t) => (
            <text
              key={`label-${t.id}`}
              x={t.markerX}
              y={t.markerY - 24}
              textAnchor="middle"
              fontSize="8"
              fill={hovered === t.id ? t.accent : 'rgba(255, 255, 255, 0.4)'}
              fontFamily="Cinzel, serif"
              letterSpacing="2"
              fontWeight="600"
              style={{ transition: 'fill 0.25s', userSelect: 'none', pointerEvents: 'none' }}
            >
              {t.name}
            </text>
          ))}

          {/* Compass rose */}
          <g transform={`translate(${compassX}, ${compassY})`} opacity="0.6">
            <circle cx="0" cy="0" r="32" fill="#030305" stroke="rgba(201, 168, 76, 0.3)" strokeWidth="1" />
            <circle cx="0" cy="0" r="28" fill="none" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="0.5" />
            {['N','S','E','W'].map((dir, i) => {
              const angles = [-90, 90, 0, 180];
              const x = Math.cos((angles[i] * Math.PI) / 180) * 20;
              const y = Math.sin((angles[i] * Math.PI) / 180) * 20;
              return (
                <text key={dir} x={x} y={y + 3} textAnchor="middle" fontSize="7"
                  fill={dir === 'N' ? '#c9a84c' : 'rgba(255,255,255,0.4)'} fontFamily="Cinzel, serif" fontWeight="700">
                  {dir}
                </text>
              );
            })}
            <line x1="0" y1="-24" x2="0" y2="24" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="0.5" />
            <line x1="-24" y1="0" x2="24" y2="0" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="0.5" />
            <circle cx="0" cy="0" r="3" fill="#c9a84c" />
            <polygon points="0,-14 3,-3 -3,-3" fill="#c9a84c" />
          </g>

          {/* Map title scroll */}
          <text x={titleX} y="32" textAnchor="middle" fontSize="10" fill="rgba(201, 168, 76, 0.7)"
            fontFamily="Cinzel, serif" letterSpacing="6">STELLAR ATLAS — CANCER CONSTELLATION</text>
          <line x1={titleLineX1} y1="40" x2={titleLineX2} y2="40" stroke="rgba(201, 168, 76, 0.2)" strokeWidth="0.5" />
        </svg>
      </div>

      {/* 3. HTML Tooltip (Only visible in mobile/portrait views as a fallback overlay) */}
      <AnimatePresence>
        {isPortrait && tooltip && (
          <motion.div
            className={styles.tooltip}
            style={{
              '--accent': tooltip.accent,
              '--accent-rgb': tooltip.accentRgb,
            }}
            initial={{ opacity: 0, y: 15, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <div className={styles.tooltipRune}>{tooltip.rune}</div>
            <div className={styles.tooltipName}>{tooltip.name}</div>
            <div className={styles.tooltipSub}>{tooltip.sub}</div>
            <div className={styles.tooltipNodes}>{tooltip.nodes}</div>
            <div className={styles.tooltipCta}>
              {tooltip.isSpecial ? 'Warp to Coordinates ›' : 'Enter Stellar Zone ›'}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </motion.div>
  );
}
