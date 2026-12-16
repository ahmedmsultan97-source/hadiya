import { useContext } from 'react'
import { UiContext } from './UiContextObject'

export function useUi() {
  const ctx = useContext(UiContext)
  if (!ctx) throw new Error('useUi must be used inside UiProvider')
  return ctx
}
