import { useState, useEffect } from 'react';
import { UserProgress } from '../types/challenge';

const STORAGE_KEY = 'daily_challenge_progress';

const getInitialProgress = (): UserProgress => {
  if (typeof window === 'undefined') {
    return {
      currentStreak: 0,
      longestStreak: 0,
      lastCompletedDate: null,
      totalCompleted: 0,
      completedChallenges: []
    };
  }
  
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    return JSON.parse(stored);
  }
  
  return {
    currentStreak: 0,
    longestStreak: 0,
    lastCompletedDate: null,
    totalCompleted: 0,
    completedChallenges: []
  };
};

export const useStreak = () => {
  const [progress, setProgress] = useState<UserProgress>(getInitialProgress);
  
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);
  
  const getToday = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  };
  
  const completeChallenge = (challengeId: number) => {
    const today = getToday();
    
    setProgress(prev => {
      if (prev.completedChallenges.includes(challengeId)) {
        return prev;
      }
      
      let newCurrentStreak = prev.currentStreak;
      let newLongestStreak = prev.longestStreak;
      
      if (prev.lastCompletedDate) {
        const lastDate = new Date(prev.lastCompletedDate);
        const todayDate = new Date(today);
        const diffDays = Math.floor((todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
          newCurrentStreak = prev.currentStreak + 1;
        } else if (diffDays > 1) {
          newCurrentStreak = 1;
        }
      } else {
        newCurrentStreak = 1;
      }
      
      newLongestStreak = Math.max(newLongestStreak, newCurrentStreak);
      
      return {
        currentStreak: newCurrentStreak,
        longestStreak: newLongestStreak,
        lastCompletedDate: today,
        totalCompleted: prev.totalCompleted + 1,
        completedChallenges: [...prev.completedChallenges, challengeId]
      };
    });
  };
  
  const isChallengeCompleted = (challengeId: number) => {
    return progress.completedChallenges.includes(challengeId);
  };
  
  const resetProgress = () => {
    setProgress({
      currentStreak: 0,
      longestStreak: 0,
      lastCompletedDate: null,
      totalCompleted: 0,
      completedChallenges: []
    });
  };
  
  return {
    progress,
    completeChallenge,
    isChallengeCompleted,
    resetProgress
  };
};