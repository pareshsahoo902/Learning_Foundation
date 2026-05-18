import { useMemo, useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Line, Sphere, Text } from '@react-three/drei';
import * as THREE from 'three';

interface BezierVisualizerProps {
  isPlaying: boolean;
  speed: number;
  stepTrigger: number;
}

const ControlPoint = ({ position, color = '#3b82f6', label }: any) => {
  const meshRef = useRef<THREE.Mesh>(null);

  // Minimal dragging logic for MVP
  // Proper 3D drag requires raycasting with camera, simplified here visually
  return (
    <group position={position}>
      <Sphere ref={meshRef} args={[0.2, 32, 32]}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
      </Sphere>
      <Text position={[0, 0.4, 0]} fontSize={0.2} color="white">
        {label}
      </Text>
    </group>
  );
};

const BezierLogic = ({ isPlaying, speed, stepTrigger }: BezierVisualizerProps) => {
  const [t, setT] = useState(0);

  // Fixed control points for MVP
  const p0 = useMemo(() => new THREE.Vector3(-4, -2, 0), []);
  const p1 = useMemo(() => new THREE.Vector3(-2, 4, -2), []);
  const p2 = useMemo(() => new THREE.Vector3(2, -4, 2), []);
  const p3 = useMemo(() => new THREE.Vector3(4, 2, 0), []);

  useFrame((_, delta) => {
    if (isPlaying) {
      setT((prev) => {
        let next = prev + delta * 0.2 * speed;
        if (next > 1) return 0;
        return next;
      });
    } else if (stepTrigger > 0) {
      // Step logic is tricky for continuous time, just bump it slightly
      // A more complex state would be needed to truly "step"
      // we'll just let it rely on the slider for manual scrubbing if implemented
    }
  });

  // Calculate curve points
  const curvePoints = useMemo(() => {
    const curve = new THREE.CubicBezierCurve3(p0, p1, p2, p3);
    return curve.getPoints(50);
  }, [p0, p1, p2, p3]);

  // Calculate current De Casteljau points based on t
  const currentPoints = useMemo(() => {
    // Level 1
    const l1p0 = new THREE.Vector3().lerpVectors(p0, p1, t);
    const l1p1 = new THREE.Vector3().lerpVectors(p1, p2, t);
    const l1p2 = new THREE.Vector3().lerpVectors(p2, p3, t);

    // Level 2
    const l2p0 = new THREE.Vector3().lerpVectors(l1p0, l1p1, t);
    const l2p1 = new THREE.Vector3().lerpVectors(l1p1, l1p2, t);

    // Final point on curve
    const finalP = new THREE.Vector3().lerpVectors(l2p0, l2p1, t);

    return { l1p0, l1p1, l1p2, l2p0, l2p1, finalP };
  }, [t, p0, p1, p2, p3]);

  return (
    <group>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />

      {/* Control Polygon Lines */}
      <Line points={[p0, p1, p2, p3]} color="#4b5563" lineWidth={1} dashed dashSize={0.2} gapSize={0.1} />

      {/* Control Points */}
      <ControlPoint position={p0} label="P0" color="#10b981" />
      <ControlPoint position={p1} label="P1" color="#8b5cf6" />
      <ControlPoint position={p2} label="P2" color="#8b5cf6" />
      <ControlPoint position={p3} label="P3" color="#ef4444" />

      {/* The Actual Bezier Curve drawn up to t */}
      <Line
        points={curvePoints}
        color="#ffffff"
        lineWidth={3}
        transparent
        opacity={0.3}
      />

      {/* Drawn portion of curve */}
      {t > 0 && (
         <Line
         points={new THREE.CubicBezierCurve3(p0, p1, p2, p3).getPoints(50).slice(0, Math.max(2, Math.floor(t * 50)))}
         color="#3b82f6"
         lineWidth={4}
       />
      )}

      {/* De Casteljau Construction Lines */}
      <Line points={[currentPoints.l1p0, currentPoints.l1p1, currentPoints.l1p2]} color="#8b5cf6" lineWidth={2} opacity={0.6} transparent />
      <Line points={[currentPoints.l2p0, currentPoints.l2p1]} color="#10b981" lineWidth={2} opacity={0.8} transparent />

      {/* The moving point */}
      <Sphere position={currentPoints.finalP} args={[0.25, 32, 32]}>
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={1} />
      </Sphere>

      {/* Time display */}
      <Text position={[0, -5, 0]} fontSize={0.5} color="white">
        {`t = ${t.toFixed(2)}`}
      </Text>
    </group>
  );
};

const BezierVisualizer = ({ isPlaying, speed, stepTrigger }: BezierVisualizerProps) => {
  return (
    <div className="w-full h-full bg-[#050508] rounded-xl overflow-hidden border border-surface relative">
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <color attach="background" args={['#050508']} />
        <BezierLogic isPlaying={isPlaying} speed={speed} stepTrigger={stepTrigger} />
        <OrbitControls enablePan={false} maxDistance={15} minDistance={5} />
      </Canvas>
    </div>
  );
};

export default BezierVisualizer;