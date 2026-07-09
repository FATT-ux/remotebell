import React from 'react';
import { FaTrash } from "react-icons/fa";
import './AudioList.css';

interface AudioListProps {
  files: string[];
  onDelete?: (file: string) => void;
  loading?: boolean;
  emptyMessage?: string;
}

export function AudioList({ 
  files, 
  onDelete, 
  loading = false,
  emptyMessage = 'Нет доступных файлов'
}: AudioListProps) {
  if (loading) {
    return (
      <div className="audio-loading">
        <div className="spinner"></div>
        <p>Загрузка...</p>
      </div>
    );
  }

  if (files.length === 0) {
    return <p className="audio-empty">{emptyMessage}</p>;
  }

  return (
    <div className="audio-list">
      {files.map(file => (
        <div key={file} className="audio-item">
          <div className="audio-info">
            <p className="audio-name">{file.replace('.mp3', '')}</p>
            <audio controls src={`/audio/${file}`} className="audio-player" />
          </div>
          {onDelete && (
            <button 
              className="audio-delete" 
              onClick={() => onDelete(file)}
              aria-label={`Delete ${file}`}
            >
              <FaTrash />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}