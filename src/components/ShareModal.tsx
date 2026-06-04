import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Copy, Check, Twitter } from 'lucide-react';
import { Challenge } from '../types/challenge';

interface ShareModalProps {
  challenge: Challenge;
  isOpen: boolean;
  onClose: () => void;
}

export const ShareModal = ({ challenge, isOpen, onClose }: ShareModalProps) => {
  const [copied, setCopied] = useState(false);
  
  const shareText = `🎯 Daily Challenge: ${challenge.title}\n\n${challenge.description}\n\n⏱️ Time: ${challenge.duration}\n\n#DailyChallengeHub`;
  
  const handleCopy = async () => {
    await navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const handleTwitterShare = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank');
  };
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl p-6 shadow-2xl z-50 w-full max-w-md mx-4"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-800">Share Challenge</h3>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-4 mb-4">
              <p className="text-gray-700 text-sm whitespace-pre-wrap">{shareText}</p>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={handleCopy}
                className="flex-1 flex justify-center items-center py-3 rounded-xl border-2 border-gray-200 hover:bg-gray-50 transition-colors font-medium text-gray-700"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 mr-2 text-green-500" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Text
                  </>
                )}
              </button>
              
              <button
                onClick={handleTwitterShare}
                className="flex-1 flex justify-center items-center py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white transition-colors font-medium"
              >
                <Twitter className="w-4 h-4 mr-2" />
                Twitter
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};