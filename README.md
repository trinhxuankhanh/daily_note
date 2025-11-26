# Daily Note - React + Vite + TailwindCSS

A beautiful, modern daily note-taking web application with calendar visualization and dark mode support.

## Features

- 📝 **Daily Note Input**: Save notes for any date with a simple text input
- 📅 **Monthly Calendar**: Visual calendar showing all your notes
- 🎨 **Color Coding**: 
  - Green cells for notes containing "+" (positive)
  - Red cells for notes containing "-" (negative)
- 🌓 **Dark/Light Mode**: Toggle between themes with persistent storage
- 💾 **LocalStorage Persistence**: All your notes are saved locally in your browser
- ✏️ **Edit Notes**: Click any day to view and edit its note

## Project Structure

```
src/
  components/
    Calendar.jsx      # Main calendar component
    DayCell.jsx       # Individual day cell component
    InputSection.jsx  # Daily note input form
    ThemeToggle.jsx   # Dark/light mode toggle
  hooks/
    useLocalStorage.js # Custom hook for localStorage
  utils/
    date.js           # Date utility functions
  App.jsx             # Main app component
  main.jsx            # Application entry point
index.css             # Global styles with Tailwind
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Usage

1. **Adding Notes**: 
   - Select a date using the date picker
   - Enter your note in the text area
   - Click "Save Note" or press Cmd/Ctrl + Enter
   - Use "+" in your note to mark it as positive (green)
   - Use "-" in your note to mark it as negative (red)

2. **Viewing Calendar**:
   - The calendar displays the current month
   - Days with notes are color-coded based on content
   - Click any day to view or edit its note

3. **Theme Toggle**:
   - Click the theme toggle button in the top-right corner
   - Your preference is saved automatically

## Data Storage

All notes are stored in browser localStorage under the key `"daily_notes"` in the following format:

```json
{
  "2024-01-15": "Had a great day +",
  "2024-01-16": "Feeling tired -",
  "2024-01-17": "Regular note"
}
```

The theme preference is stored under the key `"theme"` as either `"dark"` or `"light"`.

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Inter Font** - Clean, modern typography

## Browser Support

Works in all modern browsers that support:
- ES6+ JavaScript
- localStorage API
- CSS Grid

## License

MIT

