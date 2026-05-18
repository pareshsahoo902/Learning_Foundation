import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { allAlgorithms } from '../data/algorithms';
import SimulationControls from '../components/SimulationControls';
import DijkstraVisualizer from '../components/DijkstraVisualizer';
import BezierVisualizer from '../components/BezierVisualizer';
import FourierVisualizer from '../components/FourierVisualizer';

const AlgorithmPage = () => {
  const { id } = useParams();
  const algorithm = allAlgorithms.find(a => a.id === id);

  if (!algorithm) return <Navigate to="/" />;

  const [isPlaying, setIsPlaying] = React.useState(false);
  const [speed, setSpeed] = React.useState(1);
  const [stepTrigger, setStepTrigger] = React.useState(0);

  const handleStep = () => {
    setIsPlaying(false);
    setStepTrigger(prev => prev + 1);
  };

  const renderVisualizer = () => {
    switch (id) {
      case 'dijkstra': return <DijkstraVisualizer isPlaying={isPlaying} speed={speed} stepTrigger={stepTrigger} />;
      case 'bezier': return <BezierVisualizer isPlaying={isPlaying} speed={speed} stepTrigger={stepTrigger} />;
      case 'fourier': return <FourierVisualizer isPlaying={isPlaying} speed={speed} stepTrigger={stepTrigger} />;
      default: return null;
    }
  };

  return (
    <div className="flex h-[calc(100vh-4rem)] overflow-hidden">
      {/* Simulation Area - Takes up 60% of screen */}
      <div className="w-[60%] h-full relative p-4 bg-[#050508]">
        {renderVisualizer()}
        <SimulationControls
          isPlaying={isPlaying}
          onPlayPause={() => setIsPlaying(!isPlaying)}
          onStep={handleStep}
          speed={speed}
          onSpeedChange={setSpeed}
          onInjectFailure={() => console.log('fault injected')}
        />

        {/* Interaction hint */}
        <div className="absolute top-8 left-8 bg-surface/80 backdrop-blur border border-surface px-4 py-2 rounded-lg font-mono text-xs text-muted max-w-sm">
          <strong className="text-primary block mb-1">INTERACTION</strong>
          {algorithm.userInteraction}
        </div>
      </div>

      {/* Content Scroll Area - Takes up 40% */}
      <div className="w-[40%] h-full overflow-y-auto bg-surface border-l border-surface/50 p-10 custom-scrollbar">
        <div className="max-w-2xl mx-auto space-y-16 pb-20">

          <header>
            <h1 className="text-4xl font-bold text-white mb-2">{algorithm.name}</h1>
            <p className="text-primary font-mono text-sm tracking-wide uppercase">{algorithm.tagline}</p>
          </header>

          <section>
            <h2 className="text-sm font-bold tracking-widest text-muted uppercase mb-4 border-b border-surface pb-2">1. The Problem</h2>
            <h3 className="text-xl text-white font-semibold mb-3">{algorithm.problem.title}</h3>
            <p className="text-gray-300 leading-relaxed mb-4">{algorithm.problem.description}</p>
            <div className="bg-background/50 border border-surface rounded p-3 text-sm text-gray-400 font-mono">
              <span className="text-primary mr-2">Example:</span> {algorithm.problem.example}
            </div>
          </section>

          <section>
            <h2 className="text-sm font-bold tracking-widest text-muted uppercase mb-4 border-b border-surface pb-2">2. Visual Intuition</h2>
            <p className="text-gray-300 leading-relaxed italic border-l-2 border-primary pl-4">{algorithm.visualScene}</p>
          </section>

          <section>
            <h2 className="text-sm font-bold tracking-widest text-muted uppercase mb-4 border-b border-surface pb-2">3. Step-by-Step</h2>
            <div className="space-y-4">
              {algorithm.stepByStep.map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-6 h-6 rounded-full bg-surface border border-primary flex items-center justify-center text-xs text-primary shrink-0 mt-0.5">{idx + 1}</div>
                  <div>
                    <h4 className="text-white font-medium mb-1">{step.title}</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-sm font-bold tracking-widest text-muted uppercase mb-4 border-b border-surface pb-2">4. Internal Mechanics</h2>
            <p className="text-gray-300 leading-relaxed">{algorithm.internalMechanics}</p>
          </section>

          <section>
            <h2 className="text-sm font-bold tracking-widest text-muted uppercase mb-4 border-b border-surface pb-2">5. Mathematical Foundation</h2>
            <div className="bg-background border border-surface rounded-lg p-6 mb-4">
              <code className="text-secondary text-lg block text-center font-mono">{algorithm.mathematics.formula}</code>
            </div>
            <p className="text-gray-300 leading-relaxed text-sm">{algorithm.mathematics.explanation}</p>
          </section>

          <section>
            <h2 className="text-sm font-bold tracking-widest text-muted uppercase mb-4 border-b border-surface pb-2">6. Production Systems</h2>
            <ul className="grid grid-cols-2 gap-3">
              {algorithm.productionUseCases.map((useCase, idx) => (
                <li key={idx} className="bg-background border border-surface rounded px-3 py-2 text-sm text-gray-300 flex items-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-accent mr-2"></div>
                  {useCase}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-sm font-bold tracking-widest text-error uppercase mb-4 border-b border-surface pb-2">7. Failure Modes</h2>
            <p className="text-gray-300 leading-relaxed">{algorithm.failureScenarios}</p>
          </section>

          <section>
            <h2 className="text-sm font-bold tracking-widest text-muted uppercase mb-4 border-b border-surface pb-2">8. Optimizations</h2>
            <p className="text-gray-300 leading-relaxed">{algorithm.optimization}</p>
          </section>

          <section className="bg-primary/5 border border-primary/20 rounded-xl p-6">
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Challenge Mode</h2>
            <p className="text-white">{algorithm.challenge}</p>
          </section>

        </div>
      </div>
    </div>
  );
};

export default AlgorithmPage;
