'use client';

import { useState, useEffect, useRef } from 'react';

const Timer = () => {
  // Timer presets
  const presets = [
    { id: 1, name: 'Pomodoro', work: 25, break: 5, color: 'bg-red-500' },
    { id: 2, name: 'Extended', work: 30, break: 10, color: 'bg-blue-500' },
    { id: 3, name: 'Custom', work: 25, break: 5, custom: true, color: 'bg-purple-500' }
  ];

  // State
  const [activePreset, setActivePreset] = useState(presets[0]);
  const [isActive, setIsActive] = useState(false);
  const [isWorkPhase, setIsWorkPhase] = useState(true);
  const [secondsLeft, setSecondsLeft] = useState(activePreset.work * 60);
  const [customWork, setCustomWork] = useState(25);
  const [customBreak, setCustomBreak] = useState(5);
  const audioRef = useRef(null);

  // Timer logic
  useEffect(() => {
    setSecondsLeft(isWorkPhase ? activePreset.work * 60 : activePreset.break * 60);
  }, [activePreset, isWorkPhase]);

  useEffect(() => {
    let interval = null;
    
    if (isActive && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft(secondsLeft - 1);
      }, 1000);
    } else if (isActive && secondsLeft === 0) {
      audioRef.current.play();
      setIsWorkPhase(!isWorkPhase);
      setSecondsLeft(isWorkPhase ? activePreset.break * 60 : activePreset.work * 60);
    }
    
    return () => clearInterval(interval);
  }, [isActive, secondsLeft, isWorkPhase, activePreset]);

  // Format time display
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Handle preset selection
  const handlePresetSelect = (preset) => {
    if (isActive) return;
    
    if (preset.custom) {
      setActivePreset({
        ...preset,
        work: customWork,
        break: customBreak
      });
    } else {
      setActivePreset(preset);
    }
    setIsWorkPhase(true);
    setSecondsLeft(preset.work * 60);
  };

  // Handle custom time changes
  const handleCustomTimeChange = (type, value) => {
    const numValue = parseInt(value) || 1;
    if (numValue < 1 || numValue > 60) return;

    if (type === 'work') {
      setCustomWork(numValue);
      if (activePreset.custom) {
        setActivePreset({...activePreset, work: numValue});
        setSecondsLeft(numValue * 60);
      }
    } else {
      setCustomBreak(numValue);
      if (activePreset.custom) {
        setActivePreset({...activePreset, break: numValue});
      }
    }
  };

  // Timer controls
  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    setIsWorkPhase(true);
    setSecondsLeft(activePreset.work * 60);
  };

  return (
    <div className="max-w-md mx-auto">
      {/* Timer Display */}
      <div className={`${activePreset.color} rounded-full w-64 h-64 mx-auto mb-8 flex items-center justify-center shadow-lg`}>
        <div className="bg-gray-900 rounded-full w-60 h-60 flex flex-col items-center justify-center">
          <div className="text-5xl font-mono font-bold text-white">
            {formatTime(secondsLeft)}
          </div>
          <div className="text-lg font-medium text-gray-300 mt-2">
            {isWorkPhase ? 'FOCUS TIME' : 'BREAK TIME'}
          </div>
        </div>
      </div>

      {/* Preset Selector */}
      <div className="flex justify-center space-x-2 mb-8">
        {presets.map((preset) => (
          <button
            key={preset.id}
            onClick={() => handlePresetSelect(preset)}
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              activePreset.id === preset.id 
                ? `${preset.color} text-white` 
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            } ${isActive ? 'opacity-50 cursor-not-allowed' : ''}`}
            disabled={isActive}
          >
            {preset.name}
          </button>
        ))}
      </div>

      {/* Custom Time Inputs */}
      {activePreset.custom && (
        <div className="flex justify-center space-x-6 mb-8">
          <div className="flex items-center space-x-2">
            <span className="text-gray-300">Work:</span>
            <input
              type="number"
              min="1"
              max="60"
              value={customWork}
              onChange={(e) => handleCustomTimeChange('work', e.target.value)}
              className="w-16 px-2 py-1 bg-gray-800 border border-gray-700 rounded text-white text-center"
              disabled={isActive}
            />
            <span className="text-gray-300">min</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-gray-300">Break:</span>
            <input
              type="number"
              min="1"
              max="60"
              value={customBreak}
              onChange={(e) => handleCustomTimeChange('break', e.target.value)}
              className="w-16 px-2 py-1 bg-gray-800 border border-gray-700 rounded text-white text-center"
              disabled={isActive}
            />
            <span className="text-gray-300">min</span>
          </div>
        </div>
      )}

      {/* Timer Controls */}
      <div className="flex justify-center space-x-4">
        <button
          onClick={toggleTimer}
          className={`px-8 py-3 rounded-full text-lg font-medium ${
            isActive 
              ? 'bg-red-600 hover:bg-red-700' 
              : 'bg-green-600 hover:bg-green-700'
          } text-white shadow-md transition-all`}
        >
          {isActive ? 'PAUSE' : 'START'}
        </button>
        <button
          onClick={resetTimer}
          className="px-8 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-full text-lg font-medium shadow-md transition-all"
        >
          RESET
        </button>
      </div>

      {/* Audio for alerts */}
      <audio ref={audioRef} src="https://assets.mixkit.co/sfx/preview/mixkit-alarm-digital-clock-beep-989.mp3" />
    </div>
  );
};

export default Timer;