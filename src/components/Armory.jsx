import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import { useAtlasStore } from '../store/atlasStore';
import { SKILLS } from '../data/projects';
import styles from './Armory.module.css';

const RARITY_GLOW = {
  legendary: {
    glow: '0 0 20px rgba(201,168,76,0.6), 0 0 40px rgba(201,168,76,0.2)',
    border: '#c9a84c',
    rgb: '201,168,76',
    label: 'LEGENDARY',
    desc: 'Mastered Tech-Tier / Top 1%'
  },
  epic: {
    glow: '0 0 20px rgba(144,96,208,0.55), 0 0 40px rgba(144,96,208,0.18)',
    border: '#9060d0',
    rgb: '144,96,208',
    label: 'EPIC',
    desc: 'Advanced Integration / Top 5%'
  },
  rare: {
    glow: '0 0 16px rgba(64,128,192,0.5), 0 0 32px rgba(64,128,192,0.15)',
    border: '#4080b0',
    rgb: '64,128,192',
    label: 'RARE',
    desc: 'Adept Technical Arsenal / Competent'
  },
};

const TABS = [
  { id: 'melee',  label: 'MELEE — CORE HARDWARE' },
  { id: 'ranged', label: 'RANGED — SOFTWARE' },
  { id: 'runes',  label: 'RUNES — AI / DATA' },
];

