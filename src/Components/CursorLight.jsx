import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { lerp } from 'three/src/math/MathUtils'

export const CursorLight = ({ mousePosition }) => {
  const lightRef = useRef()

  useFrame(() => {
    if (!lightRef.current) return

    // Map cursor position to light position
    const targetX = mousePosition.x * 7
    const targetY = mousePosition.y * 4

    // Light smoothly follows cursor
    lightRef.current.position.x = lerp(lightRef.current.position.x, targetX, 0.1)
    lightRef.current.position.y = lerp(lightRef.current.position.y, targetY, 0.1)
  })

  return (
    <pointLight
      ref={lightRef}
      position={[0, 0, 5]}  // initial position
      intensity={1.5}
      distance={15}
      decay={2}
      color="#ffffff"
    />
  )
}
