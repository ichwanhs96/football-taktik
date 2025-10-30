'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { GameState } from '@/types';
import { createDefaultFormation } from '@/utils/formations';
import { RecordingManager } from '@/utils/recording';
import SoccerField from './SoccerField';
import PlayerComponent from './PlayerComponent';
import BallComponent from './BallComponent';

const FIELD_BOUNDS = { width: 800, height: 520 };

export default function TacticalBoard() {
  const [gameState, setGameState] = useState<GameState>(() => {
    const { players, ball } = createDefaultFormation();
    return {
      players,
      ball,
      isRecording: false,
    };
  });

  const fieldRef = useRef<HTMLDivElement>(null);
  const recordingManager = useRef(new RecordingManager());
  const gameStateRef = useRef(gameState);

  // Keep gameStateRef in sync with gameState
  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  const handlePlayerMove = useCallback((playerId: string, x: number, y: number) => {
    setGameState(prev => ({
      ...prev,
      players: prev.players.map(player => 
        player.id === playerId 
          ? { ...player, coordinates: { x, y } }
          : player
      ),
    }));
  }, []);

  const handleBallMove = useCallback((x: number, y: number) => {
    setGameState(prev => ({
      ...prev,
      ball: { ...prev.ball, coordinates: { x, y } },
    }));
  }, []);

  const handleStartRecording = useCallback(() => {
    if (!gameStateRef.current.isRecording) {
      // Pass a callback that returns the current state
      recordingManager.current.startRecording(() => ({
        players: gameStateRef.current.players,
        ball: gameStateRef.current.ball,
      }));
      setGameState(prev => ({
        ...prev,
        isRecording: true,
        recordingStartTime: Date.now(),
      }));
    }
  }, []);

  const handleStopRecording = useCallback(() => {
    if (gameStateRef.current.isRecording) {
      recordingManager.current.stopRecording();
      setGameState(prev => ({
        ...prev,
        isRecording: false,
        recordingStartTime: undefined,
      }));
    }
  }, []);

  const handleExportGif = useCallback(async () => {
    const blob = await recordingManager.current.exportAsGif();

    if (blob) {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'tactical-sequence.gif';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  }, []);

  const handleResetFormation = useCallback(() => {
    const { players, ball } = createDefaultFormation();
    setGameState({
      players,
      ball,
      isRecording: false,
    });
  }, []);

  return (
    <div className="flex flex-col items-center gap-6 p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-gray-800">Soccer Tactical Board</h1>
      
      {/* Controls */}
      <div className="flex gap-4 flex-wrap justify-center">
        <button
          onClick={gameState.isRecording ? handleStopRecording : handleStartRecording}
          className={`px-6 py-2 rounded-lg font-semibold text-white ${
            gameState.isRecording 
              ? 'bg-red-500 hover:bg-red-600' 
              : 'bg-green-500 hover:bg-green-600'
          } transition-colors`}
        >
          {gameState.isRecording ? 'Stop Recording' : 'Start Recording'}
        </button>
        
        <button
          onClick={handleExportGif}
          disabled={recordingManager.current.getFrames().length === 0}
          className="px-6 py-2 rounded-lg font-semibold text-white bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          Export GIF
        </button>
        
        <button
          onClick={handleResetFormation}
          className="px-6 py-2 rounded-lg font-semibold text-white bg-gray-500 hover:bg-gray-600 transition-colors"
        >
          Reset Formation
        </button>
      </div>

      {/* Recording Status */}
      {gameState.isRecording && gameState.recordingStartTime && (
        <div className="flex items-center gap-2 text-red-600 font-semibold">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          Recording... ({Math.floor((Date.now() - gameState.recordingStartTime) / 1000)}s / 15s)
        </div>
      )}

      {/* Soccer Field */}
      <div>
        <SoccerField ref={fieldRef}>
          {/* Players */}
          {gameState.players.map(player => (
            <PlayerComponent
              key={player.id}
              player={player}
              onMove={handlePlayerMove}
              fieldBounds={FIELD_BOUNDS}
            />
          ))}
          
          {/* Ball */}
          <BallComponent
            ball={gameState.ball}
            onMove={handleBallMove}
            fieldBounds={FIELD_BOUNDS}
          />
        </SoccerField>
      </div>

      {/* Team Legend */}
      <div className="flex gap-8 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-team-a rounded-full border-2 border-white"></div>
          <span className="font-semibold">Team A (Blue)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-team-b rounded-full border-2 border-white"></div>
          <span className="font-semibold">Team B (Red)</span>
        </div>
      </div>

      {/* Instructions */}
      <div className="max-w-2xl text-center text-gray-600 text-sm">
        <p>
          Drag players and the ball around the field to create tactical movements. 
          Click "Start Recording" to capture your movements, then "Export GIF" to save your tactical sequence.
          Recording automatically stops after 15 seconds.
        </p>
      </div>
    </div>
  );
}