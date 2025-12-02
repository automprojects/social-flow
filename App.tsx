import React, { useState, useEffect } from 'react';
import { TextEditor } from './components/TextEditor';
import { PostPreview } from './components/PostPreview';
import { PenLine, Github, Info, AlertCircle, Sun, Moon } from 'lucide-react';

const STORAGE_KEY = 'socialflow_content_v1';
const THEME_KEY = 'socialflow_theme_v1';

const App: React.FC = () => {
  const [content, setContent] = useState<string>('');
  const [charCount, setCharCount] = useState(0);
  const [wordCount, setWordCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving'>('saved');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  // Load initial content and theme
  useEffect(() => {
    // Content
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setContent(saved);
    }
    
    // Theme
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    } else {
      // Default to dark or system preference? Let's default to dark as per original design
      setTheme('dark');
      document.documentElement.classList.add('dark');
    }

    setIsLoaded(true);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem(THEME_KEY, newTheme);
    document.documentElement.classList.toggle('dark');
  };

  // Update handler from Editor
  const handleEditorUpdate = (newHtml: string, chars: number, words: number) => {
    setContent(newHtml);
    setCharCount(chars);
    setWordCount(words);
    setSaveStatus('saving');
  };

  // Debounced Auto-save
  useEffect(() => {
    if (!isLoaded) return;

    const timer = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, content);
      setSaveStatus('saved');
    }, 1000);

    return () => clearTimeout(timer);
  }, [content, isLoaded]);

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-black selection:bg-indigo-500/30 transition-colors duration-300">
      
      {/* Header */}
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-black/50 backdrop-blur-md sticky top-0 z-30 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <PenLine className="text-white" size={20} />
            </div>
            <h1 className="text-xl font-bold text-zinc-900 dark:text-white tracking-tight">Social<span className="text-indigo-500">Flow</span></h1>
          </div>
          
          <div className="flex items-center gap-4">
             <button 
              onClick={toggleTheme}
              className="p-2 rounded-full text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 transition-colors"
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 transition-colors">
               <div className={`w-2 h-2 rounded-full ${saveStatus === 'saved' ? 'bg-green-500' : 'bg-yellow-500 animate-pulse'}`}></div>
               <span className="text-xs text-zinc-600 dark:text-zinc-400 font-medium">
                 {saveStatus === 'saved' ? 'Draft Saved' : 'Saving...'}
               </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Intro / Banner (Mobile Only) */}
        <div className="lg:hidden mb-6 p-4 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-500/30 rounded-lg flex gap-3">
          <Info className="text-indigo-500 dark:text-indigo-400 shrink-0" size={20} />
          <p className="text-sm text-indigo-800 dark:text-indigo-200">
            Write, format, and preview your posts before you share them. 
            All changes are saved automatically to your device.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Editor Column */}
          <div className="flex flex-col gap-4 order-2 lg:order-1">
             <div className="hidden lg:flex items-center justify-between mb-1">
                <h2 className="text-lg font-semibold text-zinc-800 dark:text-zinc-200">Editor</h2>
                <div className="text-xs text-zinc-500 flex items-center gap-1">
                   <AlertCircle size={12} />
                   <span>Supports Markdown shortcuts</span>
                </div>
             </div>
             
             <TextEditor 
                content={content} 
                onChange={handleEditorUpdate}
                theme={theme}
             />

             {/* Tips Section */}
             <div className="mt-4 p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/30 text-sm text-zinc-500 dark:text-zinc-400 transition-colors">
                <h3 className="text-zinc-800 dark:text-zinc-200 font-medium mb-2">Keyboard Shortcuts</h3>
                <div className="grid grid-cols-2 gap-y-2 gap-x-4">
                  <div className="flex justify-between"><span>Bold</span> <kbd className="font-mono bg-zinc-100 dark:bg-zinc-800 px-1 rounded text-xs border border-zinc-200 dark:border-zinc-700">Cmd+B</kbd></div>
                  <div className="flex justify-between"><span>Italic</span> <kbd className="font-mono bg-zinc-100 dark:bg-zinc-800 px-1 rounded text-xs border border-zinc-200 dark:border-zinc-700">Cmd+I</kbd></div>
                  <div className="flex justify-between"><span>Heading 1</span> <kbd className="font-mono bg-zinc-100 dark:bg-zinc-800 px-1 rounded text-xs border border-zinc-200 dark:border-zinc-700"># Space</kbd></div>
                  <div className="flex justify-between"><span>Bullet List</span> <kbd className="font-mono bg-zinc-100 dark:bg-zinc-800 px-1 rounded text-xs border border-zinc-200 dark:border-zinc-700">- Space</kbd></div>
                </div>
             </div>
          </div>

          {/* Preview Column */}
          <div className="order-1 lg:order-2 lg:h-[65vh]">
             <PostPreview 
                content={content} 
                characterCount={charCount} 
                wordCount={wordCount} 
              />
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-black py-6 transition-colors mt-auto">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <p>© {new Date().getFullYear()} SocialFlow. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-zinc-900 dark:hover:text-white transition-colors flex items-center gap-2">
              <Github size={16} />
              <span>GitHub</span>
            </a>
            <span className="hidden md:inline text-zinc-300 dark:text-zinc-700">|</span>
             <p>Built with React & TipTap</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;