'use client'

import { useEffect, useState } from 'react'

/** Delay a value change until the user has stopped typing for `ms`. */
export function useDebounce<T>(value: T, ms = 220): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), ms)
    return () => clearTimeout(t)
  }, [value, ms])
  return debounced
}
