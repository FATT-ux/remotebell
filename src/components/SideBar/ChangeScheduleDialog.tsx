import React, { useEffect, useState } from 'react'
import './ChangeScheduleDialog.css'
import Dialog from '../Dialog/Dialog';
import axios from 'axios';

interface ChangeScheduleDialogProps {
    isOpen: boolean,
    onClose: () => void;
}

export default function ChangeScheduleDialog({isOpen, onClose}: ChangeScheduleDialogProps) {
    const [files, setFiles] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentFile, setCurrentFile] = useState<string>('schedules.json');

    useEffect(() =>{
        const getData = async () => {
            try{
                const res = await axios.get('/api/schedule-files');
                setFiles(res.data.files || []);
            }catch(err){
                console.warn('Список расписаний не был загружен', err)
            } finally{
                setIsLoading(false);
            }
        }
        getData();
    },[isOpen])

     const handleSelectFile = async (filename: string) => {
        try {
            await axios.post(`/api/schedule-files/load?filename=${encodeURIComponent(filename)}`);
            window.location.reload();
            onClose(); 
        } catch (err) {
            console.error('Ошибка загрузки:', err);
            alert('Не удалось загрузить расписание');
        }
    };

  return (
    <>
    <Dialog 
            isOpen={isOpen} 
            onClose={onClose} 
            title="Заменить расписание"
            size="md"
          >

            <div className="schedule-files">
                {isLoading ? (
                    <div>Загрузка расписаний...</div>
                ) : (
                    <div className="files-list">
                        {files.length > 0 ? (
                            files.map((filename) => (
                                <div key={filename} className="file-item" onClick={() => handleSelectFile(filename)}>
                                    <span className="file-name">{filename}</span>
                                </div>
                            ))
                        ) : (
                            <div>Нет доступных файлов расписания</div>
                        )}
                    </div>
                )}
            
            <div className="change-actions">
              <button className="change-cancel" onClick={onClose}>Отмена</button>
            </div>
        </div> 
    </Dialog>
    </>
  )
}
