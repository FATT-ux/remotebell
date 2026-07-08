// components/Sidebar/DeleteSoundDialog.tsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Dialog from '../Dialog/Dialog';
import { AudioList } from '../common/AudioList';
import ConfirmDialog from './ConfirmDialog';
import './DeleteSoundDialog.css';

interface DeleteSoundDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DeleteSoundDialog({ isOpen, onClose }: DeleteSoundDialogProps) {
  const [files, setFiles] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [deleteFile, setDeleteFile] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      const fetchFiles = async () => {
        setLoading(true);
        try {
          const res = await axios.get<{ files: string[] }>('/api/audio-files');
          setFiles(res.data.files);
        } catch (err) {
          console.warn('Failed to fetch:', err);
        } finally {
          setLoading(false);
        }
      };
      fetchFiles();
    }
  }, [isOpen]);

  const handleDelete = async () => {
    if (!deleteFile) return;
    // Your delete API call
    console.log('Deleting:', deleteFile);
    setFiles(prev => prev.filter(f => f !== deleteFile));
    setDeleteFile(null);
  };

  return (
    <>
      <Dialog 
        isOpen={isOpen} 
        onClose={onClose} 
        title="Удалить мелодию"
        size="md"
      >
        <AudioList 
          files={files} 
          loading={loading}
          onDelete={setDeleteFile}
          emptyMessage="Нет доступных мелодий"
        />
        <div className="delete-actions">
          <button className="delete-cancel" onClick={onClose}>Отмена</button>
        </div>
      </Dialog>

      <ConfirmDialog
        isOpen={!!deleteFile}
        onClose={() => setDeleteFile(null)}
        onConfirm={handleDelete}
        fileName={deleteFile}
      />
    </>
  );
}