// Beautiful custom SVGs representing the physical 3D medals
function MedalVisual({ rarity, name, size = 68, rotationY = 0 }) {
  const isBack = Math.abs(rotationY % 360) > 90 && Math.abs(rotationY % 360) < 270;

  // Render the back plate if spun around
  if (isBack) {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" style={{ transform: 'scaleX(-1)' }}>
        <defs>
          <radialGradient id="backMetal" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1f1e24" />
            <stop offset="60%" stopColor="#121116" />
            <stop offset="100%" stopColor="#08080c" />
          </radialGradient>
        </defs>
        {/* Back rim */}
        <circle cx="50" cy="50" r="44" fill="url(#backMetal)" stroke="#3a3020" strokeWidth="2.5" />
        <circle cx="50" cy="50" r="38" fill="none" stroke="#6a5020" strokeWidth="0.5" strokeDasharray="3 3" />
        
        {/* Engravings */}
        <text x="50" y="38" textAnchor="middle" fill="#8a7a5a" fontSize="6.5" fontFamily="monospace" letterSpacing="0.5">ANVIL PROTOCOL</text>
        <text x="50" y="52" textAnchor="middle" fill="#c9a84c" fontSize="8" fontFamily="serif" fontWeight="bold">VARUN SAI</text>
        <text x="50" y="66" textAnchor="middle" fill="#8a7a5a" fontSize="6" fontFamily="monospace" letterSpacing="0.5">ENGINEER LVL.19</text>
      </svg>
    );
  }

  // Linear metallic gradients for each rarity
  const getGradients = () => {
    if (rarity === 'legendary') {
      return (
        <defs>
          <linearGradient id="goldRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffe890" />
            <stop offset="30%" stopColor="#c9a84c" />
            <stop offset="70%" stopColor="#7a5f28" />
            <stop offset="100%" stopColor="#ffe890" />
          </linearGradient>
          <radialGradient id="goldCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4a3b1a" />
            <stop offset="70%" stopColor="#251b0a" />
            <stop offset="100%" stopColor="#0a0804" />
          </radialGradient>
        </defs>
      );
    }
    if (rarity === 'epic') {
      return (
        <defs>
          <linearGradient id="purpleRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e2c0ff" />
            <stop offset="30%" stopColor="#9060d0" />
            <stop offset="70%" stopColor="#481a80" />
            <stop offset="100%" stopColor="#e2c0ff" />
          </linearGradient>
          <radialGradient id="purpleCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2a1442" />
            <stop offset="70%" stopColor="#120621" />
            <stop offset="100%" stopColor="#05010c" />
          </radialGradient>
        </defs>
      );
    }
    // Rare / default
    return (
      <defs>
        <linearGradient id="blueRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#aae0ff" />
          <stop offset="30%" stopColor="#4080b0" />
          <stop offset="70%" stopColor="#183b58" />
          <stop offset="100%" stopColor="#aae0ff" />
        </linearGradient>
        <radialGradient id="blueCore" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0d283d" />
          <stop offset="70%" stopColor="#051421" />
          <stop offset="100%" stopColor="#01060a" />
        </radialGradient>
      </defs>
    );
  };

  // Render SVG matching rarity
  if (rarity === 'legendary') {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100">
        {getGradients()}
        {/* Outer orbital gold ring */}
        <circle cx="50" cy="50" r="45" fill="none" stroke="url(#goldRim)" strokeWidth="3" />
        <circle cx="50" cy="50" r="41" fill="none" stroke="#c9a84c" strokeWidth="0.5" opacity="0.6" />
        
        {/* Core background */}
        <circle cx="50" cy="50" r="36" fill="url(#goldCore)" stroke="#ffe890" strokeWidth="1" />
        
        {/* Intricate center star design */}
        <polygon points="50,22 58,40 76,40 62,50 68,68 50,56 32,68 38,50 24,40 42,40" fill="none" stroke="#ffe890" strokeWidth="0.8" />
        
        {/* Inner core circle */}
        <circle cx="50" cy="50" r="14" fill="#15100a" stroke="#ffe890" strokeWidth="1.5" />
        
        {/* Glowing technology letter center */}
        <text x="50" y="54.5" textAnchor="middle" fill="#ffe890" fontSize="12" fontWeight="bold" fontFamily="serif" style={{ filter: 'drop-shadow(0 0 4px #c9a84c)' }}>
          {name.slice(0, 1).toUpperCase()}
        </text>
      </svg>
    );
  }

  if (rarity === 'epic') {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100">
        {getGradients()}
        {/* Sleek hexagonal rim */}
        <polygon points="50,6 88,28 88,72 50,94 12,72 12,28" fill="none" stroke="url(#purpleRim)" strokeWidth="3" />
        <polygon points="50,11 83,30 83,70 50,89 17,70 17,30" fill="url(#purpleCore)" stroke="#9060d0" strokeWidth="0.8" />
        
        {/* Grid pattern elements */}
        <line x1="28" y1="35" x2="72" y2="35" stroke="rgba(144,96,208,0.2)" strokeWidth="0.8" />
        <line x1="20" y1="50" x2="80" y2="50" stroke="rgba(144,96,208,0.2)" strokeWidth="0.8" />
        <line x1="28" y1="65" x2="72" y2="65" stroke="rgba(144,96,208,0.2)" strokeWidth="0.8" />
        
        {/* Center shield */}
        <polygon points="50,26 70,40 70,60 50,74 30,60 30,40" fill="#120621" stroke="#e2c0ff" strokeWidth="1.5" />
        
        <text x="50" y="55" textAnchor="middle" fill="#e2c0ff" fontSize="13" fontWeight="bold" fontFamily="serif" style={{ filter: 'drop-shadow(0 0 4px #9060d0)' }}>
          {name.slice(0, 1).toUpperCase()}
        </text>
      </svg>
    );
  }

  // Rare Medal (Cobalt Diamond)
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {getGradients()}
      {/* Sleek diamond metallic rim */}
      <polygon points="50,8 88,50 50,92 12,50" fill="none" stroke="url(#blueRim)" strokeWidth="3" />
      <polygon points="50,14 82,50 50,86 18,50" fill="url(#blueCore)" stroke="#4080b0" strokeWidth="0.8" />

      {/* Cyber crosshair indicators */}
      <circle cx="50" cy="50" r="18" fill="none" stroke="rgba(64,128,192,0.2)" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="50" y1="26" x2="50" y2="74" stroke="rgba(64,128,192,0.2)" strokeWidth="0.5" />
      <line x1="26" y1="50" x2="74" y2="50" stroke="rgba(64,128,192,0.2)" strokeWidth="0.5" />
      
      {/* Inner node */}
      <polygon points="50,34 64,50 50,66 36,50" fill="#051421" stroke="#aae0ff" strokeWidth="1.5" />
      
      <text x="50" y="54.5" textAnchor="middle" fill="#aae0ff" fontSize="13" fontWeight="bold" fontFamily="serif" style={{ filter: 'drop-shadow(0 0 3px #4080b0)' }}>
        {name.slice(0, 1).toUpperCase()}
      </text>
    </svg>
  );
}

