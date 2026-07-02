import { useRef, useState, useMemo, Suspense } from 'react';
import { Canvas, useFrame, type ThreeEvent } from '@react-three/fiber';
import { ContactShadows, Float } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import { THALI_ITEMS, type ThaliItem } from '../../data/thaliItems';
import FoodPopup from './FoodPopup';

interface Props { spinClicks: number; isDark: boolean; }

/* ─── one food well (katori) placed around the plate ─── */
function FoodWell({ item, onHover }: { item: ThaliItem; onHover: (i: ThaliItem | null) => void }) {
  const ref = useRef<THREE.Group>(null);
  const [hov, setHov] = useState(false);

  const rad = (item.angleDeg * Math.PI) / 180;
  const r   = item.radiusFactor * 1.52;
  const x   = Math.sin(rad) * r;
  const z   = -Math.cos(rad) * r;

  useFrame((_, dt) => {
    if (!ref.current) return;
    const target = [x, hov ? 0.13 : 0.07, z] as const;
    ref.current.position.x += (target[0] - ref.current.position.x) * Math.min(1, dt * 10);
    ref.current.position.y += (target[1] - ref.current.position.y) * Math.min(1, dt * 10);
    ref.current.position.z += (target[2] - ref.current.position.z) * Math.min(1, dt * 10);
    const s = hov ? 1.22 : 1.0;
    ref.current.scale.setScalar(ref.current.scale.x + (s - ref.current.scale.x) * Math.min(1, dt * 10));
  });

  const geo = useMemo(() => {
    switch (item.geoType) {
      case 'sphere':    return <sphereGeometry    args={[0.155, 28, 28]} />;
      case 'ellipsoid': return <sphereGeometry    args={[0.17,  24, 16]} />;
      case 'disk':      return <cylinderGeometry  args={[0.30, 0.30, 0.032, 36]} />;
      case 'mound':     return <coneGeometry      args={[0.21, 0.13, 22]} />;
      case 'tiny':      return <sphereGeometry    args={[0.065, 16, 16]} />;
      default:          return <sphereGeometry    args={[0.155, 28, 28]} />;
    }
  }, [item.geoType]);

  return (
    <group ref={ref} position={[x, 0.07, z]}
      onPointerOver={(e: ThreeEvent<PointerEvent>) => { e.stopPropagation(); setHov(true);  document.body.style.cursor = 'pointer'; onHover(item); }}
      onPointerOut={()  => {                            setHov(false); document.body.style.cursor = 'auto';    onHover(null); }}
    >
      {/* steel katori dish */}
      <mesh receiveShadow position={[0, -0.052, 0]}>
        <cylinderGeometry args={[0.37, 0.33, 0.088, 36]} />
        <meshStandardMaterial color="#c9cbce" metalness={0.88} roughness={0.22} />
      </mesh>
      {/* the food */}
      <mesh castShadow position={[0, 0.018, 0]}>
        {geo}
        <meshStandardMaterial
          color={item.color} roughness={0.52} metalness={0.04}
          emissive={item.color}
          emissiveIntensity={hov ? 0.28 : 0.0}
        />
      </mesh>
    </group>
  );
}

