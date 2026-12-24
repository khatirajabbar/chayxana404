import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import { Header } from './components/Header'
import { getTimeOfDay } from './scenery/sky'
import './scenery/scenery.css'
import { ClassModeScreen } from './screens/ClassModeScreen'
import { ComebackScreen } from './screens/ComebackScreen'
import { CourseQuizScreen } from './screens/CourseQuizScreen'
import { FloorScreen } from './screens/FloorScreen'
import { GalleryScreen } from './screens/GalleryScreen'
import { HomeScreen } from './screens/HomeScreen'
import { InterrogationScreen } from './screens/InterrogationScreen'
import { LessonScreen, PreviewScreen } from './screens/LessonScreen'
import { LoadingScreen } from './screens/LoadingScreen'
import { RewardScreen } from './screens/RewardScreen'
import { RoomScreen } from './screens/RoomScreen'
import { SettingsScreen } from './screens/SettingsScreen'

// The endings bring GSAP along, so they are only downloaded when somebody watches one.
const EndingScreen = lazy(() => import('./screens/EndingScreen'))

export function App() {
  return (
    // data-time chooses the colours of the sky in scenery.css.
    <div className="site" data-time={getTimeOfDay(new Date())}>
      <Header />
      {/* While a lesson is being downloaded. */}
      <Suspense fallback={<LoadingScreen />}>
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/floor/:floorNumber" element={<FloorScreen />} />
        <Route path="/lesson/:lessonId" element={<LessonScreen />} />
        <Route path="/lesson/:lessonId/class" element={<ClassModeScreen />} />
        <Route path="/lesson/:lessonId/reward" element={<RewardScreen />} />
        <Route path="/topic/:topicId/interrogation" element={<InterrogationScreen />} />
        <Route path="/quiz/:quizNumber" element={<CourseQuizScreen />} />
        <Route path="/comeback" element={<ComebackScreen />} />
        <Route path="/room" element={<RoomScreen />} />
        <Route path="/ending" element={<EndingScreen />} />
        <Route path="/ending/:endingId" element={<EndingScreen />} />
        {import.meta.env.DEV && <Route path="/preview/:topicId/:lessonId" element={<PreviewScreen />} />}
        <Route path="/gallery" element={<GalleryScreen />} />
        <Route path="/settings" element={<SettingsScreen />} />
        {/* Any other address goes back to the tea house. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
    </div>
  )
}
