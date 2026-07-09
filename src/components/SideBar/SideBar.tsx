import React, { useState } from 'react';
import AddSoundDialog from './AddSoundDialog';
import DeleteSoundDialog from './DeleteSoundDialog';
import ChangeScheduleDialog from './ChangeScheduleDialog';
import './Sidebar.css';
import { BiTrash } from 'react-icons/bi';
import { BsArrowRepeat } from "react-icons/bs";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [showAdd, setShowAdd] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [showChange, setShowChange] = useState(false);

  if (!isOpen) return null;
  return (
    <>
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2 className="sidebar-title">Управление мелодиями</h2>
          <button className="sidebar-close" onClick={onClose}>×</button>
        </div>
        <div className="sidebar-body">
          <button className="sidebar-btn sidebar-btn-add" onClick={() => setShowAdd(true)}>
            <span className="sidebar-btn-icon">+</span>
            Добавить мелодию
          </button>
          <button className="sidebar-btn sidebar-btn-delete" onClick={() => setShowDelete(true)}>
            <span className="sidebar-btn-icon"><BiTrash /></span>
            Удалить мелодию
          </button>
          <button className='sidebar-btn sidebar-btn-change' onClick={() => setShowChange(true)}>
            <span className="sidebar-btn-icon"><BsArrowRepeat /></span>
            Заменить расписание
          </button>
        </div>
      </aside>

      <AddSoundDialog isOpen={showAdd} onClose={() => setShowAdd(false)} />
      <DeleteSoundDialog isOpen={showDelete} onClose={() => setShowDelete(false)} />
      <ChangeScheduleDialog isOpen={showChange} onClose={() => setShowChange(false)} />
    </>
  );
}