import { useSyncExternalStore } from 'react'
import { readValue, writeValue } from './storage'

// Everything the site remembers about you.
export type Progress = {
  // Finished lessons, in the order you finished them.
  finished: string[]
  // Topics where kamran closed the case.
  stamps: string[]
  // Endings you have seen, in the order you saw them.
  endings: string[]
  lastEnding: string | null
  // Missed questions: how many times in a row you got one right since, and the day it returns.
  comeback: Record<string, { stage: number; day: number }>
  reactions: boolean
}

const empty: Progress = { finished: [], stamps: [], endings: [], lastEnding: null, comeback: {}, reactions: true }

// A missed question returns after 1 day, then after 3, then after 7.
const waitingDays = [1, 3, 7]

// The number of the day where you are. It goes up by 1 at midnight, also when the clocks change.
export function dayNumber(now: Date): number {
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86_400_000
}

export function missQuestion(progress: Progress, key: string, now: Date): Progress {
  const day = dayNumber(now) + waitingDays[0]
  return { ...progress, comeback: { ...progress.comeback, [key]: { stage: 0, day } } }
}

// Only counts for a question that is waiting for you today.
export function answerComeback(progress: Progress, key: string, now: Date): Progress {
  const waiting = progress.comeback[key]
  const today = dayNumber(now)
  if (!waiting || waiting.day > today) return progress

  const { [key]: _done, ...others } = progress.comeback
  const stage = waiting.stage + 1
  if (stage === waitingDays.length) return { ...progress, comeback: others }
  return { ...progress, comeback: { ...others, [key]: { stage, day: today + waitingDays[stage] } } }
}

// The missed questions that are waiting for you today.
export function dueQuestions(progress: Progress, now: Date): string[] {
  const today = dayNumber(now)
  return Object.keys(progress.comeback).filter((key) => progress.comeback[key].day <= today)
}

// Adds a name to a list, but only once.
export function addOnce(list: string[], name: string): string[] {
  return list.includes(name) ? list : [...list, name]
}

// ---- saving ----

const isTextList = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((one) => typeof one === 'string')

// Somebody could have changed the saved text, so every piece is checked before it is used.
export function parseProgress(text: string | null): Progress {
  let saved: Partial<Progress>
  try {
    saved = JSON.parse(text ?? '{}') ?? {}
  } catch {
    return empty
  }
  const comeback = Object.entries(saved.comeback ?? {}).filter(
    ([, one]) => waitingDays[one?.stage] !== undefined && Number.isInteger(one?.day),
  )
  return {
    finished: isTextList(saved.finished) ? saved.finished : [],
    stamps: isTextList(saved.stamps) ? saved.stamps : [],
    endings: isTextList(saved.endings) ? saved.endings : [],
    lastEnding: typeof saved.lastEnding === 'string' ? saved.lastEnding : null,
    comeback: Object.fromEntries(comeback),
    reactions: saved.reactions !== false,
  }
}

let current: Progress | null = null
const listeners = new Set<() => void>()

export function getProgress(): Progress {
  current ??= parseProgress(readValue('progress'))
  return current
}

export function changeProgress(change: (progress: Progress) => Progress): void {
  current = change(getProgress())
  writeValue('progress', JSON.stringify(current))
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  // Another tab changed something: read it again.
  const onStorage = () => {
    current = null
    listener()
  }
  listeners.add(listener)
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

// Gives the newest progress, and draws the component again whenever it changes.
export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, getProgress)
}

// For tests: forget what was read, so the next read starts from localStorage.
export function forgetProgress(): void {
  current = null
}

export function finishLesson(lessonId: string): void {
  changeProgress((progress) => ({ ...progress, finished: addOnce(progress.finished, lessonId) }))
}
