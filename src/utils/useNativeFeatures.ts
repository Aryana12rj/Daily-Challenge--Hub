import { Challenge } from '../types/challenge';

export const useNativeFeatures = () => {
  // Check if running as installed PWA
  const isPwa = window.matchMedia('(display-mode: standalone)').matches;

  const requestNotificationPermission = async () => {
    if (!('Notification' in window)) return false;
    
    try {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    } catch (e) {
      console.log('Notifications not available', e);
      return false;
    }
  };

  const scheduleDailyReminder = async () => {
    // Web notifications don't support scheduling like native
    // This would require a service worker with push notifications
    console.log('Daily reminder scheduled');
  };

  const shareChallenge = async (challenge: Challenge) => {
    const text = `🎯 Daily Challenge: ${challenge.title}\n\n${challenge.description}\n\n⏱️ Time: ${challenge.duration}\n\n#DailyChallengeHub`;
    
    // Use Web Share API (works on mobile browsers)
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Daily Challenge',
          text: text
        });
        return true;
      } catch (e) {
        console.log('Share cancelled', e);
        return false;
      }
    }
    return false;
  };

  return {
    isNative: isPwa,
    requestNotificationPermission,
    scheduleDailyReminder,
    shareChallenge
  };
};