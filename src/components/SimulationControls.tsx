import React from 'react';
import { Play, Pause, SkipForward, FastForward, Activity } from 'lucide-react';

interface ControlsProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onStep: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  onInjectFailure?: () => void;
}

const SimulationControls: React.FC<ControlsProps> = ({
  isPlaying,
  onPlayPause,
  onStep,
  speed,
  onSpeedChange,
  onInjectFailure
}) => {
  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-surface/90 backdrop-blur-md border border-surface rounded-full px-6 py-3 flex items-center space-x-6 z-10 shadow-2xl">
      <button
        onClick={onPlayPause}
        className="w-10 h-10 flex items-center justify-center bg-primary text-white rounded-full hover:glow transition-all"
      >
        {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-1" />}
      </button>

      <button
        onClick={onStep}
        disabled={isPlaying}
        className="text-muted hover:text-white disabled:opacity-50 transition-colors"
        title="Step Forward"
      >
        <SkipForward size={20} />
      </button>

      <div className="w-px h-6 bg-muted/30"></div>

      <div className="flex items-center space-x-3">
        <FastForward size={16} className="text-muted" />
        <input
          type="range"
          min="0.1"
          max="3"
          step="0.1"
          value={speed}
          onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
          className="w-24 accent-primary"
        />
      </div>

      {onInjectFailure && (
        <>
          <div className="w-px h-6 bg-muted/30"></div>
          <button
            onClick={onInjectFailure}
            className="flex items-center space-x-2 text-error hover:text-error/80 transition-colors text-sm font-mono"
            title="Inject Failure / Edge Case"
          >
            <Activity size={16} />
            <span>Fault</span>
          </button>
        </>
      )}
    </div>
  );
};

export default SimulationControls;
