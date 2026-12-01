"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { RotateCcw, Sparkles as SparklesIcon, Wind } from "lucide-react";
import { playCandleBlow, playCelebrationChord } from "@/lib/soundEffects";
import { fireCelebrationBurst } from "@/components/card/CelebrationEffects";
import type { EffectPreset } from "@/types/card";
import WebGLCanvasBoundary from "./WebGLCanvasBoundary";

interface CandleProps {
  position: [number, number, number];
  isLit: boolean;
  color: string;
  onBlow: () => void;
}

function Candle3D({ position, isLit, color, onBlow }: CandleProps) {
  const flameRef = useRef<THREE.Mesh>(null);
  const smokeRef = useRef<THREE.Mesh>(null);
  const smokeAge = useRef(0);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime + position[0] * 3;
    if (flameRef.current && isLit) {
      flameRef.current.scale.set(
        1 + Math.sin(t * 14) * 0.08,
        1 + Math.cos(t * 11) * 0.14,
        1 + Math.sin(t * 14) * 0.08
      );
      flameRef.current.rotation.z = Math.sin(t * 9) * 0.09;
    }
    if (smokeRef.current && !isLit) {
      smokeAge.current = Math.min(2, smokeAge.current + delta);
      smokeRef.current.position.y = 0.56 + smokeAge.current * 0.35;
      smokeRef.current.scale.setScalar(0.6 + smokeAge.current * 0.8);
    }
  });

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        if (isLit) onBlow();
      }}
      onPointerOver={() => {
        if (isLit) document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      {/* Candle Body */}
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.055, 0.06, 0.48, 16]} />
        <meshStandardMaterial color={color} roughness={0.38} />
      </mesh>
      {/* Wick */}
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.06, 8]} />
        <meshStandardMaterial color="#1f2937" />
      </mesh>
      {/* Lit Flame + Dynamic PointLight */}
      {isLit ? (
        <>
          <mesh ref={flameRef} position={[0, 0.58, 0]}>
            <coneGeometry args={[0.048, 0.15, 14]} />
            <meshStandardMaterial
              color="#fbbf24"
              emissive="#f97316"
              emissiveIntensity={2.2}
              roughness={0.2}
            />
          </mesh>
          <pointLight
            position={[0, 0.66, 0]}
            intensity={0.45}
            distance={2.2}
            color="#fbbf24"
          />
        </>
      ) : (
        <mesh ref={smokeRef} position={[0, 0.56, 0]}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial
            color="#cbd5e1"
            transparent
            opacity={0.35}
            roughness={1}
          />
        </mesh>
      )}
    </group>
  );
}

