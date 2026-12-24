import { Lale } from '../../../cast/Lale'
import { Noxud } from '../../../cast/Noxud'
import { Samo } from '../../../cast/Samo'
import type { Mood } from '../../../cast/mood'
import { ScenePlayer } from '../../../components/ScenePlayer'
import { TeaGlass } from '../../../scenery/TeaGlass'
import { TeaRoom } from '../../../scenery/TeaRoom'
import { SugarCubes } from './SugarCubes'
import { shots } from './text'

const glasses = [-66, -14, 38, 90]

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
            <Lale x={-98} y={180} width={196} height={294} mood={laleMoods[shot]} talking={shot === 0 || shot === 4} />
          }
          left={
            <Noxud x={-200} y={272} width={156} height={184} mood={noxudMoods[shot]} talking={shot === 1 || shot === 5} fullCheeks={shot >= 4} />
          }
          right={
            <Samo x={56} y={244} width={142} height={213} mood={samoMoods[shot]} talking={shot === 2} />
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
            pileX={-142}
            mouth={shot >= 4 ? { x: -122, y: 372 } : undefined}
          />
        </TeaRoom>
      )}
    </ScenePlayer>
  )
}
