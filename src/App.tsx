import { Navigate, Route, Routes } from 'react-router'
import { Header } from './components/Header'
import { getTimeOfDay } from './scenery/sky'
import './scenery/scenery.css'
import { EpisodeScreen } from './screens/EpisodeScreen'
import { FloorScreen } from './screens/FloorScreen'
import { GalleryScreen } from './screens/GalleryScreen'
import { HomeScreen } from './screens/HomeScreen'
import { LessonScreen } from './screens/LessonScreen'
import { SettingsScreen } from './screens/SettingsScreen'

export function App() {
  return (
    // data-time chooses the colours of the sky in scenery.css.
    <div className="site" data-time={getTimeOfDay(new Date())}>
      <Header />
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/floor/:floorNumber" element={<FloorScreen />} />
        <Route path="/lesson/:lessonId" element={<LessonScreen />} />
        {/* The old episode page. Nothing links to it, and step 4 part B removes it. */}
        <Route path="/episode/:episodeId" element={<EpisodeScreen />} />
        <Route path="/gallery" element={<GalleryScreen />} />
        <Route path="/settings" element={<SettingsScreen />} />
        {/* Any other address goes back to the tea house. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}
