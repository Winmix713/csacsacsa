import { Sparkles, Zap, Droplets, CircleDot, Layers3 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';
import type { Layer } from '../App';

interface GlowEffectEditorProps {
  layer: Layer;
  onUpdateLayer: (updates: Partial<Layer>) => void;
}

interface GlowSettings {
  intensity: number;
  radius: number;
  spread: number;
  quality: number;
  innerGlow: boolean;
  outerGlow: boolean;
  pulseEffect: boolean;
  pulseSpeed: number;
}

export function GlowEffectEditor({ layer, onUpdateLayer }: GlowEffectEditorProps) {
  const [glowSettings, setGlowSettings] = useState<GlowSettings>({
    intensity: 80,
    radius: 40,
    spread: 15,
    quality: 3,
    innerGlow: false,
    outerGlow: true,
    pulseEffect: false,
    pulseSpeed: 2,
  });

  const updateGlowSetting = <K extends keyof GlowSettings>(
    key: K,
    value: GlowSettings[K]
  ) => {
    setGlowSettings((prev) => ({ ...prev, [key]: value }));
    
    // Update the main glow value for visual feedback
    if (key === 'intensity' || key === 'radius') {
      onUpdateLayer({ glow: (glowSettings.radius * glowSettings.intensity) / 100 });
    }
  };

  const glowPresets = [
    {
      name: 'Soft Glow',
      icon: '✨',
      settings: { intensity: 60, radius: 30, spread: 10, quality: 2 },
    },
    {
      name: 'Intense',
      icon: '🔥',
      settings: { intensity: 100, radius: 50, spread: 20, quality: 4 },
    },
    {
      name: 'Neon',
      icon: '💡',
      settings: { intensity: 90, radius: 35, spread: 25, quality: 3 },
    },
    {
      name: 'Halo',
      icon: '⭐',
      settings: { intensity: 70, radius: 60, spread: 15, quality: 3 },
    },
  ];

  const applyPreset = (preset: typeof glowPresets[0]) => {
    setGlowSettings((prev) => ({ ...prev, ...preset.settings }));
    onUpdateLayer({ 
      glow: (preset.settings.radius * preset.settings.intensity) / 100 
    });
    toast.success(`Applied ${preset.name} preset`);
  };

  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-black/30 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-6"
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-5 h-5 text-yellow-400" />
        <h2 className="text-white">Glow Effect Editor</h2>
      </div>

      {/* Preview Box */}
      <div className="bg-black/40 rounded-xl p-8 flex items-center justify-center border border-white/5">
        <motion.div
          animate={
            glowSettings.pulseEffect
              ? {
                  scale: [1, 1.05, 1],
                }
              : {}
          }
          transition={{
            duration: glowSettings.pulseSpeed,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-32 h-32 rounded-full"
          style={{
            background: layer.gradient
              ? `linear-gradient(135deg, ${layer.gradient.from}, ${layer.gradient.to})`
              : layer.color,
            boxShadow: `
              ${glowSettings.innerGlow ? `inset 0 0 ${glowSettings.radius / 2}px ${glowSettings.spread / 2}px ${layer.color}${Math.floor((glowSettings.intensity / 100) * 255).toString(16).padStart(2, '0')}` : ''},
              ${glowSettings.outerGlow ? `0 0 ${glowSettings.radius}px ${glowSettings.spread}px ${layer.color}${Math.floor((glowSettings.intensity / 100) * 255).toString(16).padStart(2, '0')}` : ''}
            `,
            filter: `blur(${(4 - glowSettings.quality) * 0.5}px)`,
          }}
        />
      </div>

      {/* Presets */}
      <div>
        <label className="text-white/80 mb-3 block">Quick Presets</label>
        <div className="grid grid-cols-2 gap-2">
          {glowPresets.map((preset) => (
            <motion.button
              key={preset.name}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => applyPreset(preset)}
              className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-3 transition-all"
            >
              <div className="text-2xl mb-1">{preset.icon}</div>
              <div className="text-white/80">{preset.name}</div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Intensity Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            <label className="text-white/80">Intensity</label>
          </div>
          <span className="text-purple-400">{glowSettings.intensity}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={glowSettings.intensity}
          onChange={(e) => {
            const value = parseInt(e.target.value);
            updateGlowSetting('intensity', value);
            toast.info(`Intensity: ${value}%`);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Radius Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <CircleDot className="w-4 h-4 text-blue-400" />
            <label className="text-white/80">Radius</label>
          </div>
          <span className="text-purple-400">{glowSettings.radius}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={glowSettings.radius}
          onChange={(e) => {
            const value = parseInt(e.target.value);
            updateGlowSetting('radius', value);
            toast.info(`Radius: ${value}px`);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Spread Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-cyan-400" />
            <label className="text-white/80">Spread</label>
          </div>
          <span className="text-purple-400">{glowSettings.spread}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="50"
          value={glowSettings.spread}
          onChange={(e) => {
            const value = parseInt(e.target.value);
            updateGlowSetting('spread', value);
            toast.info(`Spread: ${value}px`);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Quality Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Layers3 className="w-4 h-4 text-purple-400" />
            <label className="text-white/80">Quality</label>
          </div>
          <span className="text-purple-400">
            {glowSettings.quality === 1 && 'Low'}
            {glowSettings.quality === 2 && 'Medium'}
            {glowSettings.quality === 3 && 'High'}
            {glowSettings.quality === 4 && 'Ultra'}
          </span>
        </div>
        <input
          type="range"
          min="1"
          max="4"
          step="1"
          value={glowSettings.quality}
          onChange={(e) => {
            const value = parseInt(e.target.value);
            updateGlowSetting('quality', value);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Glow Type Toggles */}
      <div className="space-y-3">
        <label className="text-white/80 block">Glow Type</label>
        
        <div className="flex items-center justify-between bg-white/5 rounded-lg p-3 border border-white/10">
          <span className="text-white/80">Inner Glow</span>
          <button
            onClick={() => {
              updateGlowSetting('innerGlow', !glowSettings.innerGlow);
              toast.info(
                glowSettings.innerGlow ? 'Inner glow disabled' : 'Inner glow enabled'
              );
            }}
            className={`relative w-12 h-6 rounded-full transition-colors ${
              glowSettings.innerGlow ? 'bg-purple-500' : 'bg-white/20'
            }`}
          >
            <motion.div
              animate={{ x: glowSettings.innerGlow ? 24 : 0 }}
              className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"
            />
          </button>
        </div>

        <div className="flex items-center justify-between bg-white/5 rounded-lg p-3 border border-white/10">
          <span className="text-white/80">Outer Glow</span>
          <button
            onClick={() => {
              updateGlowSetting('outerGlow', !glowSettings.outerGlow);
              toast.info(
                glowSettings.outerGlow ? 'Outer glow disabled' : 'Outer glow enabled'
              );
            }}
            className={`relative w-12 h-6 rounded-full transition-colors ${
              glowSettings.outerGlow ? 'bg-purple-500' : 'bg-white/20'
            }`}
          >
            <motion.div
              animate={{ x: glowSettings.outerGlow ? 24 : 0 }}
              className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"
            />
          </button>
        </div>
      </div>

      {/* Pulse Effect */}
      <div className="space-y-3">
        <div className="flex items-center justify-between bg-white/5 rounded-lg p-3 border border-white/10">
          <span className="text-white/80">Pulse Animation</span>
          <button
            onClick={() => {
              updateGlowSetting('pulseEffect', !glowSettings.pulseEffect);
              toast.info(
                glowSettings.pulseEffect ? 'Pulse disabled' : 'Pulse enabled'
              );
            }}
            className={`relative w-12 h-6 rounded-full transition-colors ${
              glowSettings.pulseEffect ? 'bg-purple-500' : 'bg-white/20'
            }`}
          >
            <motion.div
              animate={{ x: glowSettings.pulseEffect ? 24 : 0 }}
              className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"
            />
          </button>
        </div>

        {glowSettings.pulseEffect && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-white/80">Pulse Speed</label>
              <span className="text-purple-400">{glowSettings.pulseSpeed}s</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="5"
              step="0.5"
              value={glowSettings.pulseSpeed}
              onChange={(e) =>
                updateGlowSetting('pulseSpeed', parseFloat(e.target.value))
              }
              className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
            />
          </div>
        )}
      </div>

      {/* Export Settings Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => {
          const cssCode = `box-shadow: ${
            glowSettings.innerGlow
              ? `inset 0 0 ${glowSettings.radius / 2}px ${glowSettings.spread / 2}px ${layer.color}${Math.floor((glowSettings.intensity / 100) * 255).toString(16).padStart(2, '0')}, `
              : ''
          }${
            glowSettings.outerGlow
              ? `0 0 ${glowSettings.radius}px ${glowSettings.spread}px ${layer.color}${Math.floor((glowSettings.intensity / 100) * 255).toString(16).padStart(2, '0')}`
              : ''
          };`;
          navigator.clipboard.writeText(cssCode);
          toast.success('CSS code copied to clipboard!');
        }}
        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
      >
        Copy CSS Code
      </motion.button>
    </motion.div>
  );
}
