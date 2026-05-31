import { motion } from 'framer-motion';
import { useAtlasStore } from '../store/atlasStore';
import { PLAYER } from '../data/projects';
import styles from './LandingPage.module.css';

// Animated ember particle
function Ember({ style }) {
  return <div className={styles.ember} style={style} />;
}

export default function LandingPage() {
  const enterRealm = useAtlasStore((s) => s.enterRealm);
  
  const embers = Array.from({ length: 18 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    animationDelay: `${Math.random() * 4}s`,
    animationDuration: `${2.5 + Math.random() * 3}s`,
    width: `${3 + Math.random() * 4}px`,
    height: `${3 + Math.random() * 4}px`,
    opacity: 0.6 + Math.random() * 0.4,
  }));

  return (
    <motion.div
      className={styles.page}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08 }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
    >
      {/* Background layers */}
      <div className={styles.bgForge} />
      <div className={styles.bgVignette} />
      <div className={styles.bgMist} />

      {/* Embers */}
      {embers.map((e, i) => <Ember key={i} style={e} />)}

      {/* Top ornamental line */}
      <div className={styles.ornamentTop}>
        <span className={styles.runeLeft}>ᚠ</span>
        <div className={styles.ornamentLine} />
        <span className={styles.runeRight}>ᚢ</span>
      </div>

      {/* Main centerpiece */}
      <div className={styles.center}>
        <motion.div
          className={styles.eyebrow}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          ✦ THE TECH ATLAS ✦
        </motion.div>

        <motion.h1
          className={styles.title}
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.5, duration: 1.0 }}
        >
          {PLAYER.name.split(' ').map((word, i) => (
            <span key={i} className={styles.titleWord}>{word}</span>
          ))}
        </motion.h1>

        <motion.div
          className={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          A Dual-Class Engineering Saga
        </motion.div>

        <motion.div
          className={styles.classLine}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.7 }}
        >
          <span className={styles.classTag}>Hardware Architect</span>
          <span className={styles.classDivider}>⚔</span>
          <span className={styles.classTag}>Software Engineer</span>
          <span className={styles.classDivider}>⚔</span>
          <span className={styles.classTag}>Applied ML Practitioner</span>
        </motion.div>

        <motion.div
          className={styles.goldDivider}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.3, duration: 0.7 }}
        />

        <motion.button
          className={styles.enterBtn}
          onClick={enterRealm}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          <span className={styles.enterRune}>ᚦ</span>
          ENTER THE REALM
          <span className={styles.enterRune}>ᚦ</span>
        </motion.button>

        <motion.p
          className={styles.lore}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
        >
          "Forge thy legacy across silicon and code — let the Atlas bear witness."
        </motion.p>
      </div>

      {/* Bottom ornament */}
      <div className={styles.ornamentBottom}>
        <span className={styles.runeLeft}>ᚱ</span>
        <div className={styles.ornamentLine} />
        <span className={styles.runeRight}>ᚾ</span>
      </div>

      {/* Social links */}
      <motion.div
        className={styles.socials}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.0, duration: 0.6 }}
      >
        <a href={PLAYER.github} target="_blank" rel="noreferrer" className={styles.socialLink}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
          </svg>
          <span>GitHub</span>
        </a>
        <div className={styles.socialDivider}>✦</div>
        <a href={PLAYER.linkedin} target="_blank" rel="noreferrer" className={styles.socialLink}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
          <span>LinkedIn</span>
        </a>
      </motion.div>
    </motion.div>
  );
}
