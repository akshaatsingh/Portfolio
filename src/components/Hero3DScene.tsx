import { Environment, Float, Lightformer, RoundedBox } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { Component, type ErrorInfo, type MutableRefObject, type ReactNode, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { AccentFinishConfig } from '../data/portfolioData';

interface Hero3DSceneProps {
  finish: AccentFinishConfig;
  scrollProgressRef: MutableRefObject<number>;
  reduceMotion: boolean;
  isVisible: boolean;
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully fall back to procedural non-WebGL centerpiece
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function MonolithAssembly({
  finish,
  scrollProgressRef,
  reduceMotion,
}: {
  finish: AccentFinishConfig;
  scrollProgressRef: MutableRefObject<number>;
  reduceMotion: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);

  const rimColor = useMemo(() => new THREE.Color(finish.rimLightHex), [finish.rimLightHex]);
  const secondaryColor = useMemo(
    () => new THREE.Color(finish.secondaryLightHex),
    [finish.secondaryLightHex]
  );

  // Machined hardware node coordinates
  const pinOffsets = useMemo(
    () => [
      [-0.78, 1.05, 0.22],
      [0.78, 1.05, 0.22],
      [-0.78, -1.05, 0.22],
      [0.78, -1.05, 0.22],
      [-0.78, 1.05, -0.22],
      [0.78, 1.05, -0.22],
      [-0.78, -1.05, -0.22],
      [0.78, -1.05, -0.22],
    ] as const,
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const scroll = scrollProgressRef.current;
    const { camera, pointer } = state;

    if (rootRef.current) {
      const targetRotY = reduceMotion ? 0.35 : 0.3 + scroll * Math.PI * 1.45 + pointer.x * 0.22;
      const targetRotX = reduceMotion ? 0.14 : 0.12 + Math.sin(scroll * Math.PI) * 0.28 - pointer.y * 0.14;
      const targetRotZ = reduceMotion ? -0.05 : -0.06 + scroll * 0.22;

      const damp = reduceMotion ? 1 : Math.min(1, delta * 5.5);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, damp);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, damp);
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, targetRotZ, damp);
    }

    if (outerRingRef.current) {
      const ringSpeed = reduceMotion ? 0 : t * 0.28 + scroll * 2.4;
      outerRingRef.current.rotation.z = ringSpeed;
      outerRingRef.current.rotation.x = Math.PI * 0.38 + scroll * 0.4;
    }

    if (innerRingRef.current) {
      const innerSpeed = reduceMotion ? 0 : -t * 0.36 - scroll * 3.1;
      innerRingRef.current.rotation.y = innerSpeed;
      innerRingRef.current.rotation.z = Math.PI * 0.22;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y = reduceMotion ? 0.4 : t * 0.45 + scroll * 2.0;
      const pulse = reduceMotion ? 1 : 1 + Math.sin(t * 1.8) * 0.03;
      coreRef.current.scale.setScalar(pulse);
    }

    if (rimLightRef.current) {
      rimLightRef.current.color.lerp(rimColor, 0.12);
      rimLightRef.current.intensity = 18 + scroll * 12;
    }

    // Smoothly scrub camera arc as user scrolls through the pinned hero
    const targetCamX = reduceMotion ? 0 : Math.sin(scroll * Math.PI) * 0.95;
    const targetCamY = reduceMotion ? 0.15 : 0.2 - scroll * 0.35;
    const targetCamZ = reduceMotion ? 5.8 : 5.9 - scroll * 1.15;
    const camDamp = reduceMotion ? 1 : Math.min(1, delta * 4.5);

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, camDamp);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, camDamp);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, camDamp);
    camera.lookAt(0, 0, 0);
  });

  const monolithContent = (
    <group ref={rootRef}>
      {/* Brushed Titanium Chassis */}
      <RoundedBox args={[1.76, 2.52, 0.38]} radius={0.14} smoothness={6}>
        <meshStandardMaterial
          color="#161618"
          metalness={0.94}
          roughness={0.22}
          envMapIntensity={1.6}
        />
      </RoundedBox>

      {/* Precision Chamfered Bezel Frame */}
      <RoundedBox args={[1.82, 2.58, 0.18]} radius={0.14} smoothness={6}>
        <meshStandardMaterial
          color={finish.id === 'silver' ? '#d4d4d8' : '#2a2a2e'}
          metalness={0.98}
          roughness={0.14}
          envMapIntensity={2.0}
        />
      </RoundedBox>

      {/* Sapphire Glass Front & Back Display Plate */}
      <RoundedBox args={[1.54, 2.28, 0.42]} radius={0.1} smoothness={4}>
        <meshPhysicalMaterial
          color="#08090c"
          metalness={0.1}
          roughness={0.06}
          transmission={0.55}
          thickness={0.7}
          ior={1.52}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={1.8}
        />
      </RoundedBox>

      {/* Inner Suspended Geometric Core */}
      <mesh ref={coreRef} position={[0, 0, 0]}>
        <octahedronGeometry args={[0.48, 0]} />
        <meshPhysicalMaterial
          color={finish.accentHex}
          emissive={finish.rimLightHex}
          emissiveIntensity={0.75}
          metalness={0.65}
          roughness={0.15}
          clearcoat={1}
        />
      </mesh>

      {/* Rim-lit Internal Horizon Line */}
      <mesh position={[0, 0, 0.225]}>
        <boxGeometry args={[1.18, 0.014, 0.01]} />
        <meshStandardMaterial
          color={finish.accentHex}
          emissive={finish.rimLightHex}
          emissiveIntensity={2.2}
          toneMapped={false}
        />
      </mesh>

      {/* Precision Corner Fastener Pins */}
      {pinOffsets.map(([x, y, z], index) => (
        <mesh key={index} position={[x, y, z]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.022, 0.022, 0.04, 16]} />
          <meshStandardMaterial color="#a1a1aa" metalness={1} roughness={0.18} />
        </mesh>
      ))}

      {/* Orbital Precision Gimbal Rings */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[1.78, 0.014, 16, 96]} />
        <meshStandardMaterial
          color={finish.accentHex}
          metalness={0.95}
          roughness={0.18}
          emissive={finish.rimLightHex}
          emissiveIntensity={0.45}
        />
      </mesh>

      <mesh ref={innerRingRef}>
        <torusGeometry args={[1.48, 0.01, 16, 80]} />
        <meshStandardMaterial color="#d4d4d8" metalness={0.92} roughness={0.2} />
      </mesh>

      {/* Dynamic Accent Rim Lights */}
      <pointLight
        ref={rimLightRef}
        position={[2.4, 1.6, 2.2]}
        intensity={20}
        distance={9}
        color={finish.rimLightHex}
      />
      <pointLight
        position={[-2.5, -1.5, -1.8]}
        intensity={14}
        distance={9}
        color={secondaryColor}
      />
    </group>
  );

  if (reduceMotion) {
    return monolithContent;
  }

  return (
    <Float speed={1.5} rotationIntensity={0.14} floatIntensity={0.35}>
      {monolithContent}
    </Float>
  );
}

