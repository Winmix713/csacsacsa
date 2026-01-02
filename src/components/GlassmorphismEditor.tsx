import { Wine, Droplets, Sparkles, Circle, Wind, Box } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';
import type { Layer } from '../App';
import { hexToRgba } from '../lib/color-utils';

interface GlassmorphismEditorProps {
  layer: Layer;
  onUpdateLayer: (updates: Partial<Layer>) => void;
}

interface GlassSettings {
  blur: number;
  transparency: number;
  refraction: number;
  borderOpacity: number;
  borderRadius: number;
  depth: number;
  saturation: number;
}

export function GlassmorphismEditor({ layer, onUpdateLayer }: GlassmorphismEditorProps) {
  const [glassSettings, setGlassSettings] = useState<GlassSettings>({
    blur: 20,
    transparency: 0.15,
    refraction: 0.15,
    borderOpacity: 0.3,
    borderRadius: 20,
    depth: 10,
    saturation: 1.2,
  });

  const updateGlassSetting = <K extends keyof GlassSettings>(
    key: K,
    value: GlassSettings[K]
  ) => {
    setGlassSettings((prev) => ({ ...prev, [key]: value }));
    
    // Update main layer properties for visual feedback
    if (key === 'blur') {
      onUpdateLayer({ blur: value as number });
    }
    if (key === 'transparency') {
      onUpdateLayer({ transparency: (1 - (value as number)) * 100 });
    }
  };

  const presets = [
    {
      name: 'Frosted',
      icon: '❄️',
      settings: { blur: 16, transparency: 0.1, refraction: 0.1, borderOpacity: 0.2, saturation: 1.0 },
    },
    {
      name: 'Crystal',
      icon: '💎',
      settings: { blur: 24, transparency: 0.2, refraction: 0.25, borderOpacity: 0.4, saturation: 1.3 },
    },
    {
      name: 'Glossy',
      icon: '✨',
      settings: { blur: 12, transparency: 0.15, refraction: 0.3, borderOpacity: 0.5, saturation: 1.5 },
    },
    {
      name: 'Subtle',
      icon: '🌫️',
      settings: { blur: 8, transparency: 0.05, refraction: 0.05, borderOpacity: 0.15, saturation: 1.1 },
    },
  ];

  const applyPreset = (preset: typeof presets[0]) => {
    setGlassSettings((prev) => ({ ...prev, ...preset.settings }));
    onUpdateLayer({ 
      blur: preset.settings.blur,
      transparency: (1 - preset.settings.transparency) * 100,
    });
    toast.success(`Applied ${preset.name} preset`);
  };

  const generateCSS = () => {
    const bgColor = hexToRgba(layer.color, glassSettings.transparency);
    const borderColor = hexToRgba('#ffffff', glassSettings.borderOpacity);
    
    return `background: ${bgColor};
backdrop-filter: blur(${glassSettings.blur}px) saturate(${glassSettings.saturation});
-webkit-backdrop-filter: blur(${glassSettings.blur}px) saturate(${glassSettings.saturation});
border-radius: ${glassSettings.borderRadius}px;
border: 1px solid ${borderColor};
box-shadow: 0 ${glassSettings.depth}px ${glassSettings.depth * 3}px rgba(0, 0, 0, 0.1),
  inset 0 1px 0 rgba(255, 255, 255, ${glassSettings.refraction}),
  inset 0 -1px 0 rgba(255, 255, 255, ${glassSettings.refraction * 0.5});`;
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
        <Wine className="w-5 h-5 text-cyan-400" />
        <h2 className="text-white">Glassmorphism Editor</h2>
      </div>

      {/* Preview Box */}
      <div 
        className="relative rounded-xl p-8 flex items-center justify-center border overflow-hidden"
        style={{
          background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
        }}
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-4 left-4 w-16 h-16 bg-white rounded-full" />
          <div className="absolute bottom-4 right-4 w-24 h-24 bg-white rounded-full" />
          <div className="absolute top-1/2 left-1/2 w-20 h-20 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        </div>

        {/* Glass card */}
        <motion.div
          className="relative w-48 h-32 flex items-center justify-center"
          style={{
            background: hexToRgba(layer.color, glassSettings.transparency),
            backdropFilter: `blur(${glassSettings.blur}px) saturate(${glassSettings.saturation})`,
            WebkitBackdropFilter: `blur(${glassSettings.blur}px) saturate(${glassSettings.saturation})`,
            borderRadius: `${glassSettings.borderRadius}px`,
            border: `1px solid ${hexToRgba('#ffffff', glassSettings.borderOpacity)}`,
            boxShadow: `
              0 ${glassSettings.depth}px ${glassSettings.depth * 3}px rgba(0, 0, 0, 0.1),
              inset 0 1px 0 rgba(255, 255, 255, ${glassSettings.refraction}),
              inset 0 -1px 0 rgba(255, 255, 255, ${glassSettings.refraction * 0.5})
            `,
          }}
        >
          <div className="text-white/90">Glass Effect</div>
        </motion.div>
      </div>

      {/* Presets */}
      <div>
        <label className="text-white/80 mb-3 block">Quick Presets</label>
        <div className="grid grid-cols-2 gap-2">
          {presets.map((preset) => (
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

      {/* Blur Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Wind className="w-4 h-4 text-cyan-400" />
            <label className="text-white/80">Blur</label>
          </div>
          <span className="text-purple-400">{glassSettings.blur}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="40"
          value={glassSettings.blur}
          onChange={(e) => {
            const value = parseInt(e.target.value);
            updateGlassSetting('blur', value);
            toast.info(`Blur: ${value}px`);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Transparency Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-blue-400" />
            <label className="text-white/80">Transparency</label>
          </div>
          <span className="text-purple-400">{Math.round(glassSettings.transparency * 100)}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={glassSettings.transparency * 100}
          onChange={(e) => {
            const value = parseInt(e.target.value) / 100;
            updateGlassSetting('transparency', value);
            toast.info(`Transparency: ${Math.round(value * 100)}%`);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Refraction Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <label className="text-white/80">Refraction</label>
          </div>
          <span className="text-purple-400">{Math.round(glassSettings.refraction * 100)}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={glassSettings.refraction * 100}
          onChange={(e) => {
            const value = parseInt(e.target.value) / 100;
            updateGlassSetting('refraction', value);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Border Opacity Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Box className="w-4 h-4 text-purple-400" />
            <label className="text-white/80">Border Opacity</label>
          </div>
          <span className="text-purple-400">{Math.round(glassSettings.borderOpacity * 100)}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={glassSettings.borderOpacity * 100}
          onChange={(e) => {
            const value = parseInt(e.target.value) / 100;
            updateGlassSetting('borderOpacity', value);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Border Radius Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Circle className="w-4 h-4 text-pink-400" />
            <label className="text-white/80">Border Radius</label>
          </div>
          <span className="text-purple-400">{glassSettings.borderRadius}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="50"
          value={glassSettings.borderRadius}
          onChange={(e) => {
            const value = parseInt(e.target.value);
            updateGlassSetting('borderRadius', value);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Saturation Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-white/80">Saturation</label>
          <span className="text-purple-400">{glassSettings.saturation.toFixed(1)}x</span>
        </div>
        <input
          type="range"
          min="80"
          max="200"
          value={glassSettings.saturation * 100}
          onChange={(e) => {
            const value = parseInt(e.target.value) / 100;
            updateGlassSetting('saturation', value);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Export CSS Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => {
          navigator.clipboard.writeText(generateCSS());
          toast.success('Glassmorphism CSS copied to clipboard!');
        }}
        className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all"
      >
        Copy CSS Code
      </motion.button>
    </motion.div>
  );
}
