// components/Sidebar/AddSoundDialog.tsx
import React, { useState } from 'react';
import Dialog from '../Dialog/Dialog';
import './AddSoundDialog.css';

interface AddSoundDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AddSoundDialog({ isOpen, onClose }: AddSoundDialogProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async () => {
    if (!file) return;
    setUploading(true);
    try {
      // Your API call here
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Uploading:', file.name);
      onClose();
      setFile(null);
    } finally {
      setUploading(false);
    }
  };

  return (
    <Dialog isOpen={isOpen} onClose={onClose} title="Добавить мелодию" size="md">
      <div className="add-content">
        <div className="upload-area">
          <input
            type="file"
            id="file-input"
            className="file-input"
            onChange={e => setFile(e.target.files?.[0] || null)}
            accept=".mp3,.wav,.ogg"
          />
          <label htmlFor="file-input" className="file-label">
            <span className="file-icon">📁</span>
            <span className="file-text">{file ? file.name : 'Выберите файл'}</span>
            <span className="file-hint">
              {file ? 'Кликните чтобы изменить' : 'MP3, WAV, OGG до 10MB'}
            </span>
          </label>
        </div>
        {file && (
          <div className="file-info">
            <p className="file-name">{file.name}</p>
            <p className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
          </div>
        )}
        <div className="add-actions">
          <button className="btn-cancel" onClick={onClose}>Отмена</button>
          <button 
            className="btn-submit" 
            onClick={handleSubmit}
            disabled={!file || uploading}
          >
            {uploading ? 'Загрузка...' : 'Добавить'}
          </button>
        </div>
      </div>
    </Dialog>
  );
}