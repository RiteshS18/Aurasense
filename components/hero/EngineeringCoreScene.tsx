"use client";

import { useRef, useMemo } from "react";
import { useFrame, extend } from "@react-three/fiber";
import * as THREE from "three";

extend({ Line_: THREE.Line });

declare module "@react-three/fiber" {
  interface ThreeElements {
    line_: React.PropsWithChildren<{
      ref?: React.Ref<THREE.Line>;
      geometry?: THREE.BufferGeometry;
    }>;
  }
}

interface EngineeringCoreSceneProps {
  scrollProgress: number;
  mouseX: number;
  mouseY: number;
}

// Reusable line primitive using Three.js Line via primitive
function ThreeLine({
  points,
  color = "#5B3FA6",
  opacity = 0.4,
  lineRef,
}: {
  points: THREE.Vector3[];
  color?: string;
  opacity?: number;
  lineRef?: React.Ref<THREE.Line>;
}) {
  const geometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [points]);

  const material = useMemo(() => {
    return new THREE.LineBasicMaterial({ color, transparent: true, opacity });
  }, [color, opacity]);

  const lineObj = useMemo(() => {
    return new THREE.Line(geometry, material);
  }, [geometry, material]);

  return <primitive object={lineObj} ref={lineRef} />;
}

// Circuit node marker geometry
function NodeMarker({
  position,
  delay = 0,
}: {
  position: [number, number, number];
  delay?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime() + delay;
    const pulse = 0.8 + Math.sin(t * 2) * 0.2;
    meshRef.current.scale.setScalar(pulse);
    (meshRef.current.material as THREE.MeshBasicMaterial).opacity =
      0.4 + Math.sin(t * 1.5) * 0.3;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <octahedronGeometry args={[0.06, 0]} />
      <meshBasicMaterial color="#9A5A1A" transparent opacity={0.8} />
    </mesh>
  );
}

// Orbital ring with node markers
function OrbitalRing({
  radius,
  rotationAxis,
  rotationSpeed,
  nodeCount,
  tilt,
}: {
  radius: number;
  rotationAxis: [number, number, number];
  rotationSpeed: number;
  nodeCount: number;
  tilt: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const ringGeometry = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 128; i++) {
      const angle = (i / 128) * Math.PI * 2;
      pts.push(
        new THREE.Vector3(
          Math.cos(angle) * radius,
          0,
          Math.sin(angle) * radius
        )
      );
    }
    const curve = new THREE.CatmullRomCurve3(pts, true);
    return new THREE.TubeGeometry(curve, 128, 0.008, 6, true);
  }, [radius]);

  const nodePositions = useMemo<[number, number, number][]>(() => {
    return Array.from({ length: nodeCount }, (_, i) => {
      const angle = (i / nodeCount) * Math.PI * 2;
      return [Math.cos(angle) * radius, 0, Math.sin(angle) * radius];
    });
  }, [nodeCount, radius]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    const axis = new THREE.Vector3(...rotationAxis).normalize();
    groupRef.current.setRotationFromAxisAngle(axis, t * rotationSpeed);
    groupRef.current.rotation.x += tilt;
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={ringGeometry}>
        <meshBasicMaterial color="#5B3FA6" transparent opacity={0.4} />
      </mesh>
      {nodePositions.map((pos, i) => (
        <NodeMarker key={i} position={pos} delay={i * 0.4} />
      ))}
    </group>
  );
}

// Circuit pathway line
function CircuitPath({
  points,
  speed = 1,
}: {
  points: THREE.Vector3[];
  speed?: number;
}) {
  const lineRef = useRef<THREE.Line>(null);

  const linePrimitive = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(points);
    const mat = new THREE.LineBasicMaterial({
      color: "#F0C48A",
      transparent: true,
      opacity: 0.65,
    });
    return new THREE.Line(geo, mat);
  }, [points]);

  useFrame(({ clock }) => {
    if (!lineRef.current) return;
    const mat = lineRef.current.material as THREE.LineBasicMaterial;
    const t = clock.getElapsedTime() * speed;
    mat.opacity = 0.35 + Math.sin(t) * 0.25;
  });

  return <primitive object={linePrimitive} ref={lineRef} />;
}

// Structural frame — wireframe octahedron core
function StructuralFrame() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.y = t * 0.08;
    meshRef.current.rotation.x = Math.sin(t * 0.05) * 0.1;
  });

  return (
    <mesh ref={meshRef}>
      <octahedronGeometry args={[0.9, 1]} />
      <meshBasicMaterial
        color="#5B3FA6"
        wireframe
        transparent
        opacity={0.25}
      />
    </mesh>
  );
}

// Inner precision core
function PrecisionCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current || !glowRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.y = t * 0.3;
    meshRef.current.rotation.x = t * 0.2;
    const s = 1 + Math.sin(t * 1.2) * 0.05;
    glowRef.current.scale.setScalar(s);
    (glowRef.current.material as THREE.MeshBasicMaterial).opacity =
      0.15 + Math.sin(t * 1.2) * 0.08;
  });

  return (
    <>
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshBasicMaterial color="#F0C48A" transparent opacity={0.15} />
      </mesh>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[0.18, 1]} />
        <meshBasicMaterial color="#5B3FA6" wireframe transparent opacity={0.85} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshBasicMaterial color="#9A5A1A" />
      </mesh>
    </>
  );
}

