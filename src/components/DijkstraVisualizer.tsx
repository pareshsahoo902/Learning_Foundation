import React, { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Sphere, Line } from '@react-three/drei';
import * as THREE from 'three';

// Graph Structure for 3D Dijkstra
const NODES = [
  { id: 0, position: [-3, 0, 0] },
  { id: 1, position: [-1, 2, -1] },
  { id: 2, position: [-1, -2, 1] },
  { id: 3, position: [1, 1, 0] },
  { id: 4, position: [1, -1, -2] },
  { id: 5, position: [3, 0, 0] },
];

const EDGES = [
  { source: 0, target: 1, weight: 2 },
  { source: 0, target: 2, weight: 4 },
  { source: 1, target: 2, weight: 1 },
  { source: 1, target: 3, weight: 7 },
  { source: 2, target: 4, weight: 3 },
  { source: 3, target: 5, weight: 1 },
  { source: 4, target: 5, weight: 5 },
  { source: 2, target: 3, weight: 2 },
];

interface DijkstraVisualizerProps {
  isPlaying: boolean;
  speed: number;
  stepTrigger: number; // Increment to force a step
}

const GraphNode = ({
  position,
  isStart,
  isTarget,
  distance,
  isSettled,
  isActive
}: any) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      if (isActive) {
        meshRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 5) * 0.1);
      } else {
        meshRef.current.scale.setScalar(1);
      }
    }
  });

  const color = isStart ? '#10b981' : isTarget ? '#ef4444' : isSettled ? '#3b82f6' : isActive ? '#8b5cf6' : '#4b5563';

  return (
    <group position={position}>
      <Sphere ref={meshRef} args={[0.3, 32, 32]}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isSettled || isActive || isStart ? 0.5 : 0}
          roughness={0.2}
          metalness={0.8}
        />
      </Sphere>
      <Text
        position={[0, 0.5, 0]}
        fontSize={0.2}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {distance === Infinity ? '∞' : distance}
      </Text>
    </group>
  );
};

const GraphEdge = ({ sourcePos, targetPos, weight, isActive, isPath }: any) => {
  const points = useMemo(() => [
    new THREE.Vector3(...sourcePos),
    new THREE.Vector3(...targetPos)
  ], [sourcePos, targetPos]);

  const midPoint = useMemo(() => {
    return new THREE.Vector3().addVectors(points[0], points[1]).multiplyScalar(0.5);
  }, [points]);

  const color = isPath ? '#3b82f6' : isActive ? '#8b5cf6' : '#4b5563';
  const lineWidth = isPath || isActive ? 3 : 1;

  return (
    <group>
      <Line
        points={points}
        color={color}
        lineWidth={lineWidth}
        transparent
        opacity={isPath || isActive ? 1 : 0.3}
      />
      <Text
        position={[midPoint.x, midPoint.y + 0.2, midPoint.z]}
        fontSize={0.15}
        color="white"
      >
        {weight}
      </Text>
    </group>
  );
};

const DijkstraLogic = ({ isPlaying, speed, stepTrigger }: DijkstraVisualizerProps) => {
  const [distances, setDistances] = useState<number[]>(Array(NODES.length).fill(Infinity));
  const [previous, setPrevious] = useState<number[]>(Array(NODES.length).fill(-1));
  const [settled, setSettled] = useState<Set<number>>(new Set());
  const [activeNode, setActiveNode] = useState<number | null>(null);

  // Basic simulation step logic
  // A complete visualization would require a more complex state machine to handle the exact "step-by-step" visualization.
  // For this MVP, we will simulate the settled state gradually.

  // Initialize
  React.useEffect(() => {
    const initDist = Array(NODES.length).fill(Infinity);
    initDist[0] = 0;
    setDistances(initDist);
    setSettled(new Set());
    setActiveNode(0);
    setPrevious(Array(NODES.length).fill(-1));
  }, []);

  // Simplified step logic for visual effect
  React.useEffect(() => {
    if (!isPlaying && stepTrigger === 0) return;

    const interval = setInterval(() => {
      if (!isPlaying) return;

      setSettled(prev => {
        const next = new Set(prev);
        if (next.size < NODES.length) {
          // Find min unvisited
          let minDist = Infinity;
          let minNode = -1;
          for (let i = 0; i < NODES.length; i++) {
            if (!next.has(i) && distances[i] < minDist) {
              minDist = distances[i];
              minNode = i;
            }
          }

          if (minNode !== -1) {
            next.add(minNode);
            setActiveNode(minNode);

            // Relax edges
            const newDist = [...distances];
            const newPrev = [...previous];
            EDGES.forEach((edge) => {
              if (edge.source === minNode && !next.has(edge.target)) {
                if (newDist[minNode] + edge.weight < newDist[edge.target]) {
                  newDist[edge.target] = newDist[minNode] + edge.weight;
                  newPrev[edge.target] = minNode;
                }
              }
            });
            setDistances(newDist);
            setPrevious(newPrev);
          }
        }
        return next;
      });

    }, 1500 / speed);

    return () => clearInterval(interval);
  }, [isPlaying, speed, stepTrigger, distances, previous]);


  // Reconstruct path for visual
  const pathEdges = useMemo(() => {
    const edges = new Set<string>();
    for (let i = 0; i < NODES.length; i++) {
      if (settled.has(i) && previous[i] !== -1) {
        edges.add(`${previous[i]}-${i}`);
      }
    }
    return edges;
  }, [settled, previous]);


  return (
    <group>
      <ambientLight intensity={0.2} />
      <pointLight position={[10, 10, 10]} intensity={1} />

      {EDGES.map((edge, i) => {
        const isPath = pathEdges.has(`${edge.source}-${edge.target}`) || pathEdges.has(`${edge.target}-${edge.source}`);
        const isActive = activeNode === edge.source && !settled.has(edge.target);

        return (
          <GraphEdge
            key={`edge-${i}`}
            sourcePos={NODES[edge.source].position}
            targetPos={NODES[edge.target].position}
            weight={edge.weight}
            isPath={isPath}
            isActive={isActive}
          />
        );
      })}

      {NODES.map((node, i) => (
        <GraphNode
          key={`node-${i}`}
          position={node.position}
          distance={distances[i]}
          isStart={i === 0}
          isTarget={i === 5}
          isSettled={settled.has(i)}
          isActive={activeNode === i}
        />
      ))}
    </group>
  );
};


const DijkstraVisualizer = ({ isPlaying, speed, stepTrigger }: DijkstraVisualizerProps) => {
  return (
    <div className="w-full h-full bg-[#050508] rounded-xl overflow-hidden border border-surface relative">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <color attach="background" args={['#050508']} />
        <DijkstraLogic isPlaying={isPlaying} speed={speed} stepTrigger={stepTrigger} />
        <OrbitControls enablePan={false} maxDistance={15} minDistance={3} />
      </Canvas>
    </div>
  );
};

export default DijkstraVisualizer;