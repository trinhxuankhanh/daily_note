import { useState } from 'react';
import { ThemeToggle } from './components/ThemeToggle';
import { InputSection } from './components/InputSection';
import { Calendar } from './components/Calendar';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [dailyNotes, setDailyNotes] = useLocalStorage('daily_notes', {});

  const handleNoteSave = (updatedNotes) => {
    setDailyNotes(updatedNotes);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <ThemeToggle />
      
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Daily Note
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track your daily thoughts and activities
          </p>
        </header>

        <InputSection onSave={handleNoteSave} />
        <Calendar />
      </div>
    </div>
  );
}

export default App;

