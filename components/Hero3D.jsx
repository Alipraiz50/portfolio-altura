'use client';
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Sparkles, Float } from '@react-three/drei';

function ParticleField({ mouse }) {
  const mesh = useRef();

  useFrame((state) => {
    if (mesh.current) {
      // Increased rotation speed for more dynamism
      mesh.current.rotation.y += 0.002; 
      mesh.current.rotation.x += 0.001;
      
      const { x, y } = state.mouse;
      mesh.current.rotation.x += y * 0.01; // Increased mouse sensitivity
      mesh.current.rotation.y += x * 0.01;
    }
  });

  return (
    <group ref={mesh}>
      {/* INTENSE ORANGE PARTICLES */}
      <Sparkles 
        count={500} // Increased from 200
        scale={[25, 25, 25]} 
        size={6} // Slightly larger
        speed={1.2} // Faster
        opacity={1} 
        color="#ea580c"
      />
      {/* DENSE WHITE AMBIENT DUST */}
      <Sparkles 
        count={800} // Increased from 300
        scale={[35, 35, 35]} 
        size={2} 
        speed={0.6} // Faster
        opacity={0.6} 
        color="#ffffff"
      />
      <Stars radius={100} depth={50} count={5000} factor={5} saturation={0} fade speed={2} />
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 z-0 h-full w-full">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <Float speed={2.5} rotationIntensity={1} floatIntensity={1}>
          <ParticleField />
        </Float>
        <fog attach="fog" args={['#000000', 5, 30]} />
      </Canvas>
      
      {/* Darker Vignette for contrast */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#000000_120%)] opacity-90 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </div>
  );
}