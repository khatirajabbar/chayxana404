import type { Answer } from '../content/questions'
import { readValue, writeValue } from './storage'

export const classModeMinutes = 15

// A quiz in class mode. It is saved after every answer, so a refresh changes nothing.
export type ClassSession = {
  // Decides the questions and the order of the options.
  seed: number
  // The moment it started, in milliseconds. The timer counts from here.
  startedAt: number
  answers: Record<string, Answer>
  isOver: boolean
}

export function startSession(now: Date): ClassSession {
  return { seed: now.getTime() % 1_000_000, startedAt: now.getTime(), answers: {}, isOver: false }
}

export function secondsLeft(session: ClassSession, now: Date): number {
  const passed = Math.floor((now.getTime() - session.startedAt) / 1000)
  return Math.min(Math.max(classModeMinutes * 60 - passed, 0), classModeMinutes * 60)
}

export function readSession(name: string): ClassSession | null {
  try {
    const saved = JSON.parse(readValue('class:' + name) ?? 'null')
    const isFine =
      Number.isInteger(saved?.seed) && Number.isInteger(saved?.startedAt) &&
      typeof saved.answers === 'object' && saved.answers !== null
    return isFine ? saved : null
  } catch {
    return null
  }
}

export function writeSession(name: string, session: ClassSession | null): void {
  writeValue('class:' + name, JSON.stringify(session))
}
