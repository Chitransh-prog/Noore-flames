'use client'

import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import type { Tier } from '@/lib/hooks/use-device-tier'

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uScroll;
  attribute float aScale;
  attribute float aSpeed;
  attribute float aPhase;
  varying float vAlpha;
  varying float vHeat;

  void main() {
    vec3 p = position;

    // rise, loop back to the bottom when past the top
    float life = mod(uTime * aSpeed + aPhase, 1.0);
    p.y += life * 14.0 - 7.0;

    // lateral drift — two sines so it never looks periodic
    p.x += sin(uTime * 0.35 * aSpeed + aPhase * 8.0) * 0.55;
    p.x += sin(uTime * 0.9 + aPhase * 3.0) * 0.12;
    p.z += cos(uTime * 0.28 * aSpeed + aPhase * 5.0) * 0.4;

    // parallax against page scroll
    p.y -= uScroll * 2.4;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aScale * uPixelRatio * (26.0 / -mv.z);

    // fade in at birth, out at death
    vAlpha = smoothstep(0.0, 0.12, life) * (1.0 - smoothstep(0.55, 1.0, life));
    vHeat = 1.0 - life;
  }
`

const fragment = /* glsl */ `
  varying float vAlpha;
  varying float vHeat;

  void main() {
    // soft round sprite, no texture fetch
    float d = distance(gl_PointCoord, vec2(0.5));
    if (d > 0.5) discard;
    float core = 1.0 - smoothstep(0.0, 0.5, d);

    // cools from gold-white to deep amber as it rises
    vec3 hot  = vec3(1.0, 0.90, 0.62);
    vec3 cool = vec3(0.78, 0.55, 0.16);
    vec3 col = mix(cool, hot, vHeat * vHeat);

    gl_FragColor = vec4(col, core * core * vAlpha * 0.9);
  }
`

export default function EmberField({
  tier,
  reduced,
  scroll,
}: {
  tier: Tier
  reduced?: boolean
  scroll?: { get: () => number }
}) {
  const points = useRef<THREE.Points>(null)
  const { viewport } = useThree()

  const count = reduced ? 0 : tier === 'high' ? 1400 : 500

  const { positions, scales, speeds, phases } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const scales = new Float32Array(count)
    const speeds = new Float32Array(count)
    const phases = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16
      positions[i * 3 + 1] = 0
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1
      // a few large embers, many small — power curve keeps it from looking uniform
      scales[i] = Math.pow(Math.random(), 2.6) * 22 + 2
      speeds[i] = 0.035 + Math.random() * 0.075
      phases[i] = Math.random()
    }
    return { positions, scales, speeds, phases }
  }, [count])

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPixelRatio: { value: 1 },
      uScroll: { value: 0 },
    }),
    [],
  )

  useFrame((state, delta) => {
    uniforms.uTime.value += Math.min(delta, 0.1)
    uniforms.uPixelRatio.value = Math.min(state.gl.getPixelRatio(), 2)
    if (scroll) uniforms.uScroll.value = scroll.get()
  })

  if (count === 0) return null

  return (
    <points ref={points} frustumCulled={false} scale={[viewport.width / 10, 1, 1]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aSpeed" args={[speeds, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
      </bufferGeometry>
      <shaderMaterial
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
