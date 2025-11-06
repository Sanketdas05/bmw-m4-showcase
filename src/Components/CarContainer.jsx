import { useGLTF } from '@react-three/drei'
import React, { memo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export const CarContainer = memo(({ mousePosition = { x: 0, y: 0 } }) => {
  const model = useGLTF('/bmw.glb')
  const ref = useRef()
  const baseY = -Math.PI / 2 // use Math.PI/2 or -Math.PI/2 depending on which side you want
  const maxTilt = 0.15

  React.useEffect(() => {
    if (ref.current) {
      ref.current.position.set(0, -2.5, 0)
      ref.current.scale.set(220, 220, 220)
      // No X/Z rotation
      ref.current.rotation.set(0, baseY, 0)
    }
  }, [model])

  useFrame(() => {
    if (!ref.current) return
    ref.current.rotation.x = 0 // force flat
    ref.current.rotation.z = 0 // force flat
    ref.current.rotation.y = baseY + mousePosition.x * maxTilt // subtle left/right only
  })

  return <primitive ref={ref} object={model.scene} />
}
)