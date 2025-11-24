import { useState } from 'react';
import HomePage from './components/HomePage';
import ResumeOptimizer from './components/ResumeOptimizer';

function App() {
  const [showOptimizer, setShowOptimizer] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen transition-colors duration-500">
        {!showOptimizer ? (
          <HomePage
            onStart={() => setShowOptimizer(true)}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        ) : (
          <ResumeOptimizer
            onBack={() => setShowOptimizer(false)}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
        )}
      </div>
    </div>
  );
}

export default App;
