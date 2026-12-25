import { useState, useCallback } from 'react'
import { useBodyScrollLock } from './useBodyScrollLock'

export function useMobileNav() {
  const [open, setOpen] = useState(false)

  useBodyScrollLock(open)

  const toggle = useCallback(() => {
    setOpen(prev => !prev)
  }, [])

  const close = useCallback(() => {
    setOpen(false)
  }, [])

  return { open, toggle, close }
}
