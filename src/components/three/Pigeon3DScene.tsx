"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import WebGLCanvasBoundary from "./WebGLCanvasBoundary";

interface PigeonModelProps {
  mode: "hero" | "dispatch" | "arrival";
  themeColor: string;
  envelopeBg: string;
}

function CloudCluster({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.x =
      position[0] + Math.sin(state.clock.elapsedTime * 0.4 + position[1]) * 0.25;
  });

  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.45, 18, 18]} />
        <meshStandardMaterial color="#ffffff" roughness={0.95} />
      </mesh>
      <mesh position={[-0.38, -0.08, 0.05]}>
        <sphereGeometry args={[0.32, 16, 16]} />
        <meshStandardMaterial color="#fbfaf8" roughness={0.95} />
      </mesh>
      <mesh position={[0.4, -0.06, -0.04]}>
        <sphereGeometry args={[0.34, 16, 16]} />
        <meshStandardMaterial color="#fbfaf8" roughness={0.95} />
      </mesh>
    </group>
  );
}

function ArticulatedPigeon({
  mode,
  themeColor,
  envelopeBg,
}: PigeonModelProps) {
  const rootRef = useRef<THREE.Group>(null);
  const leftWingRef = useRef<THREE.Group>(null);
  const rightWingRef = useRef<THREE.Group>(null);
  const envelopeRef = useRef<THREE.Group>(null);
  const scarfTailRef = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);

  useFrame((state, delta) => {
    elapsedRef.current += delta;
    const t = state.clock.elapsedTime;
    const flapSpeed = mode === "hero" ? 6.5 : 9.5;
    const flapAngle = Math.sin(t * flapSpeed) * 0.58;

    if (leftWingRef.current) {
      leftWingRef.current.rotation.z = flapAngle + 0.18;
    }
    if (rightWingRef.current) {
      rightWingRef.current.rotation.z = -flapAngle - 0.18;
    }

    if (envelopeRef.current) {
      envelopeRef.current.rotation.z = Math.sin(t * 3.2) * 0.11;
      envelopeRef.current.rotation.x = Math.cos(t * 2.6) * 0.08;
    }

    if (scarfTailRef.current) {
      scarfTailRef.current.rotation.z = -0.35 + Math.sin(t * 8) * 0.15;
    }

    if (rootRef.current) {
      if (mode === "hero") {
        rootRef.current.position.y = Math.sin(t * 1.8) * 0.12;
        rootRef.current.rotation.y = -0.45 + Math.sin(t * 0.7) * 0.16;
      } else if (mode === "arrival") {
        const p = Math.min(1, elapsedRef.current / 1.85);
        const ease = 1 - Math.pow(1 - p, 3);
        rootRef.current.position.x = THREE.MathUtils.lerp(-4.5, 0, ease);
        rootRef.current.position.y =
          THREE.MathUtils.lerp(2.2, 0, ease) + Math.sin(t * 2.5) * 0.08;
        rootRef.current.rotation.y = THREE.MathUtils.lerp(-0.2, -0.4, ease);
      } else if (mode === "dispatch") {
        const p = Math.min(1, elapsedRef.current / 2.2);
        const ease = p * p;
        rootRef.current.position.x = THREE.MathUtils.lerp(-0.4, 5.2, ease);
        rootRef.current.position.y = THREE.MathUtils.lerp(-0.1, 2.7, ease);
        rootRef.current.rotation.z = THREE.MathUtils.lerp(0, 0.25, ease);
      }
    }
  });

  return (
    <group ref={rootRef} rotation={[0.08, -0.45, 0]}>
      {/* Plump Pigeon Torso */}
      <mesh scale={[1.28, 0.88, 0.85]} castShadow>
        <sphereGeometry args={[0.72, 28, 24]} />
        <meshStandardMaterial color="#f5f6f9" roughness={0.45} metalness={0.05} />
      </mesh>

      {/* Breast Cushion */}
      <mesh position={[0.42, 0.12, 0]} scale={[0.8, 0.78, 0.76]}>
        <sphereGeometry args={[0.58, 24, 20]} />
        <meshStandardMaterial color="#ffffff" roughness={0.4} />
      </mesh>

      {/* Iridescent Neck Collar */}
      <mesh position={[0.55, 0.42, 0]} rotation={[0.2, 0, -0.4]}>
        <torusGeometry args={[0.31, 0.11, 16, 28]} />
        <meshStandardMaterial
          color="#9ac6be"
          roughness={0.28}
          metalness={0.35}
        />
      </mesh>

      {/* Courier Scarf */}
      <mesh position={[0.53, 0.34, 0]} rotation={[0.1, 0, -0.42]}>
        <torusGeometry args={[0.33, 0.075, 14, 28]} />
        <meshStandardMaterial color={themeColor} roughness={0.42} />
      </mesh>
      <mesh
        ref={scarfTailRef}
        position={[0.16, 0.34, 0.14]}
        rotation={[0, 0, -0.35]}
      >
        <boxGeometry args={[0.56, 0.13, 0.05]} />
        <meshStandardMaterial color={themeColor} roughness={0.45} />
      </mesh>

      {/* Head */}
      <mesh position={[0.74, 0.78, 0]}>
        <sphereGeometry args={[0.35, 24, 20]} />
        <meshStandardMaterial color="#ffffff" roughness={0.38} />
      </mesh>

      {/* Cute Fluffy Crown Tuft */}
      <mesh position={[0.65, 1.09, 0]} scale={[1.1, 0.75, 0.8]}>
        <sphereGeometry args={[0.11, 14, 14]} />
        <meshStandardMaterial color="#fff8f5" roughness={0.4} />
      </mesh>

      {/* Courier Beret Cap */}
      <mesh position={[0.68, 1.03, 0]} rotation={[0, 0, 0.18]} scale={[1.12, 0.45, 1.08]}>
        <sphereGeometry args={[0.29, 20, 16]} />
        <meshStandardMaterial color={themeColor} roughness={0.38} />
      </mesh>

      {/* Expressive Eyes with White Sparkle Catchlights */}
      <group position={[0.92, 0.85, 0.22]}>
        <mesh>
          <sphereGeometry args={[0.062, 16, 16]} />
          <meshStandardMaterial color="#2c1d1b" roughness={0.12} />
        </mesh>
        <mesh position={[0.036, 0.025, 0.036]}>
          <sphereGeometry args={[0.021, 10, 10]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.45} />
        </mesh>
      </group>
      <group position={[0.92, 0.85, -0.22]}>
        <mesh>
          <sphereGeometry args={[0.062, 16, 16]} />
          <meshStandardMaterial color="#2c1d1b" roughness={0.12} />
        </mesh>
        <mesh position={[0.036, 0.025, -0.036]}>
          <sphereGeometry args={[0.021, 10, 10]} />
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.45} />
        </mesh>
      </group>

      {/* Rosy Blush Cheeks */}
      <mesh position={[0.88, 0.73, 0.28]} scale={[1, 0.65, 0.6]}>
        <sphereGeometry args={[0.075, 12, 12]} />
        <meshStandardMaterial color="#ff93a7" roughness={0.65} />
      </mesh>
      <mesh position={[0.88, 0.73, -0.28]} scale={[1, 0.65, 0.6]}>
        <sphereGeometry args={[0.075, 12, 12]} />
        <meshStandardMaterial color="#ff93a7" roughness={0.65} />
      </mesh>

      {/* Sweet Rounded Beak */}
      <mesh position={[1.1, 0.75, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <coneGeometry args={[0.078, 0.22, 16]} />
        <meshStandardMaterial color="#f5a642" roughness={0.35} />
      </mesh>
      <mesh position={[1.19, 0.75, 0]}>
        <sphereGeometry args={[0.028, 10, 10]} />
        <meshStandardMaterial color="#f5a642" roughness={0.35} />
      </mesh>

      {/* Soft Rounded Tail Fan */}
      <RoundedBox
        args={[0.76, 0.14, 0.56]}
        radius={0.07}
        position={[-1.06, 0.08, 0]}
        rotation={[0, 0, 0.22]}
      >
        <meshStandardMaterial color="#dde3f0" roughness={0.5} />
      </RoundedBox>

      {/* Left Wing */}
      <group ref={leftWingRef} position={[0.12, 0.28, 0.45]}>
        <RoundedBox
          args={[1.05, 0.1, 0.72]}
          radius={0.05}
          position={[-0.1, 0.08, 0.42]}
          rotation={[0.25, -0.28, 0]}
        >
          <meshStandardMaterial color="#e2e8f0" roughness={0.45} />
        </RoundedBox>
        <RoundedBox
          args={[0.8, 0.08, 0.45]}
          radius={0.04}
          position={[-0.36, 0.04, 0.66]}
          rotation={[0.25, -0.45, 0]}
        >
          <meshStandardMaterial color="#cbd5e1" roughness={0.5} />
        </RoundedBox>
      </group>

      {/* Right Wing */}
      <group ref={rightWingRef} position={[0.12, 0.28, -0.45]}>
        <RoundedBox
          args={[1.05, 0.1, 0.72]}
          radius={0.05}
          position={[-0.1, 0.08, -0.42]}
          rotation={[-0.25, 0.28, 0]}
        >
          <meshStandardMaterial color="#e2e8f0" roughness={0.45} />
        </RoundedBox>
        <RoundedBox
          args={[0.8, 0.08, 0.45]}
          radius={0.04}
          position={[-0.36, 0.04, -0.66]}
          rotation={[-0.25, 0.45, 0]}
        >
          <meshStandardMaterial color="#cbd5e1" roughness={0.5} />
        </RoundedBox>
      </group>

      {/* Coral Feet */}
      <mesh position={[-0.18, -0.62, 0.18]} rotation={[0, 0, -0.45]}>
        <cylinderGeometry args={[0.03, 0.03, 0.35, 10]} />
        <meshStandardMaterial color="#e8614d" roughness={0.4} />
      </mesh>
      <mesh position={[-0.18, -0.62, -0.18]} rotation={[0, 0, -0.45]}>
        <cylinderGeometry args={[0.03, 0.03, 0.35, 10]} />
        <meshStandardMaterial color="#e8614d" roughness={0.4} />
      </mesh>

      {/* Suspended 3D Ribbon-Tied Envelope */}
      <group ref={envelopeRef} position={[1.22, 0.68, 0]}>
        {/* Satin string */}
        <mesh position={[0, -0.26, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.52, 8]} />
          <meshStandardMaterial color={themeColor} roughness={0.3} />
        </mesh>

        {/* Mini 3D Envelope */}
        <group position={[0, -0.62, 0]} rotation={[0, 0.3, -0.08]}>
          <RoundedBox args={[0.78, 0.52, 0.08]} radius={0.035}>
            <meshStandardMaterial color={envelopeBg} roughness={0.6} />
          </RoundedBox>
          {/* Decorative Ribbon Wrap */}
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.8, 0.06, 0.095]} />
            <meshStandardMaterial color={themeColor} roughness={0.35} />
          </mesh>
          {/* Mini 3D Wax Seal */}
          <mesh position={[0, 0.02, 0.055]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.11, 0.12, 0.04, 24]} />
            <meshStandardMaterial
              color={themeColor}
              roughness={0.25}
              metalness={0.22}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

