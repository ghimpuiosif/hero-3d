import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody } from '@react-three/rapier';
import { MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { sceneState } from './CanvasComponent';

export default function Balloon({ initialPosition }) {
  const ref = useRef();
  const vec = new THREE.Vector3();

  useFrame(() => {
    if (ref.current) {
      const t = ref.current.translation();
      // Calculate attractor force pulling the sphere to the center with a GSAP-animated Y offset
      vec.set(-t.x, sceneState.attractorY - t.y, -t.z).normalize().multiplyScalar(0.3);
      ref.current.applyImpulse(vec, true);
    }
  });

  return (
    <RigidBody 
      ref={ref} 
      position={initialPosition}
      colliders="ball" 
      linearDamping={2} 
      angularDamping={2}
      restitution={0.8}
      friction={0.1}
    >
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[0.8, 64, 64]} />
        <MeshTransmissionMaterial
          backside={false}
          transmission={1}
          roughness={0.05}
          ior={1.5}
          thickness={1.5}
          attenuationDistance={0.5}
          attenuationColor="#ffffff"
          chromaticAberration={0.06}
          envMapIntensity={2}
          clearcoat={1}
          color="#e0f2fe"
        />
      </mesh>
    </RigidBody>
  );
}
