// components/PopUp/PopUp.tsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import Dialog from '../Dialog/Dialog';
import { AudioList } from '../common/AudioList';
import 'react-toastify/dist/ReactToastify.css';
import './PopUp.css';

interface PopUpProps {
  isOpen: boolean;
  onClose: () => void;
  day: string;
  dayRu: string;
  events?: any[];
  addEvent?: (event: any) => void;
}

export default function PopUp({ 
  isOpen, 
  onClose, 
  day, 
  dayRu, 
  addEvent 
}: PopUpProps) {
  const [time, setTime] = useState('');
  const [duration, setDuration] = useState('');
  const [selectedSound, setSelectedSound] = useState('');
  const [audioFiles, setAudioFiles] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Fetch audio files when dialog opens
  useEffect(() => {
    if (isOpen) {
      const getAudioFiles = async () => {
        setLoading(true);
        try {
          const res = await axios.get<{ files: string[] }>('/api/audio-files');
          setAudioFiles(res.data.files);
        } catch (err) {
          console.warn('Failed to fetch audio files:', err);
          toast.error('Ошибка загрузки аудиофайлов');
        } finally {
          setLoading(false);
        }
      };
      getAudioFiles();
    }
  }, [isOpen]);

  const handleSubmit = async () => {
    // Validation
    if (!time || !duration || !selectedSound) {
      toast.error('Заполните все поля');
      return;
    }

    setSubmitting(true);
    try {
      const res = await axios.post('/api/schedules/days/events', {
        day: day,
        time: time,
        filepath: selectedSound,
        duration: Number(duration)
      });

      toast.success('Событие добавлено');

      if (addEvent) {
        addEvent({
          time: time,
          filepath: selectedSound,
          duration: Number(duration)
        });
      }

      // Reset form
      setTime('');
      setDuration('');
      setSelectedSound('');
      onClose();
    } catch (err) {
      toast.error('Ошибка при добавлении события');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  // Custom render for audio items with selection
  const renderAudioItem = (file: string) => {
    const isSelected = selectedSound === file;
    return (
      <div 
        key={file}
        className={`popup-audio-item ${isSelected ? 'popup-audio-item-selected' : ''}`}
        onClick={() => setSelectedSound(file)}
      >
        <p className="popup-audio-name">{file.replace('.mp3', '')}</p>
        <audio 
          className="popup-audio-player" 
          controls 
          src={`/audio/${file}`}
          onClick={(e) => e.stopPropagation()}
        />
        {isSelected && (
          <span className="popup-audio-check">✓</span>
        )}
      </div>
    );
  };

  return (
    <>
      <Dialog
        isOpen={isOpen}
        onClose={onClose}
        title={dayRu}
        size="md"
        className="popup-dialog"
      >
        <div className="popup-content">
          {/* Input fields */}
          <div className="popup-fields">
            <input
              value={time}
              onChange={(e) => setTime(e.target.value)}
              type="text"
              placeholder="ЧЧ:ММ"
              maxLength={5}
              className="popup-input"
            />
            <input
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              type="number"
              placeholder="Длительность сек."
              className="popup-input"
            />
          </div>

          {/* Audio list with selection */}
          <div className="popup-audio-list">
            <h4 className="popup-audio-title">Выберите мелодию</h4>
            {loading ? (
              <div className="popup-loading">Загрузка мелодий...</div>
            ) : audioFiles.length === 0 ? (
              <p className="popup-empty">Нет доступных мелодий</p>
            ) : (
              audioFiles.map(renderAudioItem)
            )}
          </div>

          {/* Action buttons */}
          <div className="popup-actions">
            <button className="popup-btn popup-btn-cancel" onClick={onClose}>
              Отмена
            </button>
            <button 
              className="popup-btn popup-btn-submit" 
              onClick={handleSubmit}
              disabled={submitting || !time || !duration || !selectedSound}
            >
              {submitting ? 'Добавление...' : 'Добавить событие'}
            </button>
          </div>
        </div>
      </Dialog>

      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </>
  );
}