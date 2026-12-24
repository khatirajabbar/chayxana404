import type { Game } from '../../content/types'
import { BugGame } from './BugGame'
import './games.css'
import { OrderGame } from './OrderGame'
import { PairsGame } from './PairsGame'
import { PrintsGame } from './PrintsGame'
import { ServeGame } from './ServeGame'

export type GameProps<Kind extends Game> = {
  game: Kind
  // The same number always gives the same mix.
  seed: number
  onDone: () => void
}

// The mini-game of a lesson. The lesson brings the content, and `kind` chooses the game.
export function MiniGame({ game, ...props }: GameProps<Game>) {
  switch (game.kind) {
    case 'order':
      return <OrderGame game={game} {...props} />
    case 'bug':
      return <BugGame game={game} {...props} />
    case 'pairs':
      return <PairsGame game={game} {...props} />
    case 'prints':
      return <PrintsGame game={game} {...props} />
    case 'serve':
      return <ServeGame game={game} {...props} />
  }
}