interface Pigeon3DSceneProps {
  mode?: "hero" | "dispatch" | "arrival";
  themeColor?: string;
  envelopeBg?: string;
  className?: string;
  fallback: React.ReactNode;
}

/**
 * Interactive WebGL 3D Carrier Pigeon Diorama with clouds, sparkles, and orbital inspection.
 */
export default function Pigeon3DScene({
  mode = "hero",
  themeColor = "#EB6F82",
  envelopeBg = "#FFF2F4",
  className = "w-full h-[320px] sm:h-[360px]",
  fallback,
}: Pigeon3DSceneProps) {
  return (
    <WebGLCanvasBoundary fallback={fallback}>
      <div className={`relative ${className}`}>
        <Canvas
          camera={{ position: [0.3, 0.6, 4.6], fov: 42 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <hemisphereLight args={["#fffaf7", "#ffe4dc", 1.25]} />
          <directionalLight position={[4, 6, 4]} intensity={1.5} color="#fff7ef" />
          <pointLight position={[-3, 2, 3]} intensity={1.15} color={themeColor} />
          <pointLight position={[2, -1.5, 2.5]} intensity={0.6} color="#ffd6e0" />

          <Float speed={1.6} rotationIntensity={0.14} floatIntensity={0.35}>
            <ArticulatedPigeon
              mode={mode}
              themeColor={themeColor}
              envelopeBg={envelopeBg}
            />
          </Float>

          <CloudCluster position={[-2.6, 1.1, -2.1]} scale={0.9} />
          <CloudCluster position={[2.7, -0.8, -1.8]} scale={0.75} />
          <CloudCluster position={[1.8, 1.4, -2.8]} scale={0.65} />

          <Sparkles
            count={42}
            scale={[6.5, 4, 4]}
            size={2.5}
            speed={0.45}
            color={themeColor}
          />

          {mode === "hero" && (
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              minPolarAngle={Math.PI / 3}
              maxPolarAngle={Math.PI / 1.7}
            />
          )}
        </Canvas>
      </div>
    </WebGLCanvasBoundary>
  );
}
