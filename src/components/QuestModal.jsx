import { motion, AnimatePresence } from 'framer-motion';
import { useAtlasStore } from '../store/atlasStore';
import styles from './QuestModal.module.css';

const RARITY_COLORS = {
  legendary: { border: '#c9a84c', glow: 'rgba(201,168,76,0.4)', label: 'LEGENDARY' },
  epic:      { border: '#9060d0', glow: 'rgba(144,96,208,0.35)', label: 'EPIC' },
  rare:      { border: '#2080c0', glow: 'rgba(32,128,192,0.3)', label: 'RARE' },
};

export default function QuestModal() {
  const { activeModal, closeModal } = useAtlasStore();
  const node = activeModal;
  const rarity = node ? (RARITY_COLORS[node.rarity] || RARITY_COLORS.rare) : null;

  const handleBackdrop = (e) => {
    if (e.target === e.currentTarget) closeModal();
  };

  return (
    <AnimatePresence>
      {node && (
        <motion.div
          className={styles.backdrop}
          onClick={handleBackdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            className={styles.modal}
            style={{ '--rarity-border': rarity.border, '--rarity-glow': rarity.glow }}
            initial={{ opacity: 0, y: 32, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
          >
            {/* Ornamental corners */}
            <div className={styles.cornerTL} />
            <div className={styles.cornerTR} />
            <div className={styles.cornerBL} />
            <div className={styles.cornerBR} />

            {/* Rarity bar */}
            <div className={styles.rarityBar}>
              <div className={styles.rarityLine} />
              <span className={styles.rarityLabel}>{rarity.label} QUEST</span>
              <div className={styles.rarityLine} />
            </div>

            {/* Boss crown */}
            {node.boss && (
              <div className={styles.bossCrown}>⚔ BOSS QUEST ⚔</div>
            )}

            <div className={styles.inner}>
              <div className={styles.questLabel}>// QUEST RECORD</div>
              <h2 className={styles.title}>{node.title}</h2>

              {/* Tags */}
              <div className={styles.tags}>
                {node.tags.map((t) => (
                  <span key={t} className={styles.tag}
                    style={{ borderColor: rarity.border + '55', color: rarity.border }}>
                    {t}
                  </span>
                ))}
              </div>

              <div className={styles.divider} />

              <div className={styles.detailsLabel}>CHRONICLE</div>
              <p className={styles.details}>{node.details}</p>

              {node.impact && (
                <div className={styles.impactBlock} style={{ borderColor: rarity.border }}>
                  <div className={styles.impactLabel}>⚔ IMPACT</div>
                  <p className={styles.impactText}>{node.impact}</p>
                </div>
              )}
            </div>

            <button className={styles.closeBtn} onClick={closeModal}>
              ✕ SEAL RECORD
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
