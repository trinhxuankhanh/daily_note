import { useState, useEffect } from 'react';
import { getTodayDate, formatDate } from '../utils/date';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function InputSection({ onSave }) {
  const [dailyNotes, setDailyNotes] = useLocalStorage('daily_notes', {});
  const [inputValue, setInputValue] = useState('');
  const [selectedDate, setSelectedDate] = useState(getTodayDate());

  // Load today's note on mount
  useEffect(() => {
    if (dailyNotes[selectedDate]) {
      setInputValue(dailyNotes[selectedDate]);
    }
  }, []);

  const handleSave = () => {
    if (!inputValue.trim()) return;

    const updatedNotes = {
      ...dailyNotes,
      [selectedDate]: inputValue.trim(),
    };
    setDailyNotes(updatedNotes);
    setInputValue('');
    
    if (onSave) {
      onSave(updatedNotes);
    }
  };

  const handleDateChange = (e) => {
    const newDate = e.target.value;
    setSelectedDate(newDate);
    // Load existing note for the selected date
    setInputValue(dailyNotes[newDate] || '');
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-8">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <label
          htmlFor="date-input"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
        >
          Select Date
        </label>
        <input
          id="date-input"
          type="date"
          value={selectedDate}
          onChange={handleDateChange}
          className="w-full px-4 py-2 mb-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        />
        
        <label
          htmlFor="note-input"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
        >
          Daily Note
        </label>
        <textarea
          id="note-input"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter your note here... (Use + for positive, - for negative)"
          className="w-full px-4 py-3 mb-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 resize-none"
          rows="4"
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
              handleSave();
            }
          }}
        />
        
        <button
          onClick={handleSave}
          className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Save Note
        </button>
      </div>
    </div>
  );
}

