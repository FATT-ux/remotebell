// components/DayCard/DayCard.tsx
import React, { useState } from "react";
import axios from "axios";
import trashPng from '../../assets/trash.png';
import PopUp from "../PopUp/PopUp";
import WarnDel from "../WarnDel";
import './DayCard.css';

interface DayCardProps {
  day: string;
  dayIndex: number;
  dayRu: string;
  events: any[];
}

interface Event {
  time: string;
  filepath: string;
  duration: number;
}

interface DeleteData {
  time: string;
  index: number;
}

export default function DayCard({ day, dayIndex, dayRu, events }: DayCardProps) {
  const [currentEvents, setCurrentEvents] = useState<Event[]>(events);
  const [isPopUpOpen, setIsPopUpOpen] = useState(false);
  const [isWarnOpen, setIsWarnOpen] = useState(false);
  const [deleteData, setDeleteData] = useState<DeleteData | null>(null);

  const handleOpenPopUp = () => setIsPopUpOpen(true);
  const handleClosePopUp = () => setIsPopUpOpen(false);

  const handleDeleteClick = (eventTime: string, index: number) => {
    setDeleteData({ time: eventTime, index });
    setIsWarnOpen(true);
  };

  const handleDeleteConfirm = async (eventTime: string, index: number) => {
    try {
      await axios.delete(`/api/schedules/days/events?day=${day}&time=${eventTime}`);
      
      // Remove event from list
      const newEvents = currentEvents.filter((_, i) => i !== index);
      setCurrentEvents(newEvents);
      
      setIsWarnOpen(false);
      setDeleteData(null);
    } catch (error) {
      console.error('Failed to delete event:', error);
    }
  };

  const handleAddEvent = (newEvent: Event) => {
    setCurrentEvents([...currentEvents, newEvent]);
  };

  return (
    <div className="day-card">
      <h2 className="day-card-title">{dayRu}</h2>
      
      <ul className="day-card-list">
        {currentEvents.map((event, index) => (
          <li className="day-card-item" key={index}>
            <span className="day-card-event">
              Время {event.time}, {event.filepath}, {event.duration} сек.
            </span>
            <button
              className="day-card-delete-btn"
              onClick={() => handleDeleteClick(event.time, index)}
              aria-label="Delete event"
            >
              <img src={trashPng} alt="Delete" className="day-card-trash" />
            </button>
            <hr className="day-card-divider" />
          </li>
        ))}
      </ul>

      <button className="btn btn-add" onClick={handleOpenPopUp}>
        Добавить
      </button>

      {/* PopUp Dialog */}
      <PopUp
        isOpen={isPopUpOpen}
        onClose={handleClosePopUp}
        day={day}
        dayRu={dayRu}
        addEvent={handleAddEvent}
      />

      {/* Warning Delete Dialog */}
      {isWarnOpen && deleteData && (
        <WarnDel
          isOpen={isWarnOpen}
          onClose={() => {
            setIsWarnOpen(false);
            setDeleteData(null);
          }}
          onConfirm={() => handleDeleteConfirm(deleteData.time, deleteData.index)}
          eventTime={deleteData.time}
        />
      )}
    </div>
  );
}