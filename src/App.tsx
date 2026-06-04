import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { ChallengeCard } from './components/ChallengeCard';
import { StreakDisplay } from './components/StreakDisplay';
import { CategoryFilter } from './components/CategoryFilter';
import { ShareModal } from './components/ShareModal';
import { NativeInstall } from './components/NativeInstall';
import { useDailyChallenge } from './utils/useDailyChallenge';
import { useStreak } from './utils/useStreak';
import { useNativeFeatures } from './utils/useNativeFeatures';

export default function App() {
  const { currentChallenge, refreshChallenge, selectedCategory, setSelectedCategory } = useDailyChallenge();
  const { progress, completeChallenge, isChallengeCompleted } = useStreak();
  const { shareChallenge } = useNativeFeatures();
  const [showShareModal, setShowShareModal] = useState(false);
  
  // Register PWA Service Worker
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(console.log);
    }
  }, []);
  
  if (!currentChallenge) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          <Sparkles className="w-16 h-16 text-violet-500" />
        </motion.div>
      </div>
    );
  }
  
  const handleComplete = () => {
    completeChallenge(currentChallenge.id);
  };
  
  const handleRefresh = () => {
    refreshChallenge();
  };
  
  const handleShare = async () => {
    // Try native share first, fallback to modal
    const shared = await shareChallenge(currentChallenge);
    if (!shared) {
      setShowShareModal(true);
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-indigo-50">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-30 backdrop-blur-sm bg-white/70 border-b border-violet-100"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-5 safe-area-top">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 sm:gap-4">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                className="bg-gradient-to-br from-violet-500 to-purple-600 p-2.5 sm:p-3 rounded-xl shadow-lg"
              >
                <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </motion.div>
              <div>
                <h1 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                  Daily Challenge Hub
                </h1>
                <p className="text-xs sm:text-sm text-gray-500 font-medium">One fun task a day</p>
              </div>
            </div>
          </div>
        </div>
      </motion.header>
      
      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 pb-24">
        <div className="space-y-8">
          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <CategoryFilter 
              selectedCategory={selectedCategory} 
              onSelect={setSelectedCategory} 
            />
          </motion.div>
          
          {/* Grid Layout for Challenge and Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Challenge Card - Takes 2 columns on desktop */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-2"
            >
              <ChallengeCard
                challenge={currentChallenge}
                isCompleted={isChallengeCompleted(currentChallenge.id)}
                onComplete={handleComplete}
                onRefresh={handleRefresh}
                onShare={handleShare}
              />
            </motion.div>
            
            {/* Streak Display - Sidebar on desktop */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <StreakDisplay progress={progress} />
            </motion.div>
          </div>
          
          {/* Motivational Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center"
          >
            <div className="card-gradient rounded-2xl p-8 sm:p-12">
              <p className="text-gray-600 text-lg sm:text-xl font-semibold">
                ✨ Small steps lead to big changes. Keep going! ✨
              </p>
            </div>
          </motion.div>
        </div>
      </main>
      
      {/* Native Install Prompt */}
      <NativeInstall />
      
      {/* Share Modal (Fallback) */}
      <ShareModal
        challenge={currentChallenge}
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
      />
    </div>
  );
}
