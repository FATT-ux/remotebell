// components/Alarm/AlarmComponent.tsx
import React, { useState } from 'react';
import axios from 'axios';
import './AlarmComponent.css';

interface AlarmButton {
  id: string;
  label: string;
  audioFile: string;
}

const ALARM_BUTTONS: AlarmButton[] = [
  { id: 'bomb', label: 'В здании бомба', audioFile: 'bomb.mp3' },
  { id: 'shooter', label: 'Стрелок в здании', audioFile: 'shooter.mp3' },
  { id: 'drone', label: 'Атака БПЛА', audioFile: 'guitar_vibe.mp3' },
];

export default function AlarmComponent() {
  const [activeButtonId, setActiveButtonId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<string | null>(null);

  const handleToggleAudio = async (buttonId: string, audioFile: string) => {
    // If clicking the same button, stop audio
    if (activeButtonId === buttonId) {
      setIsLoading(buttonId);
      try {
        await axios.post('/api/stop-audio');
        setActiveButtonId(null);
      } catch (error) {
        console.error('Failed to stop audio:', error);
      } finally {
        setIsLoading(null);
      }
      return;
    }

    // Otherwise, play new audio
    setIsLoading(buttonId);
    try {
      await axios.post('/api/play-audio', { filename: audioFile });
      setActiveButtonId(buttonId);
    } catch (error) {
      console.error('Failed to play audio:', error);
    } finally {
      setIsLoading(null);
    }
  };

  return (
    <div className="alarm-container">
      <div className="alarm-buttons">
        {ALARM_BUTTONS.map(({ id, label, audioFile }) => {
          const isActive = activeButtonId === id;
          const isLoadingState = isLoading === id;

          return (
            <button
              key={id}
              className={`alarm-btn ${isActive ? 'alarm-btn-active' : ''}`}
              onClick={() => handleToggleAudio(id, audioFile)}
              disabled={isLoadingState}
            >
              {isLoadingState ? (
                <span className="alarm-btn-spinner"></span>
              ) : (
                <span className="alarm-btn-label">{label}</span>
              )}
              {isActive && !isLoadingState && (
                <span className="alarm-btn-badge">●</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}