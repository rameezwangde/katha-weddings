import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

/* ── Floating Distortion Blob ────────────────────────────── */
function DistortBlob() {
  const meshRef = useRef();
  const { pointer } = useThree();

  useFrame((state) => {
    if (!meshRef.current) return;
    // Follow mouse with smooth damping
    meshRef.current.rotation.x = THREE.MathUtils.lerp(
      meshRef.current.rotation.x,
      pointer.y * 0.3,
      0.05
    );
    meshRef.current.rotation.y = THREE.MathUtils.lerp(
      meshRef.current.rotation.y,
      pointer.x * 0.3,
      0.05
    );
    // Subtle breathing scale
    const t = state.clock.getElapsedTime();
    meshRef.current.scale.setScalar(1 + Math.sin(t * 0.5) * 0.04);
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={meshRef} scale={2.2}>
        <icosahedronGeometry args={[1, 64]} />
        <MeshDistortMaterial
          color="#c9a96e"
          roughness={0.15}
          metalness={0.9}
          distort={0.35}
          speed={2}
          transparent
          opacity={0.7}
        />
      </mesh>
    </Float>
  );
}

/* ── Particle Field ──────────────────────────────────────── */
function ParticleField() {
  const pointsRef = useRef();
  const { pointer } = useThree();

  const particleCount = 800;

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const siz = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
      siz[i] = Math.random() * 2 + 0.5;
    }
    return [pos, siz];
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();

    // Rotate entire field slowly
    pointsRef.current.rotation.y = t * 0.03 + pointer.x * 0.1;
    pointsRef.current.rotation.x = t * 0.02 + pointer.y * 0.1;

    // Animate individual particles
    const posArray = pointsRef.current.geometry.attributes.position.array;
    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      posArray[i3 + 1] += Math.sin(t + i * 0.1) * 0.001;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={particleCount}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#c9a96e"
        size={0.02}
        transparent
        opacity={0.4}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* ── Ring Geometry ────────────────────────────────────────── */
function FloatingRings() {
  const ring1Ref = useRef();
  const ring2Ref = useRef();
  const { pointer } = useThree();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.2 + pointer.y * 0.3;
      ring1Ref.current.rotation.z = t * 0.15;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = t * 0.25 + pointer.x * 0.3;
      ring2Ref.current.rotation.x = t * 0.1;
    }
  });

  return (
    <>
      <mesh ref={ring1Ref} position={[0, 0, 0]}>
        <torusGeometry args={[3, 0.02, 16, 100]} />
        <meshStandardMaterial
          color="#c9a96e"
          transparent
          opacity={0.25}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      <mesh ref={ring2Ref} position={[0, 0, 0]}>
        <torusGeometry args={[3.5, 0.015, 16, 100]} />
        <meshStandardMaterial
          color="#e0c98f"
          transparent
          opacity={0.15}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </>
  );
}

/* ── Main Scene ──────────────────────────────────────────── */
export default function ThreeHoverScene() {
  return (
    <section className="three-scene" id="three-scene">
      <div className="three-scene__canvas">
        <Canvas
          camera={{ position: [0, 0, 6], fov: 50 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          <ambientLight intensity={0.3} />
          <directionalLight position={[5, 5, 5]} intensity={0.8} />
          <pointLight position={[-5, -5, 5]} intensity={0.4} color="#c9a96e" />
          <pointLight position={[5, -5, -5]} intensity={0.3} color="#e0c98f" />

          <DistortBlob />
          <ParticleField />
          <FloatingRings />
        </Canvas>
      </div>

      <div className="three-scene__content">
        <span className="label-text">Interactive Experience</span>
        <h2>
          Move Your Mouse to <em className="accent-text">Explore</em>
        </h2>
        <p>
          Just as every celebration responds to the energy of its guests, our
          designs are living, breathing creations that evolve with every
          moment.
        </p>
        <button
          className="magnetic-btn"
          onClick={() => {
            const el = document.querySelector('#contact');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          Start Planning
        </button>
      </div>
    </section>
  );
}