// 3D Skill Slot Component (Includes tilt and glint sheer)
function SkillSlot({ skill, onInspect }) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);

  // Rotation & glint position states
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glintX, setGlintX] = useState(50);
  const [glintY, setGlintY] = useState(50);

  const rarity = RARITY_GLOW[skill.rarity] || RARITY_GLOW.rare;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    // Mouse coords relative to card center
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Map coords to rotations (-15deg to +15deg)
    const rotX = -(y / (rect.height / 2)) * 15;
    const rotY = (x / (rect.width / 2)) * 15;
    
    setRotateX(rotX);
    setRotateY(rotY);

    // Glint radial position percentage
    const gX = ((e.clientX - rect.left) / rect.width) * 100;
    const gY = ((e.clientY - rect.top) / rect.height) * 100;
    setGlintX(gX);
    setGlintY(gY);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div className={styles.slot3dContainer}>
      <motion.div
        ref={cardRef}
        className={styles.slot}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onInspect(skill)}
        animate={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        }}
        style={{
          '--slot-border': rarity.border,
          '--slot-rgb': rarity.rgb,
          transition: hovered ? 'none' : 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), border-color 0.3s, box-shadow 0.3s',
        }}
      >
        {/* Glint layer overlay */}
        <div
          className={styles.glintSheen}
          style={{
            background: `radial-gradient(circle at ${glintX}% ${glintY}%, rgba(255, 255, 255, 0.22) 0%, transparent 60%)`,
          }}
        />

        {/* Rarity dot */}
        <div className={styles.rarityDot} style={{ color: rarity.border, background: rarity.border }} />

        {/* Icon Area housing custom SVG Medal */}
        <div className={styles.iconArea}>
          <MedalVisual rarity={skill.rarity} name={skill.name} />
        </div>

        {/* Skill Name */}
        <div className={styles.skillName}>{skill.name}</div>

        {/* Hover tooltip */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              className={styles.slotTooltip}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.12 }}
            >
              <span style={{ color: rarity.border, fontWeight: 'bold' }}>{rarity.label}</span>
              <br />
              <span style={{ fontSize: '7.5px', color: '#a09070' }}>Click to Spin Inspect</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

