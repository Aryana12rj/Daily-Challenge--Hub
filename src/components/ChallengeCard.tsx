import { motion } from 'framer-motion';
import { RefreshCw, Share2 } from 'lucide-react';
import { Challenge } from '../types/challenge';

interface ChallengeCardProps {
  challenge: Challenge;
  isCompleted?: boolean;
  onComplete?: () => void;
  onRefresh: () => void;
  onShare: () => void;
  isLoading?: boolean;
}

const categoryStyles = {
  kids: {
    bg: 'bg-amber-500',
    lightBg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-700',
    gradient: 'from-amber-400 to-orange-500'
  },
  students: {
    bg: 'bg-sky-500',
    lightBg: 'bg-sky-50',
    border: 'border-sky-200',
    text: 'text-sky-700',
    gradient: 'from-sky-400 to-blue-500'
  },
  adults: {
    bg: 'bg-emerald-500',
    lightBg: 'bg-emerald-50',
    border: 'border-emerald-200',
    text: 'text-emerald-700',
    gradient: 'from-emerald-400 to-teal-500'
  },
  professionals: {
    bg: 'bg-violet-500',
    lightBg: 'bg-violet-50',
    border: 'border-violet-200',
    text: 'text-violet-700',
    gradient: 'from-violet-400 to-purple-500'
  }
};

export const ChallengeCard = ({ 
  challenge, 
  isCompleted = false,
  onComplete,
  onRefresh, 
  onShare, 
  isLoading = false 
}: ChallengeCardProps) => {
  const styles = categoryStyles[challenge.category];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full max-w-xl mx-auto"
    >
      {/* Category Badge */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="flex justify-center mb-4"
      >
        <span className={`px-4 py-1.5 rounded-full text-sm font-semibold uppercase tracking-wide ${styles.bg} text-white shadow-lg`}>
          {challenge.category}
        </span>
      </motion.div>

      {/* Main Card */}
      <div className={`relative overflow-hidden rounded-3xl shadow-2xl border-2 ${styles.border} ${styles.lightBg}`}>
        {/* Decorative Elements */}
        <div className={`absolute top-0 left-0 w-32 h-32 bg-gradient-to-br ${styles.gradient} opacity-10 rounded-full -translate-x-16 -translate-y-16`} />
        <div className={`absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-br ${styles.gradient} opacity-10 rounded-full translate-x-20 translate-y-20`} />

        {/* Content */}
        <div className="relative p-8 md:p-12">
          {/* Challenge Title */}
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className={`text-2xl md:text-3xl font-bold text-center mb-6 ${styles.text}`}
          >
            {challenge.title}
          </motion.h2>

          {/* Challenge Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-gray-700 text-center leading-relaxed mb-8"
          >
            {challenge.description}
          </motion.p>

          {/* Duration Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-center mb-8"
          >
            <div className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full ${styles.bg} bg-opacity-15 border-2 ${styles.border}`}>
              <span className="text-lg">⏱️</span>
              <span className={`font-semibold ${styles.text}`}>{challenge.duration}</span>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap"
          >
            {onComplete && !isCompleted && (
              <button
                onClick={onComplete}
                disabled={isLoading}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-500 active:scale-95 transition-all duration-200 ease-out shadow-lg hover:shadow-xl min-w-[180px]"
              >
                <span>Complete</span>
              </button>
            )}

            {isCompleted && (
              <div className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-green-100 text-green-700 font-semibold border-2 border-green-200 min-w-[180px]">
                <span>Completed</span>
              </div>
            )}

            <button
              onClick={onRefresh}
              disabled={isLoading}
              className={`
                flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl
                bg-gray-900 text-white font-semibold
                hover:bg-gray-700 active:scale-95
                transition-all duration-200 ease-out
                disabled:opacity-50 disabled:cursor-not-allowed
                shadow-lg hover:shadow-xl
                min-w-[180px]
              `}
            >
              <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
              <span>New Challenge</span>
            </button>

            <button
              onClick={onShare}
              className={`
                flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl
                bg-white text-gray-900 font-semibold
                border-2 border-gray-300
                hover:bg-gray-100 hover:border-gray-400 active:scale-95
                transition-all duration-200 ease-out
                shadow-lg hover:shadow-xl
                min-w-[180px]
              `}
            >
              <Share2 className="w-5 h-5" />
              <span>Share</span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* Difficulty Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="flex justify-center mt-6 gap-1"
      >
        {[1, 2, 3].map((level) => (
          <div
            key={level}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              level <= (challenge.difficulty === 'easy' ? 1 : challenge.difficulty === 'medium' ? 2 : 3)
                ? styles.bg
                : 'bg-gray-300'
            }`}
          />
        ))}
        <span className="ml-2 text-sm text-gray-500 capitalize">{challenge.difficulty}</span>
      </motion.div>
    </motion.div>
  );
};