function CakeAssembly({
  themeColor,
  litCandles,
  onBlowOne,
}: {
  themeColor: string;
  litCandles: boolean[];
  onBlowOne: (idx: number) => void;
}) {
  const cakeGroupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (cakeGroupRef.current) {
      cakeGroupRef.current.rotation.y = state.clock.elapsedTime * 0.22;
    }
  });

  const candlePositions = useMemo(() => {
    const count = litCandles.length;
    const radius = 0.52;
    return litCandles.map((_, i) => {
      const angle = (i / count) * Math.PI * 2;
      return [
        Math.cos(angle) * radius,
        0.96,
        Math.sin(angle) * radius,
      ] as [number, number, number];
    });
  }, [litCandles]);

  const creamDollops = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * Math.PI * 2;
      return [Math.cos(angle) * 0.82, 0.99, Math.sin(angle) * 0.82] as [
        number,
        number,
        number,
      ];
    });
  }, []);

  const lowerDollops = useMemo(() => {
    return Array.from({ length: 16 }, (_, i) => {
      const angle = (i / 16) * Math.PI * 2;
      return [Math.cos(angle) * 1.15, 0.54, Math.sin(angle) * 1.15] as [
        number,
        number,
        number,
      ];
    });
  }, []);

  const sprinkles = useMemo(() => {
    const palette = ["#FF8FA3", "#FBBF24", "#7DD3FC", "#A7F3D0", "#C4B5FD"];
    return Array.from({ length: 18 }, (_, i) => {
      const angle = (i / 18) * Math.PI * 2 + 0.25;
      const r = 0.26 + (i % 3) * 0.19;
      return {
        pos: [Math.cos(angle) * r, 1.0, Math.sin(angle) * r] as [
          number,
          number,
          number,
        ],
        rot: [0.3, angle, 0.8] as [number, number, number],
        color: palette[i % palette.length],
      };
    });
  }, []);

  return (
    <group ref={cakeGroupRef} position={[0, -0.45, 0]}>
      {/* Warm Pastel Porcelain Pedestal Plate */}
      <mesh position={[0, -0.1, 0]}>
        <cylinderGeometry args={[1.58, 1.48, 0.08, 40]} />
        <meshStandardMaterial color="#fff1e6" roughness={0.28} metalness={0.18} />
      </mesh>
      <mesh position={[0, -0.35, 0]}>
        <cylinderGeometry args={[0.26, 0.46, 0.48, 28]} />
        <meshStandardMaterial color="#f8dfc8" roughness={0.32} metalness={0.18} />
      </mesh>

      {/* Bottom Cake Tier */}
      <mesh position={[0, 0.22, 0]}>
        <cylinderGeometry args={[1.22, 1.24, 0.56, 40]} />
        <meshStandardMaterial color="#fff5e6" roughness={0.6} />
      </mesh>
      {/* Bottom Frosting Collar */}
      <mesh position={[0, 0.48, 0]}>
        <cylinderGeometry args={[1.25, 1.25, 0.12, 40]} />
        <meshStandardMaterial color={themeColor} roughness={0.35} />
      </mesh>

      {/* Top Cake Tier */}
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.88, 0.9, 0.48, 36]} />
        <meshStandardMaterial color="#fffaf2" roughness={0.56} />
      </mesh>
      {/* Top Glossy Frosting */}
      <mesh position={[0, 0.94, 0]}>
        <cylinderGeometry args={[0.91, 0.91, 0.1, 36]} />
        <meshStandardMaterial color={themeColor} roughness={0.3} />
      </mesh>

      {/* Cute Kitty-Ear Center Cake Topper */}
      <group position={[0, 1.07, 0]}>
        <mesh scale={[1.05, 0.85, 0.8]}>
          <sphereGeometry args={[0.16, 18, 16]} />
          <meshStandardMaterial color="#fff8f0" roughness={0.4} />
        </mesh>
        <mesh position={[-0.1, 0.13, 0]} rotation={[0, 0, 0.35]}>
          <coneGeometry args={[0.065, 0.13, 12]} />
          <meshStandardMaterial color="#ffafc0" roughness={0.4} />
        </mesh>
        <mesh position={[0.1, 0.13, 0]} rotation={[0, 0, -0.35]}>
          <coneGeometry args={[0.065, 0.13, 12]} />
          <meshStandardMaterial color="#ffafc0" roughness={0.4} />
        </mesh>
      </group>

      {/* Whipped Cream Rosettes */}
      {creamDollops.map((pos, idx) => (
        <mesh key={`top-${idx}`} position={pos}>
          <sphereGeometry args={[0.095, 14, 14]} />
          <meshStandardMaterial color="#ffffff" roughness={0.42} />
        </mesh>
      ))}
      {lowerDollops.map((pos, idx) => (
        <mesh key={`low-${idx}`} position={pos}>
          <sphereGeometry args={[0.08, 12, 12]} />
          <meshStandardMaterial color="#fff7f0" roughness={0.45} />
        </mesh>
      ))}

      {/* Rainbow Pastel Sprinkles */}
      {sprinkles.map((sp, idx) => (
        <mesh key={`sp-${idx}`} position={sp.pos} rotation={sp.rot}>
          <capsuleGeometry args={[0.018, 0.055, 6, 8]} />
          <meshStandardMaterial color={sp.color} roughness={0.35} />
        </mesh>
      ))}

      {/* Candles */}
      {litCandles.map((isLit, idx) => (
        <Candle3D
          key={idx}
          position={candlePositions[idx]}
          isLit={isLit}
          color={idx % 2 === 0 ? "#ffffff" : themeColor}
          onBlow={() => onBlowOne(idx)}
        />
      ))}
    </group>
  );
}

interface Cake3DSceneProps {
  receiverName: string;
  ageOrYears?: number | null;
  themeColor: string;
  effectPreset: EffectPreset;
  fallback: React.ReactNode;
}

/**
 * Interactive 3D WebGL Multi-Tier Birthday Cake with clickable glowing candles.
 */
