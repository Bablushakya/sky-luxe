import { useState, useCallback, useEffect } from 'react'

export function useMobileNav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = open ? 'hidden' : ''
    }
    return () => {
      if (typeof document !== 'undefined') {
        document.body.style.overflow = ''
      }
    }
  }, [open])

  const toggle = useCallback(() => {
    setOpen(prev => !prev)
  }, [])

  const close = useCallback(() => {
    setOpen(false)
  }, [])

  return { open, toggle, close }
}
