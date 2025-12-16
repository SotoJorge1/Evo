import React, { useState, useEffect } from 'react';
import { CourseData, UserPreferences } from './types';
import { generateCourse } from './services/geminiService';
import HomeView from './views/HomeView';
import CourseView from './views/CourseView';
import { Moon, Sun } from 'lucide-react';

const App: React.FC = () => {
  const [courseData, setCourseData] = useState<CourseData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleGenerateCourse = async (prefs: UserPreferences) => {
    setLoading(true);
    setError(null);
    try {
      const data = await generateCourse(prefs);
      setCourseData(data);
    } catch (err) {
      console.error(err);
      setError("Hubo un error generando el curso. Por favor intenta de nuevo.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setCourseData(null);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-primary-200 selection:text-primary-900">
      {/* Global Header / Theme Toggle */}
      <div className="absolute top-4 right-4 z-50">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full bg-white/80 dark:bg-slate-800/80 shadow-sm backdrop-blur-sm border border-gray-200 dark:border-slate-700 hover:bg-gray-100 dark:hover:bg-slate-700 transition-all text-slate-600 dark:text-slate-300"
          title={darkMode ? "Modo Claro" : "Modo Oscuro"}
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>

      <main className="flex-grow">
        {!courseData ? (
          <HomeView 
            onGenerate={handleGenerateCourse} 
            isLoading={loading} 
            error={error} 
          />
        ) : (
          <CourseView 
            course={courseData} 
            onBack={handleReset} 
          />
        )}
      </main>
    </div>
  );
};

export default App;