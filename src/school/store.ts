'use client'
import { useSyncExternalStore } from 'react'
import type { Discipline } from './data'

/** Выбранная дисциплина (лыжи/сноуборд): общая для шапки, нижней панели и главной. */
let value: Discipline = 'board'
const subs = new Set<() => void>()

export function setDiscipline(next: Discipline) {
  if (next === value) return
  value = next
  subs.forEach((f) => f())
}

export function useDiscipline(): Discipline {
  return useSyncExternalStore(
    (f) => {
      subs.add(f)
      return () => subs.delete(f)
    },
    () => value,
    () => 'board',
  )
}
