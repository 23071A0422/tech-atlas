import { AnimatePresence } from 'framer-motion';
import { useAtlasStore } from './store/atlasStore';
import LandingPage from './components/LandingPage';
import WorldMap from './components/WorldMap';
import QuestTree from './components/QuestTree';
import GreatHall from './components/GreatHall';
import Armory from './components/Armory';
import QuestModal from './components/QuestModal';
import ProjectDetail from './components/ProjectDetail';
import './styles/globals.css';

export default function App() {
  const { hasEnteredRealm, currentTerritory, activeProjectId } = useAtlasStore();

  const renderTerritory = () => {
    if (currentTerritory === 'forge')   return <QuestTree key="forge"   territoryId="forge" />;
    if (currentTerritory === 'citadel') return <QuestTree key="citadel" territoryId="citadel" />;
    if (currentTerritory === 'hall')    return <GreatHall key="hall" />;
    if (currentTerritory === 'armory')  return <Armory key="armory" />;
    return null;
  };

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden', background: '#060402' }}>
      {/* LANDING */}
      <AnimatePresence>
        {!hasEnteredRealm && <LandingPage key="landing" />}
      </AnimatePresence>

      {/* WORLD */}
      <AnimatePresence mode="wait">
        {hasEnteredRealm && !currentTerritory && <WorldMap key="map" />}
        {hasEnteredRealm && currentTerritory && renderTerritory()}
      </AnimatePresence>

      {/* PROJECT DETAIL FULL-PAGE OVERLAY */}
      <AnimatePresence>
        {activeProjectId && <ProjectDetail key="project-detail" />}
      </AnimatePresence>

      {/* MODAL — always on top */}
      <QuestModal />
    </div>
  );
}
