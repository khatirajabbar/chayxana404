import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { EndingPlayer } from '../endings/EndingPlayer'
import { endings, pickEnding } from '../endings/endings'
import { addOnce, changeProgress, getProgress } from '../storage/progress'

// /ending plays one that you have not seen yet. /ending/queue plays that one, from the gallery.
export default function EndingScreen() {
  const { endingId } = useParams()
  const navigate = useNavigate()
  // Chosen once, when the page opens.
  const [{ ending, isNew }] = useState(() => {
    const progress = getProgress()
    const chosen = endingId ? endings.find((one) => one.id === endingId) : pickEnding(progress, Math.random)
    return { ending: chosen, isNew: !!chosen && !progress.endings.includes(chosen.id) }
  })
  // Unknown, or still locked in the gallery.
  if (!ending || (endingId && isNew)) return <Navigate to="/gallery" replace />

  return (
    <EndingPlayer
      ending={ending}
      isNew={isNew}
      onSeen={() =>
        changeProgress((progress) => ({
          ...progress,
          endings: addOnce(progress.endings, ending.id),
          lastEnding: ending.id,
        }))
      }
      onLeave={() => navigate(endingId ? '/gallery' : '/')}
    />
  )
}
