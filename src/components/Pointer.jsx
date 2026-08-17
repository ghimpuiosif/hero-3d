import React, { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { RigidBody, BallCollider } from '@react-three/rapier';
import * as THREE from 'three';

class SecondOrderDynamics {
  constructor(f, z, r, initialPosition) {
    this.xp = initialPosition.clone();
    this.y = initialPosition.clone();
    this.yd = new THREE.Vector3();
    
    // Compute constants
    this.k1 = z / (Math.PI * f);
    this.k2 = 1 / ((2 * Math.PI * f) * (2 * Math.PI * f));
    this.k3 = r * z / (2 * Math.PI * f);
  }

  update(T, x, xd = null) {
    if (T <= 0) return this.y;
    
    if (xd === null) {
      xd = new THREE.Vector3().subVectors(x, this.xp).divideScalar(T);
      this.xp.copy(x);
    }
    
    this.y.addScaledVector(this.yd, T);
    
    const k2_stable = Math.max(this.k2, 1.1 * (T * T / 4 + T * this.k1 / 2));
    
    const acc = new THREE.Vector3()
      .copy(x)
      .addScaledVector(xd, this.k3)
      .sub(this.y)
      .sub(this.yd.clone().multiplyScalar(this.k1))
      .divideScalar(k2_stable);

    this.yd.addScaledVector(acc, T);
    return this.y;
  }
}

export default function Pointer({ f = 2.0, z = 0.8, r = 0.5 }) {
  const ref = useRef();
  const { viewport, mouse } = useThree();
  
  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const dynamics = useMemo(() => new SecondOrderDynamics(f, z, r, new THREE.Vector3()), [f, z, r]);

  useFrame((state, delta) => {
    if (ref.current) {
      // Map normalized mouse to world coords
      targetPos.set((mouse.x * viewport.width) / 2, (mouse.y * viewport.height) / 2, 0);
      
      // Prevent extreme deltas from pausing or lagging
      const dt = Math.min(delta, 0.1); 
      
      // Update dynamics
      const newPos = dynamics.update(dt, targetPos);
      
      ref.current.setNextKinematicTranslation(newPos);
    }
  });

  return (
    <RigidBody position={[0, 0, 0]} type="kinematicPosition" colliders={false} ref={ref}>
      <BallCollider args={[1.5]} />
    </RigidBody>
  );
}