// CAD dimension brackets using primitives
function DimensionBrackets() {
  const size = 1.8;
  const pad = 0.15;

  const bracketSegments: [THREE.Vector3, THREE.Vector3][] = [
    [new THREE.Vector3(-size, size, 0), new THREE.Vector3(-size + pad, size, 0)],
    [new THREE.Vector3(-size, size, 0), new THREE.Vector3(-size, size - pad, 0)],
    [new THREE.Vector3(size, size, 0), new THREE.Vector3(size - pad, size, 0)],
    [new THREE.Vector3(size, size, 0), new THREE.Vector3(size, size - pad, 0)],
    [new THREE.Vector3(-size, -size, 0), new THREE.Vector3(-size + pad, -size, 0)],
    [new THREE.Vector3(-size, -size, 0), new THREE.Vector3(-size, -size + pad, 0)],
    [new THREE.Vector3(size, -size, 0), new THREE.Vector3(size - pad, -size, 0)],
    [new THREE.Vector3(size, -size, 0), new THREE.Vector3(size, -size + pad, 0)],
  ];

  const primitives = useMemo(() =>
    bracketSegments.map(([a, b]) => {
      const geo = new THREE.BufferGeometry().setFromPoints([a, b]);
      const mat = new THREE.LineBasicMaterial({
        color: "#D9CFEE",
        transparent: true,
        opacity: 0.85,
      });
      return new THREE.Line(geo, mat);
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  return (
    <>
      {primitives.map((prim, i) => (
        <primitive key={i} object={prim} />
      ))}
    </>
  );
}

// Outer sensor array
function SensorArray() {
  const groupRef = useRef<THREE.Group>(null);

  const sensorPositions = useMemo<[number, number, number][]>(() => {
    const n = 18;
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    return Array.from({ length: n }, (_, i) => {
      const theta = Math.acos(1 - (2 * (i + 0.5)) / n);
      const phi = (2 * Math.PI * i) / goldenRatio;
      const r = 1.6;
      return [
        r * Math.sin(theta) * Math.cos(phi),
        r * Math.sin(theta) * Math.sin(phi),
        r * Math.cos(theta),
      ];
    });
  }, []);

  const sensorLinePrimitives = useMemo(() => {
    return sensorPositions.map((pos) => {
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(...pos),
      ]);
      const mat = new THREE.LineBasicMaterial({
        color: "#D9CFEE",
        transparent: true,
        opacity: 0.4,
      });
      return new THREE.Line(geo, mat);
    });
  }, [sensorPositions]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.04;
    groupRef.current.rotation.z = t * 0.02;
  });

  return (
    <group ref={groupRef}>
      {sensorPositions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <boxGeometry args={[0.04, 0.04, 0.04]} />
          <meshBasicMaterial color="#5B3FA6" transparent opacity={0.65} />
        </mesh>
      ))}
      {sensorLinePrimitives.map((prim, i) => (
        <primitive key={i} object={prim} />
      ))}
    </group>
  );
}

export function EngineeringCoreScene({
  scrollProgress,
  mouseX,
  mouseY,
}: EngineeringCoreSceneProps) {
  const groupRef = useRef<THREE.Group>(null);

  const circuitPaths = useMemo(
    () => [
      [
        new THREE.Vector3(-1.2, 0, 0),
        new THREE.Vector3(-0.8, 0.4, 0),
        new THREE.Vector3(0, 0.6, 0),
        new THREE.Vector3(0.8, 0.4, 0),
        new THREE.Vector3(1.2, 0, 0),
      ],
      [
        new THREE.Vector3(0, -1.2, 0),
        new THREE.Vector3(0.4, -0.8, 0),
        new THREE.Vector3(0.6, 0, 0),
        new THREE.Vector3(0.4, 0.8, 0),
        new THREE.Vector3(0, 1.2, 0),
      ],
      [
        new THREE.Vector3(-0.9, -0.9, 0),
        new THREE.Vector3(-0.4, -0.3, 0.6),
        new THREE.Vector3(0, 0, 0.9),
        new THREE.Vector3(0.4, 0.3, 0.6),
        new THREE.Vector3(0.9, 0.9, 0),
      ],
    ],
    []
  );

  useFrame(() => {
    if (!groupRef.current) return;
    const targetX = mouseY * 0.3;
    const targetY = mouseX * 0.3;
    groupRef.current.rotation.x +=
      (targetX - groupRef.current.rotation.x) * 0.05;
    groupRef.current.rotation.y +=
      (targetY - groupRef.current.rotation.y) * 0.05;
    groupRef.current.position.y = -scrollProgress * 1.5;
  });

  return (
    <group ref={groupRef}>
      <DimensionBrackets />
      <SensorArray />
      <OrbitalRing
        radius={1.15}
        rotationAxis={[0, 1, 0]}
        rotationSpeed={0.15}
        nodeCount={6}
        tilt={0}
      />
      <OrbitalRing
        radius={1.0}
        rotationAxis={[1, 0, 0]}
        rotationSpeed={-0.12}
        nodeCount={4}
        tilt={Math.PI / 3}
      />
      <OrbitalRing
        radius={0.85}
        rotationAxis={[0.6, 0.8, 0]}
        rotationSpeed={0.1}
        nodeCount={3}
        tilt={Math.PI / 6}
      />
      {circuitPaths.map((pts, i) => (
        <CircuitPath key={i} points={pts} speed={0.5 + i * 0.2} />
      ))}
      <StructuralFrame />
      <PrecisionCore />
    </group>
  );
}