function HeroWebGLFallback({ finish }: { finish: AccentFinishConfig }) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="h-72 w-48 sm:h-88 sm:w-56 rounded-[36px] border border-white/15 bg-gradient-to-b from-[#232327] via-[#111113] to-[#08080a] shadow-2xl flex items-center justify-center relative"
        style={{
          boxShadow: `0 0 90px -15px ${finish.glowRgba}, inset 0 1px 0 rgba(255,255,255,0.22)`,
        }}
      >
        <div
          className="h-24 w-24 rotate-45 rounded-2xl border border-white/20"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${finish.accentHex}, transparent 72%)`,
          }}
        />
        <div
          className="absolute inset-x-10 h-px opacity-80"
          style={{ backgroundColor: finish.accentHex }}
        />
      </div>
    </div>
  );
}

export function Hero3DScene({
  finish,
  scrollProgressRef,
  reduceMotion,
  isVisible,
}: Hero3DSceneProps) {
  const [webglSupported] = useState<boolean>(() => detectWebGLSupport());

  if (!webglSupported) {
    return <HeroWebGLFallback finish={finish} />;
  }

  return (
    <CanvasErrorBoundary fallback={<HeroWebGLFallback finish={finish} />}>
      <Canvas
        dpr={[1, 2]}
        frameloop={isVisible ? 'always' : 'never'}
        camera={{ position: [0, 0.2, 5.9], fov: 36 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        className="h-full w-full"
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 6, 4]} intensity={1.8} color="#f5f5f7" />
        <directionalLight position={[-4, -3, -3]} intensity={0.9} color={finish.rimLightHex} />

        {/* 100% procedural studio reflections — zero external .hdr network dependencies */}
        <Environment resolution={256} frames={1}>
          <group rotation={[-Math.PI / 3, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={3}
              position={[0, 4, -2]}
              scale={[10, 2, 1]}
              color="#ffffff"
            />
            <Lightformer
              form="rect"
              intensity={2.2}
              position={[-5, 1, 2]}
              scale={[6, 1.5, 1]}
              color={finish.accentHex}
            />
            <Lightformer
              form="rect"
              intensity={1.6}
              position={[5, -1, 2]}
              scale={[6, 1.5, 1]}
              color="#e4e4e7"
            />
          </group>
        </Environment>

        <MonolithAssembly
          finish={finish}
          scrollProgressRef={scrollProgressRef}
          reduceMotion={reduceMotion}
        />
      </Canvas>
    </CanvasErrorBoundary>
  );
}
