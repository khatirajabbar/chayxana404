import { Character } from '../cast/Character'
import type { Scene } from '../content/types'
import { TeaRoom } from '../scenery/TeaRoom'
import { ScenePlayer } from './ScenePlayer'

// Where everybody stands, in the drawing of the tea room.
export const places = {
  left: { x: -200, y: 272, width: 156, height: 184 },
  behind: { x: -98, y: 180, width: 196, height: 294 },
  right: { x: 56, y: 244, width: 142, height: 213 },
}
export type PlaceName = keyof typeof places

const middleOf = (name: PlaceName) => places[name].x + places[name].width / 2

// Plays an opening scene that is written as data.
export function SceneView({ scene }: { scene: Scene }) {
  const { cast, shots, Props } = scene

  function draw(place: PlaceName, shotNumber: number) {
    const name = cast[place]
    if (!name) return null
    const { moods, speaker } = shots[shotNumber]
    return (
      <Character name={name} mood={moods?.[name] ?? 'calm'} talking={speaker === name} {...places[place]} />
    )
  }

  const shotsWithPlaces = shots.map(({ seconds, text, speaker }) => {
    const place = (Object.keys(places) as PlaceName[]).find((one) => cast[one] === speaker)
    return { seconds, text, speakerX: speaker && place ? middleOf(place) : 0 }
  })

  return (
    <ScenePlayer shots={shotsWithPlaces}>
      {(shot) => (
        <TeaRoom behind={draw('behind', shot)} left={draw('left', shot)} right={draw('right', shot)}>
          {Props && <Props shot={shot} />}
        </TeaRoom>
      )}
    </ScenePlayer>
  )
}
