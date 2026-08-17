import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export default function LineComponent() {
  const materialRef = useRef();
  const groupRef = useRef();
  const { viewport } = useThree();
  
  // M=4 perfectly matches the 4 sections of the webpage (400vh)
  const M = 4; 
  
  // Create a gentle, sweeping S-curve that acts as a guide line
  const curve = useMemo(() => {
    const points = [];
    const numPoints = 150; 
    
    const startY = viewport.height / 2;
    const totalY = viewport.height * M;
    
    for (let i = 0; i <= numPoints; i++) {
      const t = i / numPoints; 
      
      const y = startY - (t * totalY);
      
      // X-axis: A single majestic sine wave.
      // t=0 (center), t=0.25 (left), t=0.75 (right), t=1.0 (center)
      // This perfectly connects your Section 2 (Left text) to Section 3 (Right text).
      const x = -Math.sin(t * Math.PI * 2) * (viewport.width * 0.35);
              
      // Z-axis: Gentle undulating depth, strictly in the background (-10 to -6)
      const z = Math.cos(t * Math.PI * 4) * 2.0 - 8.0;
      
      points.push(new THREE.Vector3(x, y, z));
    }
    
    return new THREE.CatmullRomCurve3(points, false, 'centripetal', 0.5);
  }, [viewport.width, viewport.height]);

  const geometry = useMemo(() => {
    const radius = 0.08; 
    return new THREE.TubeGeometry(curve, 1024, radius, 16, false);
  }, [curve]);

  const uniforms = useMemo(() => ({
    u_scrollRatio: { value: 0.0 },
    u_time: { value: 0.0 },
    u_color1: { value: new THREE.Color('#00ccff') }, 
    u_color2: { value: new THREE.Color('#0022aa') }  
  }), []);

  const vertexShader = `
    varying vec2 vUv;
    varying vec3 vPosition;
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    uniform float u_time;
    
    void main() {
      vUv = uv;
      vPosition = position;
      
      vNormal = normalize(normalMatrix * normal);
      
      vec3 pos = position;
      pos.x += sin(pos.y * 1.5 + u_time * 1.0) * 0.05;
      pos.z += cos(pos.y * 1.5 + u_time * 1.0) * 0.05;
      
      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      vViewPosition = -mvPosition.xyz;
      
      gl_Position = projectionMatrix * mvPosition;
    }
  `;

  const fragmentShader = `
    varying vec2 vUv;
    varying vec3 vPosition;
    varying vec3 vNormal;
    varying vec3 vViewPosition;
    
    uniform float u_scrollRatio;
    uniform float u_time;
    uniform vec3 u_color1;
    uniform vec3 u_color2;
    
    void main() {
      float progress = vUv.x;
      
      float alpha = 1.0 - smoothstep(u_scrollRatio - 0.01, u_scrollRatio + 0.01, progress);
      if (alpha < 0.001) discard;
      
      vec3 normal = normalize(vNormal);
      vec3 viewDir = normalize(vViewPosition);
      float fresnel = clamp(dot(normal, viewDir), 0.0, 1.0);
      
      float coreIntensity = pow(fresnel, 3.0) * 0.5;
      
      // Z-Depth Fading (Mapped from -12 to -4)
      float zFade = smoothstep(-12.0, -4.0, vPosition.z); 
      float depthMultiplier = mix(0.1, 0.7, zFade); 
      
      vec3 edgeColor = mix(u_color2, u_color1, sin(progress * 10.0 - u_time) * 0.5 + 0.5);
      vec3 coreColor = vec3(0.7, 0.85, 1.0); 
      
      vec3 baseColor = mix(edgeColor, coreColor, coreIntensity);
      
      float leadingEdge = smoothstep(u_scrollRatio - 0.05, u_scrollRatio, progress);
      vec3 finalColor = (baseColor * depthMultiplier) + (vec3(0.2, 0.5, 1.0) * leadingEdge * 0.5);
      
      float glow = mix(0.3, 0.6, coreIntensity);
      
      gl_FragColor = vec4(finalColor, alpha * glow * 0.5);
    }
  `;

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.u_time.value = state.clock.elapsedTime;
      
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? scrollY / maxScroll : 0;
      
      materialRef.current.uniforms.u_scrollRatio.value = progress;
      
      if (groupRef.current) {
         const panDistance = (M - 1) * viewport.height;
         groupRef.current.position.y = progress * panDistance;
      }
    }
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry}>
        <shaderMaterial
          ref={materialRef}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent={true}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
