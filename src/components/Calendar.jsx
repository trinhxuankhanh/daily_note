import { useState, useEffect } from 'react';
import { DayCell } from './DayCell';
import {
  getDaysInMonth,
  getFirstDayOfMonth,
  getMonthName,
  formatDate,
  parseDate,
} from '../utils/date';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [dailyNotes, setDailyNotes] = useLocalStorage('daily_notes', {});
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedNote, setSelectedNote] = useState('');
  const [editNote, setEditNote] = useState('');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  // Get previous month's days to fill the first week
  const prevMonth = month === 0 ? 11 : month - 1;
  const prevYear = month === 0 ? year - 1 : year;
  const daysInPrevMonth = getDaysInMonth(prevYear, prevMonth);

  const handleDayClick = (date, noteContent) => {
    setSelectedDate(date);
    setSelectedNote(noteContent || '');
    setEditNote(noteContent || '');
  };

  const handleSaveNote = () => {
    if (!selectedDate) return;

    const updatedNotes = {
      ...dailyNotes,
      [selectedDate]: editNote.trim(),
    };
    setDailyNotes(updatedNotes);
    setSelectedDate(null);
    setSelectedNote('');
    setEditNote('');
  };

  const handleDeleteNote = () => {
    if (!selectedDate) return;

    const updatedNotes = { ...dailyNotes };
    delete updatedNotes[selectedDate];
    setDailyNotes(updatedNotes);
    setSelectedDate(null);
    setSelectedNote('');
    setEditNote('');
  };

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  // Build calendar grid
  const calendarDays = [];

  // Previous month's trailing days
  for (let i = firstDay - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    const date = new Date(prevYear, prevMonth, day);
    const dateString = formatDate(date);
    calendarDays.push({
      dayNumber: day,
      fullDate: dateString,
      noteContent: dailyNotes[dateString] || '',
      isCurrentMonth: false,
    });
  }

  // Current month's days
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const dateString = formatDate(date);
    calendarDays.push({
      dayNumber: day,
      fullDate: dateString,
      noteContent: dailyNotes[dateString] || '',
      isCurrentMonth: true,
    });
  }

  // Next month's leading days to fill the grid
  const totalCells = calendarDays.length;
  const remainingCells = 42 - totalCells; // 6 weeks * 7 days
  for (let day = 1; day <= remainingCells; day++) {
    const nextMonth = month === 11 ? 0 : month + 1;
    const nextYear = month === 11 ? year + 1 : year;
    const date = new Date(nextYear, nextMonth, day);
    const dateString = formatDate(date);
    calendarDays.push({
      dayNumber: day,
      fullDate: dateString,
      noteContent: dailyNotes[dateString] || '',
      isCurrentMonth: false,
    });
  }

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        {/* Calendar Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={handlePrevMonth}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Previous month"
          >
            <svg
              className="w-5 h-5 text-gray-600 dark:text-gray-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
              {getMonthName(month)} {year}
            </h2>
            <button
              onClick={handleToday}
              className="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              Today
            </button>
          </div>

          <button
            onClick={handleNextMonth}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Next month"
          >
            <svg
              className="w-5 h-5 text-gray-600 dark:text-gray-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        {/* Week Days Header */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {weekDays.map((day) => (
            <div
              key={day}
              className="text-center text-sm font-semibold text-gray-600 dark:text-gray-400 py-2"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {calendarDays.map((dayData, index) => (
            <DayCell
              key={`${dayData.fullDate}-${index}`}
              dayNumber={dayData.dayNumber}
              fullDate={dayData.fullDate}
              noteContent={dayData.noteContent}
              onClick={handleDayClick}
              isCurrentMonth={dayData.isCurrentMonth}
            />
          ))}
        </div>
      </div>

      {/* Note Edit Modal */}
      {selectedDate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                {formatDate(parseDate(selectedDate))}
              </h3>
              <button
                onClick={() => {
                  setSelectedDate(null);
                  setSelectedNote('');
                  setEditNote('');
                }}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                aria-label="Close"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <textarea
              value={editNote}
              onChange={(e) => setEditNote(e.target.value)}
              placeholder="Enter your note here... (Use + for positive, - for negative)"
              className="w-full px-4 py-3 mb-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 resize-none"
              rows="6"
            />

            <div className="flex gap-2">
              <button
                onClick={handleSaveNote}
                className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
              >
                Save
              </button>
              {selectedNote && (
                <button
                  onClick={handleDeleteNote}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

