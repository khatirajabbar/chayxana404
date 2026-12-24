import { Actor } from '../../../cast/Actor'
import type { Mood } from '../../../cast/mood'
import { ScenePlayer } from '../../../components/ScenePlayer'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { TeaRoom } from '../../../scenery/TeaRoom'
import { SugarCubes } from './SugarCubes'
import { shots } from './text'

const glasses = [-74, -28, 18, 64]

// One mood per shot.
const laleMoods: Mood[] = ['happy', 'calm', 'calm', 'calm', 'smug', 'shocked']
const noxudMoods: Mood[] = ['calm', 'smug', 'shocked', 'calm', 'smug', 'happy']
const samoMoods: Mood[] = ['calm', 'calm', 'smug', 'calm', 'calm', 'shocked']

// noxud has to share 11 sugar cubes between 4 glasses. 3 are left, and then they are not.
export function OpeningScene() {
  return (
    <ScenePlayer shots={shots}>
      {(shot) => (
        <TeaRoom
          behind={
            <Actor name="lale" x={0} y={500} scale={0.85} mood={laleMoods[shot]} talking={shot === 0 || shot === 4} />
          }
          left={
            <Actor name="noxud" x={-126} y={462} scale={0.95} flip mood={noxudMoods[shot]} talking={shot === 1 || shot === 5} fullCheeks={shot >= 4} />
          }
          right={
            <Actor name="samo" x={126} y={462} scale={0.6} mood={samoMoods[shot]} talking={shot === 2} />
          }
        >
          {glasses.map((x) => (
            <TeaGlass key={x} x={x} y={497} />
          ))}
          <SugarCubes
            total={11}
            glasses={glasses}
            perGlass={shot >= 3 ? 2 : 0}
            y={497}
            glassHeight={52}
            pileX={-146}
            mouth={shot >= 4 ? { x: -120, y: 385 } : undefined}
          />
        </TeaRoom>
      )}
    </ScenePlayer>
  )
}
