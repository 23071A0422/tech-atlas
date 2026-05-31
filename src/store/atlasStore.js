import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { TOTAL_NODES } from '../data/projects';

export const useAtlasStore = create(
  persist(
    (set, get) => ({
      hasEnteredRealm: false,
      currentTerritory: null,
      unlockedQuests: [],
      activeModal: null,
      activeProjectId: null,

      enterRealm: () => set({ hasEnteredRealm: true }),
      setTerritory: (id) => set({ currentTerritory: id }),
      returnToMap: () => set({ currentTerritory: null, activeProjectId: null }),
      openModal: (node) => set({ activeModal: node }),
      closeModal: () => set({ activeModal: null }),
      openProject: (id) => set({ activeProjectId: id }),
      closeProject: () => set({ activeProjectId: null }),

      unlockQuest: (nodeId) => {
        const { unlockedQuests } = get();
        if (!unlockedQuests.includes(nodeId)) {
          set({ unlockedQuests: [...unlockedQuests, nodeId] });
        }
      },

      isUnlocked: (nodeId) => get().unlockedQuests.includes(nodeId),
      getProgress: () => {
        const { unlockedQuests } = get();
        return Math.round((unlockedQuests.length / TOTAL_NODES) * 100);
      },
    }),
    { name: 'tech-atlas-v3' }
  )
);
