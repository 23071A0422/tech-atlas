import { motion } from 'framer-motion';
import { useAtlasStore } from '../store/atlasStore';
import styles from './QuestNode.module.css';

const RARITY_META = {
  legendary: { color: '#c9a84c', label: 'LEGENDARY' },
  epic:      { color: '#9060d0', label: 'EPIC' },
  rare:      { color: '#4080b0', label: 'RARE' },
};

export default function QuestNode({ node, delay = 0 }) {
  const { openProject, unlockQuest, isUnlocked } = useAtlasStore();
  const unlocked = isUnlocked(node.id);
  const rarity = RARITY_META[node.rarity] || RARITY_META.rare;

  const handleClick = () => {
    unlockQuest(node.id);
    openProject(node.id);
  };

  return (
    <motion.div
      className={`${styles.node} ${node.boss ? styles.boss : ''} ${unlocked ? styles.unlocked : ''}`}
      style={{ '--rarity': rarity.color }}
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.35 }}
      whileHover={{ x: 4 }}
      onClick={handleClick}
    >
      <div className={styles.leftBar} />

      <div className={styles.header}>
        <div className={styles.rarityDot} />
        <span className={styles.rarityLabel}>{rarity.label}</span>
        {node.boss && <span className={styles.bossTag}>⚔ BOSS</span>}
        {unlocked && <span className={styles.completedTag}>✓ COMPLETED</span>}
      </div>

      <div className={styles.title}>{node.title}</div>

      <div className={styles.tags}>
        {node.tags.map((t) => (
          <span key={t} className={styles.tag}>{t}</span>
        ))}
      </div>

      <div className={styles.cta}>Open Quest Record ›</div>
    </motion.div>
  );
}
