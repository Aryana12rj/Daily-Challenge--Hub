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
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        >
          <Sparkles className="w-12 h-12 text-violet-500" />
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
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white border-b border-gray-100 sticky top-0 z-30"
      >
        <div className="max-w-4xl mx-auto px-4 py-4 safe-area-top">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="bg-gradient-to-br from-violet-500 to-purple-600 p-2 rounded-xl"
              >
                <Sparkles className="w-6 h-6 text-white" />
              </motion.div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Daily Challenge Hub</h1>
                <p className="text-xs text-gray-500">One fun task a day</p>
              </div>
            </div>
          </div>
        </div>
      </motion.header>
      
      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 pb-24">
        {/* Category Filter */}
        <CategoryFilter 
          selectedCategory={selectedCategory} 
          onSelect={setSelectedCategory} 
        />
        
        {/* Challenge Card */}
        <ChallengeCard
          challenge={currentChallenge}
          isCompleted={isChallengeCompleted(currentChallenge.id)}
          onComplete={handleComplete}
          onRefresh={handleRefresh}
          onShare={handleShare}
        />
        
        {/* Streak Display */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-8"
        >
          <StreakDisplay progress={progress} />
        </motion.div>
        
        {/* Motivational Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 text-center"
        >
          <p className="text-gray-400 text-sm">
            ✨ Small steps lead to big changes. Keep going! ✨
          </p>
        </motion.div>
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