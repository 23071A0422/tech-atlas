import { motion } from 'framer-motion';
import { useAtlasStore } from '../store/atlasStore';
import { PLAYER } from '../data/projects';
import styles from './GreatHall.module.css';
import profileImg from '../assets/herp.png';

const StatRow = ({ label, value, gold }) => (
  <div className={styles.statRow}>
    <span className={styles.statKey}>{label}</span>
    <span className={styles.statVal} style={gold ? { color: 'var(--gold)' } : {}}>{value}</span>
  </div>
);

export default function GreatHall() {
  const { returnToMap } = useAtlasStore();

  return (
    <motion.div
      className={styles.wrap}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Firelight background */}
      <div className={styles.fireGlow} />
      <div className={styles.bannerLeft} />
      <div className={styles.bannerRight} />

      <div className={styles.header}>
        <button className={styles.backBtn} onClick={returnToMap}>‹ WORLD MAP</button>
        <div className={styles.headerTitle}>
          <span className={styles.zoneLabel}>ZONE-03 // IDENTITY</span>
          <h1 className={styles.title}>THE GREAT HALL</h1>
        </div>
      </div>

      <div className={styles.goldBar} />

      <div className={styles.body}>
        {/* LEFT: Portrait */}
        <motion.div
          className={styles.leftCol}
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          <div className={styles.portraitFrame}>
            <div className={styles.portrait}>
              <img src={profileImg} alt="VSK" className={styles.portraitImg} />
            </div>
            <div className={styles.portraitCaption}>VARUN SAI KUMAR GADIPALLI</div>
          </div>
          <div className={styles.levelBlock}>
            <span className={styles.levelWord}>LEVEL</span>
            <span className={styles.levelNum}>{PLAYER.level}</span>
            <span className={styles.levelClass}>{PLAYER.class}</span>
            <span className={styles.levelInstitute}>{PLAYER.institute}</span>
          </div>
          <div className={styles.locationBlock}>
            <span className={styles.locationIcon}>⚔</span>
            <span className={styles.locationText}>{PLAYER.location}</span>
          </div>
        </motion.div>

        {/* RIGHT: Stats */}
        <motion.div
          className={styles.rightCol}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <div className={styles.statsBlock}>
            <div className={styles.statsLabel}>⚔ CHARACTER STATS</div>
            <StatRow label="OFFICIAL CGPA" value={PLAYER.cgpa} gold />
            <StatRow label="JEE MAINS RANK" value={`#${PLAYER.jeeRank}`} gold />
            <StatRow label="NATIONAL PERCENTILE" value={PLAYER.jeePercentile} />
            <StatRow label="DUAL CLASS" value="Hardware Architect + Software Engineer" />
            <StatRow label="RESEARCH OUTPUT" value="3× IEEE Publications (1st/2nd Author)" />
          </div>

          {/* Guild */}
          <div className={styles.guildBlock}>
            <div className={styles.guildTitle}>
              <div className={styles.guildLine} />
              <span>⚔ GUILD AFFILIATIONS</span>
              <div className={styles.guildLine} />
            </div>
            <div className={styles.guildFaction}>Indian Model United Nations Circuit</div>
            <div className={styles.guildStats}>
              Active since <strong>{PLAYER.mun.active}</strong> · <strong>{PLAYER.mun.conferences}</strong> National Conferences
            </div>
            <div className={styles.badgeGrid}>
              {PLAYER.mun.awards.map(a => (
                <span key={a} className={`${styles.badge} ${styles.badgeGold}`}>{a}</span>
              ))}
              {PLAYER.mun.titles.map(t => (
                <span key={t} className={styles.badge}>{t}</span>
              ))}
            </div>
            <div className={styles.attrs}>
              <span className={styles.attrsLabel}>ATTRIBUTES // </span>
              {PLAYER.mun.attributes.join(' · ')}
            </div>
          </div>

          {/* Trophies */}
          <div className={styles.trophyBlock}>
            <div className={styles.trophyTitle}>⚔ TROPHIES & HONOURS</div>
            <div className={styles.trophyGrid}>
              {PLAYER.achievements.map(a => (
                <div key={a} className={styles.trophy}>
                  <span className={styles.trophyIcon}>🏆</span>
                  <span className={styles.trophyText}>{a}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
