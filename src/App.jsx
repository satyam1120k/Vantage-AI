import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Briefcase, FileText, ChevronRight, AlertCircle, CheckCircle2, Trophy, Loader2, Sun, Moon } from 'lucide-react';
import FileUpload from './components/FileUpload';
import { analyzeResume } from './services/api';

function App() {
  const [jd, setJd] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  // Theme state
  const [isDark, setIsDark] = useState(() => {
    // Check local storage or system preference
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return true;
  });

  // Apply theme to HTML tag
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const handleAnalyze = async () => {
    if (!jd.trim() || !file) {
      setError('Please provide both a Job Description and a Resume (PDF).');
      return;
    }
    
    setError(null);
    setLoading(true);
    
    try {
      const data = await analyzeResume(jd, file);
      setResult(data);
    } catch (err) {
      setError(err.message || 'Failed to analyze the resume.');
    } finally {
      setLoading(false);
    }
  };

  const scorePercentage = result ? Math.round(result.score * 100) : 0;
  let scoreColor = 'text-green-600 dark:text-green-400';
  let scoreBg = 'stroke-green-500 dark:stroke-green-400';
  let scoreDropShadow = 'drop-shadow-[0_0_10px_rgba(34,197,94,0.3)] dark:drop-shadow-[0_0_10px_rgba(74,222,128,0.5)]';
  if (scorePercentage < 50) {
    scoreColor = 'text-red-600 dark:text-red-400';
    scoreBg = 'stroke-red-500 dark:stroke-red-400';
    scoreDropShadow = 'drop-shadow-[0_0_10px_rgba(239,68,68,0.3)] dark:drop-shadow-[0_0_10px_rgba(248,113,113,0.5)]';
  } else if (scorePercentage < 75) {
    scoreColor = 'text-yellow-600 dark:text-yellow-400';
    scoreBg = 'stroke-yellow-500 dark:stroke-yellow-400';
    scoreDropShadow = 'drop-shadow-[0_0_10px_rgba(234,179,8,0.3)] dark:drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]';
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070914] text-slate-800 dark:text-slate-200 font-sans p-4 md:p-8 flex justify-center items-start transition-colors duration-500 relative overflow-hidden">
      
      {/* Background Ambience Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-400/20 dark:bg-brand-600/20 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen transition-colors duration-500" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-fuchsia-400/20 dark:bg-fuchsia-600/20 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen transition-colors duration-500" />
      </div>

      {/* Theme Toggle Button */}
      <button 
        onClick={() => setIsDark(!isDark)}
        className="absolute top-4 right-4 md:top-8 md:right-8 z-50 p-3 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-md text-slate-600 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400 transition-all duration-300 hover:scale-105 active:scale-95"
        aria-label="Toggle theme"
      >
        {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>

      <div className="relative z-10 w-full max-w-7xl flex flex-col items-center">
        {/* Header */}
        <header className="mb-10 lg:mb-16 text-center mt-6">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center space-x-3 mb-6 px-4 py-2 rounded-full glass-panel border-white/5 bg-white/50 dark:bg-slate-900/40"
          >
            <Trophy className="w-5 h-5 text-brand-600 dark:text-brand-400" />
            <span className="text-sm font-medium tracking-wide text-brand-700 dark:text-brand-100 uppercase">AI-Powered Evaluation</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-slate-900 dark:text-white"
          >
            Vantage <span className="text-gradient">Analyzer</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            Discover exactly how well your resume matches your dream job description and unlock AI insights to improve your chances.
          </motion.p>
        </header>

        {/* Main Content Area: Side by Side on Large Screens */}
        <div className="grid grid-cols-1 lg:grid-cols-12 w-full gap-8 xl:gap-12 transition-all duration-700 ease-in-out items-start object-top">
          
          {/* Input Panel (Left Column) */}
          <motion.div 
            layout 
            className={`glass-panel rounded-3xl p-6 md:p-8 border border-slate-200 dark:border-slate-700/50 relative overflow-hidden flex flex-col transition-all duration-700 mx-auto w-full ${result ? 'lg:col-span-5' : 'lg:col-span-12 max-w-3xl'}`}
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-500 to-fuchsia-500 opacity-80" />
            
            <h2 className="text-2xl font-bold mb-6 flex items-center text-slate-800 dark:text-white">
              <span className="p-2 bg-brand-100 dark:bg-brand-500/10 rounded-xl mr-3">
                <Briefcase className="w-6 h-6 text-brand-600 dark:text-brand-400" />
              </span>
              Requirements
            </h2>
            
            <div className="mb-6 flex-grow flex flex-col">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Job Description
              </label>
              <textarea
                value={jd}
                onChange={(e) => setJd(e.target.value)}
                className="w-full flex-grow min-h-[160px] bg-white dark:bg-slate-900/60 border border-slate-300 dark:border-slate-700 rounded-xl p-4 text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 resize-none transition-all duration-300 shadow-sm"
                placeholder="Paste the target job description here..."
              />
            </div>

            <div className="mb-8">
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                Your Resume
              </label>
              <FileUpload file={file} setFile={setFile} />
            </div>

            {error && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 flex items-start text-red-600 dark:text-red-300">
                <AlertCircle className="w-5 h-5 mr-3 shrink-0 mt-0.5" />
                <p className="text-sm font-medium">{error}</p>
              </motion.div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full py-4 px-6 rounded-xl font-bold text-white shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-slate-50 dark:focus:ring-offset-[#070914] 
              bg-gradient-to-r from-brand-600 to-fuchsia-600 hover:from-brand-500 hover:to-fuchsia-500 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed group overflow-hidden relative"
            >
              {loading && <div className="absolute inset-0 bg-white/20 animate-pulse" />}
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-3 animate-spin relative z-10" />
                  <span className="relative z-10">Analyzing Match...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-3 group-hover:animate-pulse relative z-10" />
                  <span className="relative z-10">Calculate Match Score</span>
                </>
              )}
            </button>
          </motion.div>

          {/* Results Panel (Right Column) */}
          <AnimatePresence mode="wait">
            {result && (
              <motion.div
                key="results"
                initial={{ opacity: 0, x: 20, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7 flex flex-col gap-6 w-full"
              >
                {/* Score & Summary Card */}
                <div className="glass-panel p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-700/50 flex flex-col md:flex-row items-center gap-6 md:gap-10 shadow-xl bg-gradient-to-br from-white to-slate-50 dark:from-slate-900/80 dark:to-slate-900/40 relative overflow-hidden">
                   <div className="absolute top-[-50%] right-[-10%] w-[60%] h-[150%] bg-brand-500/10 dark:bg-brand-500/5 blur-[80px] rounded-full pointer-events-none" />
                  
                  {/* Circular Progress */}
                  <div className="relative w-40 h-40 flex shrink-0 items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="80" cy="80" r="70" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="12" fill="none" />
                      <motion.circle 
                        cx="80" 
                        cy="80" 
                        r="70" 
                        className={`${scoreBg} ${scoreDropShadow} transition-colors duration-500`} 
                        strokeWidth="12" 
                        fill="none" 
                        strokeDasharray="440" 
                        initial={{ strokeDashoffset: 440 }}
                        animate={{ strokeDashoffset: 440 - (440 * scorePercentage) / 100 }}
                        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                        strokeLinecap="round" 
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className={`text-4xl font-bold transition-colors duration-500 ${scoreColor}`}>{scorePercentage}%</span>
                      <span className="text-[10px] sm:text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400 mt-1 font-bold">Match</span>
                    </div>
                  </div>

                  <div className="flex flex-col text-center md:text-left">
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-white mb-3 tracking-tight">Executive Summary</h3>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-[15px] sm:text-base font-medium">{result.summary}</p>
                  </div>
                </div>

                {/* Missing Skills */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="glass-panel p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-700/50 bg-white/70 dark:bg-transparent"
                >
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-white flex items-center mb-6">
                    <span className="p-2 bg-rose-100 dark:bg-rose-500/10 rounded-xl mr-3">
                      <AlertCircle className="w-5 h-5 text-rose-500 dark:text-rose-400" />
                    </span>
                    Missing Key Skills
                  </h3>
                  {result.missing_skills?.length > 0 ? (
                    <div className="flex flex-wrap gap-2.5">
                      {result.missing_skills.map((skill, index) => (
                        <span key={index} className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-full text-slate-700 dark:text-slate-300 text-sm font-semibold shadow-sm hover:shadow-md hover:border-brand-300 dark:hover:border-slate-500 transition-all cursor-default">
                          {skill}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <div className="flex items-center text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-400/10 border border-green-200 dark:border-transparent p-5 rounded-2xl font-medium">
                      <CheckCircle2 className="w-6 h-6 mr-3 shrink-0" />
                      <span>Outstanding! You hit all the major keywords for this position.</span>
                    </div>
                  )}
                </motion.div>

                {/* Improvements */}
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="glass-panel p-6 md:p-8 rounded-3xl border border-slate-200 dark:border-slate-700/50 bg-white/70 dark:bg-transparent"
                >
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-white flex items-center mb-6">
                    <span className="p-2 bg-brand-100 dark:bg-brand-500/10 rounded-xl mr-3">
                      <FileText className="w-5 h-5 text-brand-600 dark:text-brand-400" />
                    </span>
                    Improvement Suggestions
                  </h3>
                  {result.improvements?.length > 0 ? (
                    <ul className="space-y-4">
                      {result.improvements.map((improvement, index) => (
                        <li key={index} className="flex items-start bg-slate-50 p-4 rounded-2xl dark:bg-transparent dark:p-0">
                          <ChevronRight className="w-5 h-5 mr-3 text-brand-500 dark:text-fuchsia-400 shrink-0 mt-0.5" />
                          <span className="text-slate-700 dark:text-slate-300 text-[15px] leading-relaxed font-medium">{improvement}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="flex items-center text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-400/10 border border-green-200 dark:border-transparent p-5 rounded-2xl font-medium">
                      <CheckCircle2 className="w-6 h-6 mr-3 shrink-0" />
                      <span>Your resume is highly optimized. No major suggestions found!</span>
                    </div>
                  )}
                </motion.div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>
        
        <footer className="mt-20 text-center text-slate-500 dark:text-slate-600 text-sm pb-8 font-medium">
          <p>© {new Date().getFullYear()} Vantage AI. Elevating careers.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