/* ─── plate + all wells, rotating together ─── */
function ThaliMesh({ spinClicks, onHover }: { spinClicks: number; onHover: (i: ThaliItem | null) => void }) {
  const grp = useRef<THREE.Group>(null);
  const rot  = useRef(0);
  const cur  = useRef(1.0);
  const tgt  = useRef(1.0);
  const tmr  = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prev = useRef(0);

  if (spinClicks !== prev.current) {
    prev.current = spinClicks;
    tgt.current  = Math.min(spinClicks, 3) * 5.0;
    if (!tmr.current) tmr.current = setTimeout(() => { tgt.current = 1.0; tmr.current = null; }, 1200);
  }

  useFrame((_, dt) => {
    const lerp = tgt.current > 1.0 ? dt * 5.0 : dt * 1.5;
    cur.current += (tgt.current - cur.current) * lerp;
    rot.current += cur.current * dt * 0.62;
    if (grp.current) grp.current.rotation.y = rot.current;
  });

  return (
    <group ref={grp}>
      {/* main plate body */}
      <mesh receiveShadow castShadow>
        <cylinderGeometry args={[1.88, 1.80, 0.092, 72]} />
        <meshStandardMaterial color="#dcdfe2" metalness={0.92} roughness={0.16} />
      </mesh>
      {/* outer rim torus */}
      <mesh position={[0, 0.048, 0]}>
        <torusGeometry args={[1.83, 0.026, 18, 72]} />
        <meshStandardMaterial color="#b6b9bc" metalness={0.96} roughness={0.13} />
      </mesh>
      {/* inner rim torus */}
      <mesh position={[0, 0.048, 0]}>
        <torusGeometry args={[1.55, 0.010, 12, 72]} />
        <meshStandardMaterial color="#c2c5c8" metalness={0.94} roughness={0.14} />
      </mesh>
      {/* center circle */}
      <mesh position={[0, 0.050, 0]}>
        <cylinderGeometry args={[0.48, 0.44, 0.018, 52]} />
        <meshStandardMaterial color="#c8cacf" metalness={0.91} roughness={0.19} />
      </mesh>

      {THALI_ITEMS.map(item => <FoodWell key={item.id} item={item} onHover={onHover} />)}
    </group>
  );
}

function Scene({ spinClicks, isDark, onHover }:
  { spinClicks: number; isDark: boolean; onHover: (i: ThaliItem | null) => void }) {
  return (
    <>
      <ambientLight intensity={isDark ? 0.38 : 0.58} />
      <directionalLight position={[3, 5.5, 2.5]} intensity={isDark ? 1.15 : 1.5}
        castShadow shadow-mapSize={[2048, 2048]} />
      <pointLight position={[-3, 2, -2]} intensity={isDark ? 0.65 : 0.28} color="#E05A1F" />
      <pointLight position={[0, 3, 3]}   intensity={isDark ? 0.30 : 0.15} color="#D4933A" />

      <Float speed={1.3} rotationIntensity={0.055} floatIntensity={0.48}>
        <group rotation={[0.40, 0, 0]} position={[0, -0.28, 0]}>
          <ThaliMesh spinClicks={spinClicks} onHover={onHover} />
        </group>
      </Float>

      <ContactShadows position={[0, -0.97, 0]}
        opacity={isDark ? 0.52 : 0.28} scale={7} blur={2.6} far={2.2} />

      {isDark && (
        <EffectComposer>
          <Bloom intensity={0.38} luminanceThreshold={0.38} luminanceSmoothing={0.9} mipmapBlur />
        </EffectComposer>
      )}
    </>
  );
}

export default function ThaliScene({ spinClicks, isDark }: Props) {
  const [hovItem, setHovItem] = useState<ThaliItem | null>(null);

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      {/* ember glow backdrop */}
      <div style={{
        position: 'absolute', inset: 0, borderRadius: '50%',
        background: isDark
          ? 'radial-gradient(circle, rgba(224,90,31,0.18) 0%, transparent 62%)'
          : 'radial-gradient(circle, rgba(224,90,31,0.08) 0%, transparent 62%)',
        filter: 'blur(42px)', pointerEvents: 'none',
      }} />

      <Canvas shadows
        camera={{ position: [0, 1.7, 4.4], fov: 36 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.75]}
        style={{ width: '100%', height: '100%', position: 'relative', zIndex: 1 }}
      >
        <Suspense fallback={null}>
          <Scene spinClicks={spinClicks} isDark={isDark} onHover={setHovItem} />
        </Suspense>
      </Canvas>

      {/* FoodPopup — shown below the canvas */}
      <div style={{
        position: 'absolute', bottom: '4%', left: '50%',
        transform: 'translateX(-50%)', zIndex: 30, pointerEvents: 'none',
        minHeight: 100,
      }}>
        {hovItem && <FoodPopup item={hovItem} isDark={isDark} />}
      </div>
    </div>
  );
}
