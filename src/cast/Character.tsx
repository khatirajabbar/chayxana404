import type { ComponentType } from 'react'
import { Lale } from './Lale'
import type { CastProps, CharacterName } from './mood'
import { Noxud } from './Noxud'
import { Samo } from './Samo'

const drawings: Record<CharacterName, ComponentType<CastProps>> = {
  lale: Lale, kamran: Lale, xezri: Lale, nergiz: Lale, noxud: Noxud, dolma: Noxud, samo: Samo,
}

// Any character, by name.
export function Character({ name, ...props }: CastProps & { name: CharacterName }) {
  const Drawing = drawings[name]
  return <Drawing {...props} />
}
