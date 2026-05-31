import { motion } from 'framer-motion';
import { useAtlasStore } from '../store/atlasStore';
import { TERRITORIES } from '../data/projects';
import QuestNode from './QuestNode';
import styles from './QuestTree.module.css';

export default function QuestTree({ territoryId }) {
  const { returnToMap, unlockedQuests } = useAtlasStore();
  const t = TERRITORIES[territoryId];
  if (!t) return null;

  const totalNodes = t.branches.reduce((a, b) => a + b.nodes.length, 0);
  const doneNodes = t.branches.flatMap(b => b.nodes).filter(n => unlockedQuests.includes(n.id)).length;

  return (
    <motion.div
      className={styles.wrap}
      style={{ '--accent': t.accent, '--accent-dim': t.accentDim, '--accent-glow': t.accentGlow }}
      initial={{ opacity: 0, scale: 1.04 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* Ember/glow background */}
      <div className={styles.biomeGlow} />

      {/* Header */}
      <div className={styles.header}>
        <button className={styles.backBtn} onClick={returnToMap}>
          ‹ WORLD MAP
        </button>
        <div className={styles.headerCenter}>
          <div className={styles.zoneLabel}>TERRITORY QUEST LOG</div>
          <h1 className={styles.title}>{t.name}</h1>
          <p className={styles.lore}>{t.lore}</p>
        </div>
        <div className={styles.counter}>
          <span className={styles.counterNum}>{doneNodes}/{totalNodes}</span>
          <span className={styles.counterLabel}>QUESTS<br/>COMPLETED</span>
        </div>
      </div>

      <div className={styles.goldBar} />

      {/* Branches */}
      <div className={styles.body}>
        {t.branches.map((branch, bi) => (
          <motion.div
            key={branch.label}
            className={`${styles.branch} ${branch.boss ? styles.bossBranch : ''}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: bi * 0.1, duration: 0.4 }}
          >
            <div className={styles.branchHeader}>
              <div className={styles.branchLine} />
              <span className={styles.branchLabel}>{branch.label}</span>
              <div className={styles.branchLine} />
            </div>

            <div className={styles.nodes}>
              {branch.nodes.map((node, ni) => (
                <QuestNode
                  key={node.id}
                  node={{ ...node, accent: t.accent, accentDim: t.accentDim }}
                  delay={bi * 0.1 + ni * 0.05}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
