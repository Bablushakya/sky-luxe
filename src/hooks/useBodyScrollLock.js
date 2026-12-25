import { useEffect } from 'react'

// Reference-counted body scroll lock so overlapping overlays (e.g. closing the
// mobile menu while opening the inquiry modal) never prematurely unlock scroll.
let lockCount = 0
let previousOverflow = ''

export function useBodyScrollLock(locked) {
  useEffect(() => {
    if (!locked || typeof document === 'undefined') return

    if (lockCount === 0) {
      previousOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
    }
    lockCount += 1

    return () => {
      lockCount = Math.max(0, lockCount - 1)
      if (lockCount === 0) {
        document.body.style.overflow = previousOverflow
      }
    }
  }, [locked])
}
