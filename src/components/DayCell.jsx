export function DayCell({ dayNumber, fullDate, noteContent, onClick, isCurrentMonth }) {
  if (!dayNumber) {
    return <div className="aspect-square"></div>;
  }

  const getCellColor = () => {
    if (!noteContent) return '';
    
    if (noteContent.includes('+')) {
      return 'bg-green-500 text-white hover:bg-green-600';
    }
    if (noteContent.includes('-')) {
      return 'bg-red-500 text-white hover:bg-red-600';
    }
    return '';
  };

  const cellColor = getCellColor();
  const isToday = fullDate === new Date().toISOString().split('T')[0];
  const hasNote = noteContent && noteContent.trim().length > 0;

  return (
    <div className="relative group">
      <button
        onClick={() => onClick(fullDate, noteContent)}
        className={`
          aspect-square
          w-full
          flex items-center justify-center
          rounded-lg
          transition-all duration-200
          font-medium
          border-2
          ${isCurrentMonth 
            ? 'border-gray-200 dark:border-gray-700' 
            : 'border-transparent opacity-50'
          }
          ${cellColor || 'bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100'}
          ${isToday && !cellColor ? 'ring-2 ring-blue-500 ring-offset-2' : ''}
          cursor-pointer
          focus:outline-none focus:ring-2 focus:ring-blue-500
        `}
      >
        <span className="text-sm">{dayNumber}</span>
      </button>
      
      {/* Tooltip */}
      {hasNote && (
        <div className="
          absolute
          bottom-full
          left-1/2
          transform
          -translate-x-1/2
          mb-2
          px-3
          py-2
          bg-gray-900
          dark:bg-gray-100
          text-white
          dark:text-gray-900
          text-sm
          rounded-lg
          shadow-xl
          max-w-[200px]
          min-w-[120px]
          z-50
          opacity-0
          group-hover:opacity-100
          pointer-events-none
          transition-opacity
          duration-200
          whitespace-pre-wrap
          break-words
          text-left
        ">
          <div className="max-w-[200px]">
            {noteContent}
          </div>
          {/* Tooltip arrow */}
          <div className="
            absolute
            top-full
            left-1/2
            transform
            -translate-x-1/2
            border-4
            border-transparent
            border-t-gray-900
            dark:border-t-gray-100
          "></div>
        </div>
      )}
    </div>
  );
}

