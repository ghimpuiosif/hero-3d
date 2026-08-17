import React, { useMemo } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Environment, ContactShadows } from '@react-three/drei';
import { Physics, RigidBody } from '@react-three/rapier';
import Pointer from './Pointer';
import Balloon from './Balloon';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export const sceneState = {
  attractorY: 0
};

function SceneAnimator() {
  useGSAP(() => {
    gsap.to(sceneState, {
      attractorY: 8,
      ease: 'none',
      scrollTrigger: {
        trigger: '#about',
        start: 'top bottom',
        end: 'top top',
        scrub: true,
      }
    });
  });
  return null;
}

// Invisible walls to keep objects in view
function Boundaries() {
  const { viewport } = useThree();
  const width = viewport.width;
  const height = viewport.height;
  const thickness = 2;

  return (
    <>
      {/* Top */}
      <RigidBody type="fixed" position={[0, height / 2 + thickness / 2, 0]}>
        <mesh visible={false}>
          <boxGeometry args={[width * 2, thickness, 10]} />
        </mesh>
      </RigidBody>
      {/* Bottom */}
      <RigidBody type="fixed" position={[0, -height / 2 - thickness / 2, 0]}>
        <mesh visible={false}>
          <boxGeometry args={[width * 2, thickness, 10]} />
        </mesh>
      </RigidBody>
      {/* Left */}
      <RigidBody type="fixed" position={[-width / 2 - thickness / 2, 0, 0]}>
        <mesh visible={false}>
          <boxGeometry args={[thickness, height * 2, 10]} />
        </mesh>
      </RigidBody>
      {/* Right */}
      <RigidBody type="fixed" position={[width / 2 + thickness / 2, 0, 0]}>
        <mesh visible={false}>
          <boxGeometry args={[thickness, height * 2, 10]} />
        </mesh>
      </RigidBody>
      {/* Back and Front */}
      <RigidBody type="fixed" position={[0, 0, -4]}>
        <mesh visible={false}>
          <boxGeometry args={[width * 2, height * 2, thickness]} />
        </mesh>
      </RigidBody>
      <RigidBody type="fixed" position={[0, 0, 4]}>
        <mesh visible={false}>
          <boxGeometry args={[width * 2, height * 2, thickness]} />
        </mesh>
      </RigidBody>
    </>
  );
}

// The cluster of balloons
function Balloons({ count = 20 }) {
  const initialPositions = useMemo(() => {
    return Array.from({ length: count }, () => [
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 5
    ]);
  }, [count]);

  return (
    <>
      {initialPositions.map((pos, i) => (
        <Balloon key={i} initialPosition={pos} />
      ))}
    </>
  );
}

export default function CanvasComponent() {
  return (
    <Canvas
      camera={{ position: [0, 0, 15], fov: 35 }}
      dpr={[1, 2]}
    >
      <SceneAnimator />
      <color attach="background" args={['#0f172a']} /> {/* Tailwind slate-900 */}
      
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
      
      {/* Physics World */}
      <Physics gravity={[0, 0, 0]} timeStep="vary">
        {/* Second Order Dynamics Pointer parameters exposed here */}
        <Pointer f={2.0} z={0.8} r={0.5} />
        <Balloons count={25} />
        <Boundaries />
      </Physics>

      {/* Environment for reflections */}
      <Environment preset="city" />
      
      <ContactShadows position={[0, -5, 0]} opacity={0.4} scale={40} blur={2} far={10} />
    </Canvas>
  );
}
