import React from 'react';
import { useTheme } from '../context/ThemeContext';

const withTheme = (WrappedComponent) => {
  return function ThemedComponent(props) {
    const { theme } = useTheme();

    const themeClass = theme === 'dark' ? 'dark bg-gray-900 text-white' : 'bg-white text-gray-900';

    return (
      <div className={`min-h-screen transition-colors duration-300 ${themeClass}`}>
        <WrappedComponent {...props} />
      </div>
    );
  };
};

export default withTheme;
