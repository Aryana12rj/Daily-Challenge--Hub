import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X } from 'lucide-react';
import { useNativeFeatures } from '../utils/useNativeFeatures';

export const NativeInstall = () => {
  const { isNative, requestNotificationPermission, scheduleDailyReminder } = useNativeFeatures();
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    // Only show on first launch of native app
    if (isNative) {
      const hasPrompted = localStorage.getItem('hasPromptedNotifications');
      if (!hasPrompted) {
        setShowPrompt(true);
      }
    }
  }, [isNative]);

  const handleEnableNotifications = async () => {
    const granted = await requestNotificationPermission();
    if (granted) {
      await scheduleDailyReminder();
    }
    localStorage.setItem('hasPromptedNotifications', 'true');
    setShowPrompt(false);
  };

  const handleDismiss = () => {
    localStorage.setItem('hasPromptedNotifications', 'true');
    setShowPrompt(false);
  };

  if (!isNative) return null;

  return (
    <AnimatePresence>
      {showPrompt && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-20 left-4 right-4 bg-white rounded-2xl shadow-2xl p-5 border border-gray-100 z-50"
        >
          <div className="flex items-start gap-4">
            <div className="bg-violet-100 p-3 rounded-full">
              <Bell className="w-6 h-6 text-violet-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800 mb-1">Daily Reminders</h3>
              <p className="text-sm text-gray-600 mb-4">
                Get a friendly reminder each morning to complete your daily challenge!
              </p>
              <div className="flex gap-2">
                <button
                  onClick={handleEnableNotifications}
                  className="flex-1 bg-violet-600 hover:bg-violet-700 text-white rounded-full py-2 px-4 transition-colors font-medium"
                >
                  Enable
                </button>
                <button
                  onClick={handleDismiss}
                  className="flex-1 text-gray-500 hover:bg-gray-100 rounded-full py-2 px-4 transition-colors font-medium"
                >
                  Not now
                </button>
              </div>
            </div>
            <button onClick={handleDismiss} className="p-1">
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};