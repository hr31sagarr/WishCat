"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, RoundedBox, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { ENVELOPE_THEMES } from "@/lib/cardTemplates";
import type { EnvelopeStyle, SealDesign } from "@/types/card";
import WebGLCanvasBoundary from "./WebGLCanvasBoundary";

interface EnvelopeMeshProps {
  themeColor: string;
  envelopeStyle: EnvelopeStyle;
  sealDesign: SealDesign;
  isOpening: boolean;
  interactive: boolean;
  face: "front" | "back";
  onBreakSeal?: () => void;
}

function EnvelopeMesh({
  themeColor,
  envelopeStyle,
  sealDesign,
  isOpening,
  interactive,
  face,
  onBreakSeal,
}: EnvelopeMeshProps) {
  const groupRef = useRef<THREE.Group>(null);
  const flapRef = useRef<THREE.Group>(null);
  const cardRef = useRef<THREE.Group>(null);
  const sealRef = useRef<THREE.Group>(null);

  const envTheme =
    ENVELOPE_THEMES[envelopeStyle] ?? ENVELOPE_THEMES["ivory-linen"];

  const flapGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-1.72, 0);
    shape.lineTo(1.72, 0);
    shape.lineTo(0, -1.16);
    shape.closePath();

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 3,
    });
  }, []);

  const heartGeometry = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, -0.14);
    s.bezierCurveTo(-0.16, -0.02, -0.18, 0.14, -0.075, 0.14);
    s.bezierCurveTo(-0.025, 0.14, 0, 0.09, 0, 0.055);
    s.bezierCurveTo(0, 0.09, 0.025, 0.14, 0.075, 0.14);
    s.bezierCurveTo(0.18, 0.14, 0.16, -0.02, 0, -0.14);
    return new THREE.ExtrudeGeometry(s, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    });
  }, []);

  const starGeometry = useMemo(() => {
    const s = new THREE.Shape();
    const outer = 0.165;
    const inner = 0.072;
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const a = (i * Math.PI) / 5 + Math.PI / 2;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) s.moveTo(x, y);
      else s.lineTo(x, y);
    }
    s.closePath();
    return new THREE.ExtrudeGeometry(s, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    });
  }, []);

  const crownGeometry = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.14, -0.09);
    s.lineTo(-0.16, 0.08);
    s.lineTo(-0.06, -0.01);
    s.lineTo(0, 0.12);
    s.lineTo(0.06, -0.01);
    s.lineTo(0.16, 0.08);
    s.lineTo(0.14, -0.09);
    s.closePath();
    return new THREE.ExtrudeGeometry(s, {
      depth: 0.03,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    });
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const targetRotY = face === "front" ? Math.PI : 0;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        Math.min(1, delta * 5.5)
      );
      groupRef.current.rotation.x = Math.sin(t * 1.4) * 0.04 + 0.06;
    }

    if (flapRef.current) {
      const targetFlap = isOpening ? -Math.PI * 0.92 : 0;
      flapRef.current.rotation.x = THREE.MathUtils.lerp(
        flapRef.current.rotation.x,
        targetFlap,
        Math.min(1, delta * 5.2)
      );
    }

    if (cardRef.current) {
      const targetCardY = isOpening ? 1.15 : 0.02;
      const targetCardZ = isOpening ? 0.1 : -0.01;
      cardRef.current.position.y = THREE.MathUtils.lerp(
        cardRef.current.position.y,
        targetCardY,
        Math.min(1, delta * 4.2)
      );
      cardRef.current.position.z = THREE.MathUtils.lerp(
        cardRef.current.position.z,
        targetCardZ,
        Math.min(1, delta * 4.2)
      );
    }

    if (sealRef.current) {
      const targetScale = isOpening
        ? 0.01
        : interactive
          ? 1 + Math.sin(t * 3.5) * 0.055
          : 1;
      sealRef.current.scale.setScalar(
        THREE.MathUtils.lerp(sealRef.current.scale.x, targetScale, Math.min(1, delta * 8))
      );
    }
  });

  const handleSealClick = () => {
    if (!interactive || isOpening || !onBreakSeal) return;
    onBreakSeal();
  };

  return (
    <group ref={groupRef}>
      {/* Main Envelope Body */}
      <RoundedBox args={[3.5, 2.25, 0.14]} radius={0.07} smoothness={4}>
        <meshStandardMaterial
          color={envTheme.paperBg}
          roughness={envTheme.isDark ? 0.35 : 0.72}
          metalness={envTheme.isDark ? 0.25 : 0.04}
        />
      </RoundedBox>

      {/* Gold / Theme Accent Trim on Front */}
      <RoundedBox
        args={[3.22, 1.98, 0.02]}
        radius={0.04}
        position={[0, 0, -0.075]}
      >
        <meshStandardMaterial
          color={envTheme.isDark ? "#E5C17B" : themeColor}
          roughness={0.35}
          metalness={0.3}
          transparent
          opacity={0.35}
        />
      </RoundedBox>

      {/* Front Mini Postage Stamp & Heart Ribbon */}
      <group position={[-1.16, 0.68, -0.085]}>
        <RoundedBox args={[0.6, 0.72, 0.025]} radius={0.03}>
          <meshStandardMaterial color="#fff9f5" roughness={0.5} />
        </RoundedBox>
        <mesh position={[0, 0, -0.016]}>
          <boxGeometry args={[0.46, 0.56, 0.012]} />
          <meshStandardMaterial color={themeColor} roughness={0.38} />
        </mesh>
      </group>

      {/* Front Address Accent Lines + Mini Heart */}
      <mesh position={[0.1, 0.09, -0.085]}>
        <boxGeometry args={[1.5, 0.075, 0.014]} />
        <meshStandardMaterial color={themeColor} opacity={0.75} transparent />
      </mesh>
      <mesh position={[0.1, -0.14, -0.085]}>
        <boxGeometry args={[1.05, 0.055, 0.014]} />
        <meshStandardMaterial color={envTheme.mutedInk} opacity={0.48} transparent />
      </mesh>

      {/* Emerging Inner Greeting Card */}
      <group ref={cardRef} position={[0, 0.02, -0.01]}>
        <RoundedBox args={[3.15, 1.95, 0.04]} radius={0.05}>
          <meshStandardMaterial color="#fffcf9" roughness={0.5} />
        </RoundedBox>
        <mesh position={[0, 0.7, 0.025]}>
          <boxGeometry args={[2.95, 0.38, 0.012]} />
          <meshStandardMaterial color={themeColor} roughness={0.35} />
        </mesh>
        <mesh geometry={heartGeometry} position={[0, 0.14, 0.025]} scale={1.15}>
          <meshStandardMaterial color={themeColor} roughness={0.32} />
        </mesh>
      </group>

      {/* Back Pocket Seam */}
      <RoundedBox
        args={[3.44, 1.2, 0.04]}
        radius={0.04}
        position={[0, -0.5, 0.075]}
      >
        <meshStandardMaterial
          color={envTheme.paperSecondary}
          roughness={envTheme.isDark ? 0.4 : 0.76}
        />
      </RoundedBox>

      {/* Hinged 3D Top Flap */}
      <group ref={flapRef} position={[0, 1.1, 0.08]}>
        <mesh geometry={flapGeometry} position={[0, 0, 0]}>
          <meshStandardMaterial
            color={envTheme.flapBg}
            roughness={envTheme.isDark ? 0.35 : 0.7}
            metalness={envTheme.isDark ? 0.22 : 0.04}
          />
        </mesh>

        {/* Interactive 3D Metallic Wax Seal on Flap Tip */}
        <group
          ref={sealRef}
          position={[0, -1.04, 0.07]}
          onClick={handleSealClick}
          onPointerOver={() => {
            if (interactive && !isOpening) {
              document.body.style.cursor = "pointer";
            }
          }}
          onPointerOut={() => {
            document.body.style.cursor = "auto";
          }}
        >
          {/* Outer Melted Wax Disc */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.39, 0.43, 0.08, 32]} />
            <meshStandardMaterial
              color={themeColor}
              roughness={0.22}
              metalness={0.26}
            />
          </mesh>
          {/* Embossed Inner Rim */}
          <mesh position={[0, 0, 0.045]}>
            <torusGeometry args={[0.27, 0.03, 14, 32]} />
            <meshStandardMaterial
              color="#fff6e0"
              roughness={0.25}
              metalness={0.5}
            />
          </mesh>
          {/* Sculpted 3D Center Emblem Relief */}
          <group position={[0, 0, 0.038]}>
            {sealDesign === "heart" && (
              <mesh geometry={heartGeometry} position={[0, 0.01, 0]}>
                <meshStandardMaterial color="#fff3d6" roughness={0.22} metalness={0.55} />
              </mesh>
            )}
            {sealDesign === "star" && (
              <mesh geometry={starGeometry}>
                <meshStandardMaterial color="#fff3d6" roughness={0.22} metalness={0.55} />
              </mesh>
            )}
            {sealDesign === "crown" && (
              <mesh geometry={crownGeometry}>
                <meshStandardMaterial color="#fff3d6" roughness={0.22} metalness={0.55} />
              </mesh>
            )}
            {sealDesign === "paw" && (
              <group position={[0, -0.01, 0.015]}>
                <mesh position={[0, -0.045, 0]} scale={[1.25, 0.95, 0.45]}>
                  <sphereGeometry args={[0.082, 16, 14]} />
                  <meshStandardMaterial color="#fff3d6" roughness={0.22} metalness={0.55} />
                </mesh>
                {[
                  [-0.105, 0.055],
                  [-0.038, 0.105],
                  [0.038, 0.105],
                  [0.105, 0.055],
                ].map(([px, py], i) => (
                  <mesh key={i} position={[px, py, 0]} scale={[0.9, 1.1, 0.45]}>
                    <sphereGeometry args={[0.036, 12, 12]} />
                    <meshStandardMaterial color="#fff3d6" roughness={0.22} metalness={0.55} />
                  </mesh>
                ))}
              </group>
            )}
          </group>
        </group>
      </group>
    </group>
  );
}

