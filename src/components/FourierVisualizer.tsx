import { useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Line } from '@react-three/drei';
import * as THREE from 'three';

interface FourierVisualizerProps {
  isPlaying: boolean;
  speed: number;
  stepTrigger: number;
}

const FourierLogic = ({ isPlaying, speed, stepTrigger }: FourierVisualizerProps) => {
  const [time, setTime] = useState(0);

  // Frequencies, amplitudes, and phases for a rough square wave approximation
  const harmonics = useMemo(() => [
    { freq: 1, amp: 2, phase: 0 },
    { freq: 3, amp: 2 / 3, phase: 0 },
    { freq: 5, amp: 2 / 5, phase: 0 },
    { freq: 7, amp: 2 / 7, phase: 0 },
  ], []);

  useFrame((_, delta) => {
    if (isPlaying) {
      setTime((prev) => prev + delta * speed);
    } else if (stepTrigger > 0) {
      // Small manual bump for steps
    }
  });

  const { pathPoints, circles, finalX, finalY } = useMemo(() => {
    let x = -5; // Start shifted left
    let y = 0;
    const currentCircles = [];

    // Calculate current positions based on time
    for (let i = 0; i < harmonics.length; i++) {
      const prevX = x;
      const prevY = y;

      const { freq, amp, phase } = harmonics[i];

      // Calculate rotation
      const angle = freq * time + phase;

      x += amp * Math.cos(angle);
      y += amp * Math.sin(angle);

      currentCircles.push({
        center: new THREE.Vector3(prevX, prevY, 0),
        radius: amp,
        end: new THREE.Vector3(x, y, 0)
      });
    }

    // Historical path of the final point to draw the generated wave
    // We'll calculate a static wave shape trailing off to the right
    const path = [];
    for(let t = 0; t < 10; t += 0.05) {
        let waveY = 0;
        for (let i = 0; i < harmonics.length; i++) {
            const { freq, amp, phase } = harmonics[i];
            waveY += amp * Math.sin(freq * (time - t) + phase);
        }
        // Offset the wave to start where the circles end (x coordinate)
        path.push(new THREE.Vector3(x + t, waveY, 0));
    }


    return {
      circles: currentCircles,
      finalX: x,
      finalY: y,
      pathPoints: path
    };
  }, [time, harmonics]);


  // Helper to generate a circle
  const getCirclePoints = (center: THREE.Vector3, radius: number) => {
    const points = [];
    for (let i = 0; i <= 64; i++) {
      const theta = (i / 64) * Math.PI * 2;
      points.push(new THREE.Vector3(
        center.x + radius * Math.cos(theta),
        center.y + radius * Math.sin(theta),
        center.z
      ));
    }
    return points;
  };

  return (
    <group position={[-1, 0, 0]}>
      <ambientLight intensity={0.5} />

      {/* Draw Epicycles (Circles and Radius lines) */}
      {circles.map((c, i) => (
        <group key={`circle-${i}`}>
          <Line
            points={getCirclePoints(c.center, c.radius)}
            color="#4b5563"
            lineWidth={1}
            transparent
            opacity={0.3}
          />
          <Line
            points={[c.center, c.end]}
            color="#8b5cf6"
            lineWidth={2}
          />
        </group>
      ))}

      {/* Line connecting the last circle to the drawing wave */}
      <Line
        points={[new THREE.Vector3(finalX, finalY, 0), pathPoints[0]]}
        color="#ef4444"
        lineWidth={2}
        transparent
        opacity={0.5}
      />

      {/* The Drawn Wave (Time Domain) */}
      {pathPoints.length > 0 && (
        <Line
          points={pathPoints}
          color="#3b82f6"
          lineWidth={3}
        />
      )}

    </group>
  );
};

const FourierVisualizer = ({ isPlaying, speed, stepTrigger }: FourierVisualizerProps) => {
  return (
    <div className="w-full h-full bg-[#050508] rounded-xl overflow-hidden border border-surface relative">
      <Canvas camera={{ position: [0, 0, 15], fov: 50 }}>
        <color attach="background" args={['#050508']} />
        <FourierLogic isPlaying={isPlaying} speed={speed} stepTrigger={stepTrigger} />
        <OrbitControls enablePan={true} maxDistance={25} minDistance={5} />
      </Canvas>
    </div>
  );
};

export default FourierVisualizer;