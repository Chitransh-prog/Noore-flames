'use client'

import { forwardRef } from 'react'
import { View } from '@react-three/drei'
import { cn } from '@/lib/utils'

/**
 * A DOM box that a slice of the shared canvas is projected into.
 * drei culls views outside the viewport, so offscreen scenes cost nothing.
 */
const ViewSlot = forwardRef<HTMLDivElement, { children: React.ReactNode; className?: string }>(
  function ViewSlot({ children, className }, ref) {
    return (
      <div ref={ref} className={cn('relative', className)}>
        <View track={ref as React.MutableRefObject<HTMLElement>}>{children}</View>
      </div>
    )
  },
)

export default ViewSlot
