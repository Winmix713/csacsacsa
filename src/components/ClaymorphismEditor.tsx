import { Box, Circle, Droplets, Wind, Paintbrush, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';
import type { Layer } from '../App';
import { hexToRgba, lightenColor, darkenColor } from '../lib/color-utils';

interface ClaymorphismEditorProps {
  layer: Layer;
  onUpdateLayer: (updates: Partial<Layer>) => void;
}

interface ClaySettings {
  roundness: number;
  opacity: number;
  depth: number;
  blur: number;
  shadowColor: string;
  innerShadowIntensity: number;
  highlightIntensity: number;
}

export function ClaymorphismEditor({ layer, onUpdateLayer }: ClaymorphismEditorProps) {
  const [claySettings, setClaySettings] = useState<ClaySettings>({
    roundness: 26,
    opacity: 1.0,
    depth: 8,
    blur: 5,
    shadowColor: '#91C0FF',
    innerShadowIntensity: 0.6,
    highlightIntensity: 1.0,
  });

  const updateClaySetting = <K extends keyof ClaySettings>(
    key: K,
    value: ClaySettings[K]
  ) => {
    setClaySettings((prev) => ({ ...prev, [key]: value }));
    
    if (key === 'blur') {
      onUpdateLayer({ blur: value as number });
    }
  };

  const presets = [
    {
      name: 'Soft Clay',
      icon: '🧈',
      settings: { roundness: 30, depth: 6, blur: 8, innerShadowIntensity: 0.4, highlightIntensity: 0.8 },
    },
    {
      name: 'Bold Clay',
      icon: '🎨',
      settings: { roundness: 20, depth: 12, blur: 4, innerShadowIntensity: 0.8, highlightIntensity: 1.2 },
    },
    {
      name: 'Smooth',
      icon: '🌊',
      settings: { roundness: 40, depth: 10, blur: 10, innerShadowIntensity: 0.5, highlightIntensity: 0.9 },
    },
    {
      name: 'Sharp Clay',
      icon: '🔷',
      settings: { roundness: 12, depth: 8, blur: 2, innerShadowIntensity: 0.7, highlightIntensity: 1.0 },
    },
  ];

  const applyPreset = (preset: typeof presets[0]) => {
    setClaySettings((prev) => ({ ...prev, ...preset.settings }));
    onUpdateLayer({ blur: preset.settings.blur });
    toast.success(`Applied ${preset.name} preset`);
  };

  const generateCSS = () => {
    const bgColor = hexToRgba(layer.color, claySettings.opacity);
    
    return `backdrop-filter: blur(${claySettings.blur}px);
-webkit-backdrop-filter: blur(${claySettings.blur}px);
background-color: ${bgColor};
border-radius: ${claySettings.roundness}px;
box-shadow: 
  35px 35px 68px 0px ${hexToRgba(claySettings.shadowColor, 0.5)},
  inset -${claySettings.depth}px -${claySettings.depth}px 16px 0px ${hexToRgba(claySettings.shadowColor, claySettings.innerShadowIntensity)},
  inset 0px 11px 28px 0px rgba(255, 255, 255, ${claySettings.highlightIntensity});`;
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
        <Box className="w-5 h-5 text-orange-400" />
        <h2 className="text-white">Claymorphism Editor</h2>
      </div>

      {/* Preview Box */}
      <div 
        className="relative rounded-xl p-8 flex items-center justify-center"
        style={{
          background: lightenColor(layer.color, 40),
        }}
      >
        {/* Clay card */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="relative w-48 h-32 flex items-center justify-center cursor-pointer"
          style={{
            backdropFilter: `blur(${claySettings.blur}px)`,
            WebkitBackdropFilter: `blur(${claySettings.blur}px)`,
            backgroundColor: hexToRgba(layer.color, claySettings.opacity),
            borderRadius: `${claySettings.roundness}px`,
            boxShadow: `
              35px 35px 68px 0px ${hexToRgba(claySettings.shadowColor, 0.5)},
              inset -${claySettings.depth}px -${claySettings.depth}px 16px 0px ${hexToRgba(claySettings.shadowColor, claySettings.innerShadowIntensity)},
              inset 0px 11px 28px 0px rgba(255, 255, 255, ${claySettings.highlightIntensity})
            `,
          }}
        >
          <div className="text-white/90">Clay Effect</div>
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

      {/* Roundness Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Circle className="w-4 h-4 text-orange-400" />
            <label className="text-white/80">Roundness</label>
          </div>
          <span className="text-purple-400">{claySettings.roundness}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="50"
          value={claySettings.roundness}
          onChange={(e) => {
            const value = parseInt(e.target.value);
            updateClaySetting('roundness', value);
            toast.info(`Roundness: ${value}px`);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Opacity Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-blue-400" />
            <label className="text-white/80">Opacity</label>
          </div>
          <span className="text-purple-400">{Math.round(claySettings.opacity * 100)}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={claySettings.opacity * 100}
          onChange={(e) => {
            const value = parseInt(e.target.value) / 100;
            updateClaySetting('opacity', value);
            toast.info(`Opacity: ${Math.round(value * 100)}%`);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Depth Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-purple-400" />
            <label className="text-white/80">Depth</label>
          </div>
          <span className="text-purple-400">{claySettings.depth}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="20"
          value={claySettings.depth}
          onChange={(e) => {
            const value = parseInt(e.target.value);
            updateClaySetting('depth', value);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Blur Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Wind className="w-4 h-4 text-cyan-400" />
            <label className="text-white/80">Blur</label>
          </div>
          <span className="text-purple-400">{claySettings.blur}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="20"
          value={claySettings.blur}
          onChange={(e) => {
            const value = parseInt(e.target.value);
            updateClaySetting('blur', value);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Inner Shadow Intensity */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-white/80">Inner Shadow</label>
          <span className="text-purple-400">{Math.round(claySettings.innerShadowIntensity * 100)}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={claySettings.innerShadowIntensity * 100}
          onChange={(e) => {
            const value = parseInt(e.target.value) / 100;
            updateClaySetting('innerShadowIntensity', value);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Highlight Intensity */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-white/80">Highlight</label>
          <span className="text-purple-400">{Math.round(claySettings.highlightIntensity * 100)}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="150"
          value={claySettings.highlightIntensity * 100}
          onChange={(e) => {
            const value = parseInt(e.target.value) / 100;
            updateClaySetting('highlightIntensity', value);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Shadow Color Picker */}
      <div>
        <label className="text-white/80 mb-3 block">Shadow Color</label>
        <div className="flex gap-2">
          <input
            type="color"
            value={claySettings.shadowColor}
            onChange={(e) => {
              updateClaySetting('shadowColor', e.target.value);
              toast.info('Shadow color updated');
            }}
            className="w-16 h-10 rounded-lg cursor-pointer bg-transparent border border-white/10"
          />
          <input
            type="text"
            value={claySettings.shadowColor}
            onChange={(e) => {
              updateClaySetting('shadowColor', e.target.value);
            }}
            className="flex-1 bg-black/30 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-white/30 focus:outline-none focus:border-purple-500 transition-colors"
            placeholder="#91C0FF"
          />
        </div>
      </div>

      {/* Export CSS Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => {
          navigator.clipboard.writeText(generateCSS());
          toast.success('Claymorphism CSS copied to clipboard!');
        }}
        className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all"
      >
        Copy CSS Code
      </motion.button>
    </motion.div>
  );
}
