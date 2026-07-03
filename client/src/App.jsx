import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import ScriptGenerator from './pages/ScriptGenerator';
import VideoEditor from './pages/VideoEditor';
import Analytics from './pages/Analytics';
import PlatformExport from './pages/PlatformExport';
import Settings from './pages/Settings';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="scripts" element={<ScriptGenerator />} />
        <Route path="editor" element={<VideoEditor />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="export" element={<PlatformExport />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;
