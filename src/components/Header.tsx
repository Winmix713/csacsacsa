import { Sparkles, Menu } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

interface HeaderProps {
  onLoginClick: () => void;
}

export function Header({ onLoginClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="bg-black/30 backdrop-blur-xl border-b border-white/10"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-white text-xl">EffectStudio</span>
              <span className="text-white/40 text-xs ml-2">Pro</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-white/70 hover:text-white transition-colors">
              Effects
            </a>
            <a href="#" className="text-white/70 hover:text-white transition-colors">
              Presets
            </a>
            <a href="#" className="text-white/70 hover:text-white transition-colors">
              Gallery
            </a>
            <a href="#" className="text-white/70 hover:text-white transition-colors">
              Export
            </a>
          </nav>

          {/* Login Button */}
          <div className="hidden md:block">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onLoginClick}
              className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
            >
              Sign In
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden py-4 border-t border-white/10"
          >
            <nav className="flex flex-col gap-4">
              <a href="#" className="text-white/70 hover:text-white transition-colors">
                Gallery
              </a>
              <a href="#" className="text-white/70 hover:text-white transition-colors">
                Export
              </a>
              <button
                onClick={onLoginClick}
                className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg text-left"
              >
                Sign In
              </button>
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}