export default function Cake3DScene({
  receiverName,
  ageOrYears,
  themeColor,
  effectPreset,
  fallback,
}: Cake3DSceneProps) {
  const candleCount = useMemo(() => {
    if (!ageOrYears || ageOrYears < 1) return 5;
    return Math.min(Math.max(ageOrYears, 4), 9);
  }, [ageOrYears]);

  const [litCandles, setLitCandles] = useState<boolean[]>(() =>
    Array.from({ length: candleCount }, () => true)
  );
  const [wishMade, setWishMade] = useState(false);

  const litRemaining = litCandles.filter(Boolean).length;

  const extinguishOne = (index: number) => {
    if (!litCandles[index]) return;
    playCandleBlow();
    setLitCandles((prev) => {
      const next = [...prev];
      next[index] = false;
      if (!next.some(Boolean)) {
        setWishMade(true);
        playCelebrationChord();
        fireCelebrationBurst(effectPreset, themeColor);
      }
      return next;
    });
  };

  const blowAll = () => {
    if (litRemaining === 0) return;
    playCandleBlow();
    setLitCandles(Array.from({ length: candleCount }, () => false));
    setWishMade(true);
    setTimeout(() => {
      playCelebrationChord();
      fireCelebrationBurst(effectPreset, themeColor);
    }, 180);
  };

  const relight = () => {
    setLitCandles(Array.from({ length: candleCount }, () => true));
    setWishMade(false);
  };

  return (
    <WebGLCanvasBoundary fallback={fallback}>
      <div
        className="rounded-3xl border p-5 sm:p-7 text-center transition-colors"
        style={{
          backgroundColor: `${themeColor}0D`,
          borderColor: `${themeColor}33`,
        }}
      >
        <span
          className="text-[11px] font-bold uppercase tracking-[0.2em]"
          style={{ color: themeColor }}
        >
          {ageOrYears ? `Celebrating ${ageOrYears} Wonderful Years` : "Birthday Wish Ritual"}
        </span>
        <h3 className="font-display text-2xl sm:text-3xl text-[#3b2624] mt-1">
          {wishMade
            ? `Happy Birthday, ${receiverName}!`
            : "Make a quiet wish & blow out the candles"}
        </h3>
        <p className="text-xs sm:text-sm text-[#7c635e] mt-1">
          {wishMade
            ? "Your wish is floating across the clouds with lots of love!"
            : `Drag to spin your sprinkle cake • Tap candles or press below (${litRemaining} glowing)`}
        </p>

        {/* WebGL 3D Cake Stage */}
        <div className="w-full h-[290px] sm:h-[340px] my-3">
          <Canvas
            camera={{ position: [0, 1.45, 3.6], fov: 42 }}
            dpr={[1, 2]}
            gl={{ antialias: true, alpha: true }}
          >
            <hemisphereLight args={["#ffffff", "#f3e8d8", 0.95]} />
            <directionalLight position={[4, 6, 4]} intensity={1.1} color="#fff7eb" />

            <CakeAssembly
              themeColor={themeColor}
              litCandles={litCandles}
              onBlowOne={extinguishOne}
            />

            <Sparkles
              count={26}
              scale={[3.8, 2.5, 3.8]}
              size={2}
              speed={0.3}
              color={themeColor}
            />

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              minPolarAngle={Math.PI / 4}
              maxPolarAngle={Math.PI / 2.05}
            />
          </Canvas>
        </div>

        <div className="flex items-center justify-center gap-3">
          {!wishMade ? (
            <button
              type="button"
              onClick={blowAll}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white shadow-sm hover:opacity-95 transition-all btn-press cursor-pointer"
              style={{ backgroundColor: themeColor }}
            >
              <Wind className="w-4 h-4" />
              Blow Out All Candles
            </button>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <span
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold bg-white border shadow-2xs"
                style={{ color: themeColor, borderColor: `${themeColor}33` }}
              >
                <SparklesIcon className="w-4 h-4" />
                Wish Granted!
              </span>
              <button
                type="button"
                onClick={relight}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-[#7c635e] bg-white border border-[#f1ddd6] hover:bg-[#fff9f5] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Relight Candles
              </button>
            </div>
          )}
        </div>
      </div>
    </WebGLCanvasBoundary>
  );
}
