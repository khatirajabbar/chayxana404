import type { ComponentType } from 'react'
import { Dolma } from './Dolma'
import { Kamran } from './Kamran'
import { Lale } from './Lale'
import type { CastProps, CharacterName } from './mood'
import { Nergiz } from './Nergiz'
import { Noxud } from './Noxud'
import { Samo } from './Samo'
import { Xezri } from './Xezri'
import './cast.css'

const drawings: Record<CharacterName, ComponentType<CastProps>> = {
  lale: Lale, kamran: Kamran, xezri: Xezri, nergiz: Nergiz, noxud: Noxud, dolma: Dolma, samo: Samo,
}

// Any character, by name.
export function Character({ name, ...props }: CastProps & { name: CharacterName }) {
  const Drawing = drawings[name]
  return <Drawing {...props} />
}
