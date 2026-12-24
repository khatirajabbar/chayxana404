import { Actor } from '../cast/Actor'
import type { CharacterName } from '../cast/mood'
import type { Scene } from '../content/types'
import { TeaRoom } from '../scenery/TeaRoom'
import { ScenePlayer } from './ScenePlayer'

// The middle of everybody, in the drawing of the tea room.
export const places = { left: -126, behind: 0, right: 126 }
export type PlaceName = keyof typeof places
const placeNames = Object.keys(places) as PlaceName[]

// These are too small to look over the counter, so they stand on it.
const smallOnes: Partial<Record<CharacterName, number>> = { noxud: 0.95, samo: 0.6, dolma: 0.52 }

// Plays an opening scene that is written as data.
export function SceneView({ scene }: { scene: Scene }) {
  const { cast, shots, Props } = scene

  function draw(place: PlaceName, shotNumber: number, onCounter: boolean) {
    const name = cast[place]
    if (!name) return null
    const small = smallOnes[name]
    if (onCounter !== (small !== undefined)) return null
    const { moods, speaker } = shots[shotNumber]
    return (
      <Actor
        name={name}
        mood={moods?.[name] ?? 'calm'}
        talking={speaker === name}
        x={places[place]}
        y={onCounter ? 462 : 500}
        scale={small ?? (place === 'behind' ? 0.85 : 0.75)}
        // Whoever stands on the left looks to the right.
        flip={place === 'left'}
      />
    )
  }

  const shotsWithPlaces = shots.map(({ seconds, text, speaker }) => {
    const place = placeNames.find((one) => cast[one] === speaker)
    return { seconds, text, speakerX: speaker && place ? places[place] : 0 }
  })

  return (
    <ScenePlayer shots={shotsWithPlaces}>
      {(shot) => (
        <TeaRoom
          behind={
            <>
              <g className="tea-room-left">{draw('left', shot, false)}</g>
              <g className="tea-room-right">{draw('right', shot, false)}</g>
              {draw('behind', shot, false)}
            </>
          }
          left={draw('left', shot, true)}
          right={draw('right', shot, true)}
        >
          {draw('behind', shot, true)}
          {Props && <Props shot={shot} />}
        </TeaRoom>
      )}
    </ScenePlayer>
  )
}
