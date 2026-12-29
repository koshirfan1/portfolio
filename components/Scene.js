'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';

// Videos ke upar halke particles aur ahista camera movement.
function Dust() {
  const dust = useRef();
  const points = useMemo(() => Float32Array.from({ length: 1800 }, () => (Math.random() - 0.5) * 16), []);
  useFrame(({ camera, clock }, delta) => {
    dust.current.rotation.y += delta * 0.025;
    camera.position.x = Math.sin(clock.elapsedTime * 0.15) * 0.8;
    camera.lookAt(0, 0, 0);
  });
  return (
    <points ref={dust}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[points, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.022} color="#dfe7f5" transparent opacity={0.6} />
    </points>
  );
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, 1.5]}>
      <Dust />
    </Canvas>
  );
}
