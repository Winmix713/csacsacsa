import { Lightbulb, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

export function QuickTips() {
  const [isVisible, setIsVisible] = useState(true);

  const tips = [
    '💡 Switch between 5 different effect editors using the tabs',
    '🎨 Combine multiple layers for complex effects',
    '📋 Copy CSS code with one click from any editor',
    '✨ Try the preset buttons for quick effect styles',
  ];

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
        className="mt-4 bg-gradient-to-br from-amber-500/10 to-orange-500/10 backdrop-blur-xl border border-amber-500/20 rounded-2xl p-4 relative"
      >
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-3 right-3 text-white/40 hover:text-white/80 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-start gap-3 mb-3">
          <Lightbulb className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-white mb-1">Quick Tips</h3>
            <p className="text-white/60 text-sm">Get started with EffectStudio Pro</p>
          </div>
        </div>

        <ul className="space-y-2 text-sm text-white/70">
          {tips.map((tip, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {tip}
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </AnimatePresence>
  );
}
