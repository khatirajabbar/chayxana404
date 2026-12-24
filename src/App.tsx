import { Navigate, Route, Routes } from 'react-router'
import { Header } from './components/Header'
import { EpisodeListScreen } from './screens/EpisodeListScreen'
import { EpisodeScreen } from './screens/EpisodeScreen'
import { GalleryScreen } from './screens/GalleryScreen'
import { SettingsScreen } from './screens/SettingsScreen'

export function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<EpisodeListScreen />} />
        <Route path="/episode/:episodeId" element={<EpisodeScreen />} />
        <Route path="/gallery" element={<GalleryScreen />} />
        <Route path="/settings" element={<SettingsScreen />} />
        {/* Any other address goes back to the episode list. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
