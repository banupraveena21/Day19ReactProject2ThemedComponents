import React from 'react';
import Home from './pages/Home';
import withTheme from './components/withTheme';
import { useTheme } from './context/ThemeContext';

const ThemedHome = withTheme(Home);

function App() {
  const { toggleTheme, theme } = useTheme();

  return (
    <div>
      <div className="p-4 flex justify-end">
        <button
          onClick={toggleTheme}
          className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600 transition"
        >
          Toggle to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
      </div>
      <ThemedHome />
    </div>
  );
}

export default App;
