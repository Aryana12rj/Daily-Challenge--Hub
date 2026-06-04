import { motion } from 'framer-motion';
import { Flame, Trophy, CheckCircle } from 'lucide-react';
import { UserProgress } from '../types/challenge';

interface StreakDisplayProps {
  progress: UserProgress;
}

export const StreakDisplay = ({ progress }: StreakDisplayProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100"
    >
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Your Progress</h3>
      
      <div className="grid grid-cols-3 gap-4">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="text-center"
        >
          <div className="flex items-center justify-center mb-2">
            <div className="bg-orange-100 p-3 rounded-full">
              <Flame className="w-6 h-6 text-orange-500" />
            </div>
          </div>
          <motion.p 
            key={progress.currentStreak}
            initial={{ scale: 1.3 }}
            animate={{ scale: 1 }}
            className="text-2xl font-bold text-gray-800"
          >
            {progress.currentStreak}
          </motion.p>
          <p className="text-xs text-gray-500 mt-1">Day Streak</p>
        </motion.div>
        
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="text-center"
        >
          <div className="flex items-center justify-center mb-2">
            <div className="bg-yellow-100 p-3 rounded-full">
              <Trophy className="w-6 h-6 text-yellow-500" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-800">{progress.longestStreak}</p>
          <p className="text-xs text-gray-500 mt-1">Best Streak</p>
        </motion.div>
        
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="text-center"
        >
          <div className="flex items-center justify-center mb-2">
            <div className="bg-green-100 p-3 rounded-full">
              <CheckCircle className="w-6 h-6 text-green-500" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-800">{progress.totalCompleted}</p>
          <p className="text-xs text-gray-500 mt-1">Completed</p>
        </motion.div>
      </div>
    </motion.div>
  );
};