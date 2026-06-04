import { useState, useEffect, useCallback } from 'react';
import { Challenge, Category } from '../types/challenge';
import { challenges } from '../data/challenges';

const LAST_CHALLENGE_KEY = 'last_challenge_id';
const LAST_DATE_KEY = 'last_challenge_date';

export const useDailyChallenge = () => {
  const [currentChallenge, setCurrentChallenge] = useState<Challenge | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  
  const getToday = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  };
  
  const getFilteredChallenges = useCallback(() => {
    if (selectedCategory === 'all') {
      return challenges;
    }
    return challenges.filter(c => c.category === selectedCategory);
  }, [selectedCategory]);
  
  const getRandomChallenge = useCallback((excludeId?: number) => {
    const filtered = getFilteredChallenges();
    const available = excludeId 
      ? filtered.filter(c => c.id !== excludeId)
      : filtered;
    
    if (available.length === 0) return filtered[Math.floor(Math.random() * filtered.length)];
    
    return available[Math.floor(Math.random() * available.length)];
  }, [getFilteredChallenges]);
  
  const getDailyChallenge = useCallback(() => {
    const today = getToday();
    const lastDate = localStorage.getItem(LAST_DATE_KEY);
    const lastChallengeId = localStorage.getItem(LAST_CHALLENGE_KEY);
    
    if (lastDate === today && lastChallengeId) {
      const challenge = challenges.find(c => c.id === parseInt(lastChallengeId));
      if (challenge) return challenge;
    }
    
    const newChallenge = getRandomChallenge();
    localStorage.setItem(LAST_DATE_KEY, today);
    localStorage.setItem(LAST_CHALLENGE_KEY, String(newChallenge.id));
    
    return newChallenge;
  }, [getRandomChallenge]);
  
  const refreshChallenge = useCallback(() => {
    const newChallenge = getRandomChallenge(currentChallenge?.id);
    localStorage.setItem(LAST_CHALLENGE_KEY, String(newChallenge.id));
    setCurrentChallenge(newChallenge);
    return newChallenge;
  }, [currentChallenge, getRandomChallenge]);
  
  useEffect(() => {
    const challenge = getDailyChallenge();
    setCurrentChallenge(challenge);
  }, [getDailyChallenge, selectedCategory]);
  
  return {
    currentChallenge,
    refreshChallenge,
    selectedCategory,
    setSelectedCategory
  };
};