import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ArchiveStoreProvider } from './hooks/useArchiveStore';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ChapterPage } from './pages/ChapterPage';
import { TimelinePage } from './pages/TimelinePage';
import { MapPage } from './pages/MapPage';
import { MeetingsPage } from './pages/MeetingsPage';
import { BattlesPage } from './pages/BattlesPage';
import { BattleDetailPage } from './pages/BattleDetailPage';
import { PeoplePage } from './pages/PeoplePage';
import { ControversiesPage } from './pages/ControversiesPage';
import { SourcesPage } from './pages/SourcesPage';

export const App: React.FC = () => {
  return (
    <ArchiveStoreProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/background" element={<ChapterPage slug="background" />} />
            <Route path="/timeline" element={<TimelinePage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/mao-power" element={<ChapterPage slug="mao-power" />} />
            <Route path="/military-command" element={<ChapterPage slug="military-command" />} />
            <Route path="/fourth-front-army" element={<ChapterPage slug="fourth-front-army" />} />
            <Route path="/second-front-army" element={<ChapterPage slug="second-front-army" />} />
            <Route path="/first-fourth-dispute" element={<ChapterPage slug="first-fourth-dispute" />} />
            <Route path="/meetings" element={<MeetingsPage />} />
            <Route path="/battles" element={<BattlesPage />} />
            <Route path="/battles/:battleId" element={<BattleDetailPage />} />
            <Route path="/people" element={<PeoplePage />} />
            <Route path="/controversies" element={<ControversiesPage />} />
            <Route path="/ordinary-people" element={<ChapterPage slug="ordinary-people" />} />
            <Route path="/sources" element={<SourcesPage />} />
            <Route path="/impact" element={<ChapterPage slug="impact" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </ArchiveStoreProvider>
  );
};

export default App;
