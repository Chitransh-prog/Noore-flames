'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import LocalCanvas from '@/components/three/local-canvas'
import PerfumeFlacon from '@/components/three/models/perfume-flacon'
import CandleJar from '@/components/three/models/candle-jar'
import AttarVial from '@/components/three/models/attar-vial'

export default function Debug3D() {
  return (
    <div className="space-y-10 px-6 py-32">
      <div>
        <h2 className="mb-2 text-xl">1. Raw canvas, plain material (no drei, no transmission)</h2>
        <p className="mb-2 text-sm text-smoke">
          Orange cube = WebGL works. Blank = WebGL/R3F is the problem.
        </p>
        <div className="h-72 w-full border border-gold/30 bg-parchment">
          <Canvas camera={{ position: [0, 0, 4] }}>
            <ambientLight intensity={1} />
            <directionalLight position={[3, 3, 3]} intensity={2} />
            <mesh rotation={[0.5, 0.5, 0]}>
              <boxGeometry args={[1.6, 1.6, 1.6]} />
              <meshStandardMaterial color="orange" />
            </mesh>
          </Canvas>
        </div>
      </div>

      <div>
        <h2 className="mb-2 text-xl">2. LocalCanvas wrapper, same cube</h2>
        <p className="mb-2 text-sm text-smoke">
          Blank here but cube above = LocalCanvas (tier gate / IntersectionObserver / sizing).
        </p>
        <LocalCanvas className="h-72 w-full border border-gold/30 bg-parchment" cameraZ={4}>
          <mesh rotation={[0.5, 0.5, 0]}>
            <boxGeometry args={[1.6, 1.6, 1.6]} />
            <meshStandardMaterial color="teal" />
          </mesh>
        </LocalCanvas>
      </div>

      <div>
        <h2 className="mb-2 text-xl">3. Flacon (transmission material)</h2>
        <p className="mb-2 text-sm text-smoke">
          Blank here but cube in #2 = the glass material or the lathe geometry.
        </p>
        <div className="h-96 w-full border border-gold/30 bg-parchment">
          <Canvas camera={{ position: [0, 0, 4] }}>
            <ambientLight intensity={0.6} />
            <spotLight position={[4, 6, 4]} intensity={2} />
            <PerfumeFlacon tier="high" />
            <Environment preset="studio" />
            <OrbitControls />
          </Canvas>
        </div>
      </div>

      <div>
        <h2 className="mb-2 text-xl">4. Flacon on LOW tier (no transmission)</h2>
        <div className="h-96 w-full border border-gold/30 bg-parchment">
          <Canvas camera={{ position: [0, 0, 4] }}>
            <ambientLight intensity={0.6} />
            <spotLight position={[4, 6, 4]} intensity={2} />
            <PerfumeFlacon tier="low" />
            <Environment preset="studio" />
            <OrbitControls />
          </Canvas>
        </div>
      </div>

      <div>
        <h2 className="mb-2 text-xl">5. Candle jar</h2>
        <div className="h-96 w-full border border-gold/30 bg-parchment">
          <Canvas camera={{ position: [0, 0, 4.6] }}>
            <ambientLight intensity={0.6} />
            <spotLight position={[4, 6, 4]} intensity={2} />
            <CandleJar tier="high" quote="Some memories don't fade." />
            <Environment preset="apartment" />
            <OrbitControls />
          </Canvas>
        </div>
      </div>

      <div>
        <h2 className="mb-2 text-xl">6. Attar vial</h2>
        <div className="h-96 w-full border border-gold/30 bg-parchment">
          <Canvas camera={{ position: [0, 0, 3.4] }}>
            <ambientLight intensity={0.6} />
            <spotLight position={[4, 6, 4]} intensity={2} />
            <AttarVial tier="high" />
            <Environment preset="studio" />
            <OrbitControls />
          </Canvas>
        </div>
      </div>
    </div>
  )
}