// Giant Inspect modal offering 3D spin mechanics
function InspectModal({ skill, onClose }) {
  const rarity = RARITY_GLOW[skill.rarity] || RARITY_GLOW.rare;
  
  // Drag spin motion tracking
  const dragX = useMotionValue(0);
  // Map drag pixels [-200, 200] to a Y-axis rotation [-240, 240] degrees
  const rotateY = useTransform(dragX, [-200, 200], [-240, 240]);
  
  // Real-time sheen reflection tracking
  const sheen = useTransform(rotateY, (val) => {
    const shiftX = 50 + Math.sin(val * Math.PI / 180) * 35;
    const shiftY = 50 + Math.cos(val * Math.PI / 180) * 15;
    return `radial-gradient(circle at ${shiftX}% ${shiftY}%, rgba(255, 255, 255, 0.28) 0%, transparent 65%)`;
  });

  // Calculate dynamic stats
  const getDynamicStats = () => {
    if (skill.rarity === 'legendary') {
      return { mastery: '98% (Master)', quests: '12 / 12 (Max)', power: 'S-Class Tier' };
    }
    if (skill.rarity === 'epic') {
      return { mastery: '86% (Expert)', quests: '8 / 10', power: 'A-Class Tier' };
    }
    return { mastery: '72% (Adept)', quests: '4 / 5', power: 'B-Class Tier' };
  };
  
  const stats = getDynamicStats();

  // Reset drag position on mount
  useEffect(() => {
    dragX.set(0);
  }, [skill, dragX]);

  const [currentY, setCurrentY] = useState(0);
  useEffect(() => {
    return rotateY.onChange((val) => {
      setCurrentY(val);
    });
  }, [rotateY]);

  return (
    <div className={styles.backdrop} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <motion.div
        className={styles.modal}
        style={{
          '--badge-border': rarity.border,
          '--badge-rgb': rarity.rgb,
        }}
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ type: 'spring', stiffness: 100, damping: 15 }}
      >
        <div className={styles.cornerTL} />
        <div className={styles.cornerTR} />
        <div className={styles.cornerBL} />
        <div className={styles.cornerBR} />

        <div className={styles.modalRarityBar}>
          <div className={styles.modalRarityLine} />
          <span className={styles.modalRarityLabel}>{rarity.label} MEDAL</span>
          <div className={styles.modalRarityLine} />
        </div>

        {/* 3D Drag to Spin Canvas area */}
        <div className={styles.spinContainer}>
          <motion.div
            className={styles.giantMedal}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.05}
            style={{
              x: 0,
              rotateY: rotateY,
            }}
          >
            {/* Gloss sheen overlay */}
            <motion.div
              className={styles.glintSheen}
              style={{
                background: sheen,
                opacity: 0.9,
                mixBlendMode: 'overlay'
              }}
            />
            {/* The SVG Badge itself */}
            <MedalVisual rarity={skill.rarity} name={skill.name} size={180} rotationY={currentY} />
          </motion.div>
        </div>

        {/* Text descriptions */}
        <div className={styles.modalInner}>
          <h2 className={styles.modalTitle}>{skill.name}</h2>
          <p className={styles.modalDesc}>// {rarity.desc}</p>
          
          <div className={styles.inspectDivider} />
          
          <div className={styles.medalSpecRow}>
            <span className={styles.medalSpecLabel}>MASTERY COEFFICIENT:</span>
            <span style={{ fontWeight: 'bold', color: '#ffffff' }}>{stats.mastery}</span>
          </div>
          <div className={styles.medalSpecRow}>
            <span className={styles.medalSpecLabel}>ACQUIRED PATHWAYS:</span>
            <span style={{ fontWeight: 'bold', color: '#ffffff' }}>{stats.quests}</span>
          </div>
          <div className={styles.medalSpecRow}>
            <span className={styles.medalSpecLabel}>POWER SCALING CLASS:</span>
            <span style={{ fontWeight: 'bold', color: rarity.border }}>{stats.power}</span>
          </div>
        </div>

        <button className={styles.closeBtn} onClick={onClose}>
          ✕ SECURE BADGE
        </button>
      </motion.div>
    </div>
  );
}

export default function Armory() {
  const { returnToMap } = useAtlasStore();
  const [activeTab, setActiveTab] = useState('melee');
  const [inspectedSkill, setInspectedSkill] = useState(null);

  const skills = SKILLS[activeTab] || [];

  return (
    <motion.div
      className={styles.wrap}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className={styles.forgeGlow} />

      {/* Header */}
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={returnToMap}>‹ WORLD MAP</button>
        <div>
          <span className={styles.zoneLabel}>ZONE-04 // TECHNICAL INVENTORY</span>
          <h1 className={styles.title}>THE ARMORY</h1>
        </div>
      </div>

      <div className={styles.goldBar} />

      {/* Body */}
      <div className={styles.body}>
        {/* Tab selection */}
        <div className={styles.tabs}>
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid representing skills */}
        <motion.div className={styles.grid} layout>
          <AnimatePresence mode="popLayout">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: i * 0.015, duration: 0.25 }}
              >
                <SkillSlot skill={skill} onInspect={(s) => setInspectedSkill(s)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Legend */}
        <div className={styles.legend}>
          <div className={styles.goldBar} style={{ margin: '0 0 16px' }} />
          <div className={styles.legendItems}>
            {Object.entries(RARITY_GLOW).map(([key, r]) => (
              <div key={key} className={styles.legendItem}>
                <div className={styles.legendDot} style={{ background: r.border, boxShadow: `0 0 8px ${r.border}` }} />
                <span style={{ color: r.border, fontWeight: 'bold' }}>{r.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Spin Showcase Modal popup */}
      <AnimatePresence>
        {inspectedSkill && (
          <InspectModal skill={inspectedSkill} onClose={() => setInspectedSkill(null)} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