interface Envelope3DSceneProps {
  themeColor: string;
  envelopeStyle: EnvelopeStyle;
  sealDesign: SealDesign;
  isOpening?: boolean;
  interactive?: boolean;
  face?: "front" | "back";
  onBreakSeal?: () => void;
  className?: string;
  fallback: React.ReactNode;
}

/**
 * Interactive 3D Wax-Sealed Envelope stage with real-time PBR lighting, orbit tilt,
 * 3D hinged flap opening, and clickable wax seal.
 */
export default function Envelope3DScene({
  themeColor,
  envelopeStyle,
  sealDesign,
  isOpening = false,
  interactive = false,
  face = "back",
  onBreakSeal,
  className = "w-full h-[310px] sm:h-[360px]",
  fallback,
}: Envelope3DSceneProps) {
  return (
    <WebGLCanvasBoundary fallback={fallback}>
      <div className={`relative ${className}`}>
        <Canvas
          camera={{ position: [0, 0.25, 4.7], fov: 40 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <hemisphereLight args={["#ffffff", "#e8dfd2", 1.15]} />
          <directionalLight position={[3, 5, 5]} intensity={1.45} color="#fffaf0" />
          <pointLight position={[-3, -1, 3.5]} intensity={0.95} color={themeColor} />

          <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.22}>
            <EnvelopeMesh
              themeColor={themeColor}
              envelopeStyle={envelopeStyle}
              sealDesign={sealDesign}
              isOpening={isOpening}
              interactive={interactive}
              face={face}
              onBreakSeal={onBreakSeal}
            />
          </Float>

          <Sparkles
            count={28}
            scale={[5.2, 3.2, 3]}
            size={2}
            speed={0.35}
            color={themeColor}
          />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 3.2}
            maxPolarAngle={Math.PI / 1.7}
          />
        </Canvas>
      </div>
    </WebGLCanvasBoundary>
  );
}
