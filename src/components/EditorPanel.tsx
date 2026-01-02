import { Sparkles, Droplet, Wind, Palette } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner@2.0.3';
import type { Layer } from '../App';

interface EditorPanelProps {
  layer: Layer;
  onUpdateLayer: (updates: Partial<Layer>) => void;
}

export function EditorPanel({ layer, onUpdateLayer }: EditorPanelProps) {
  const handleSliderChange = (
    property: 'glow' | 'transparency' | 'blur',
    value: number,
    label: string
  ) => {
    onUpdateLayer({ [property]: value });
    toast.info(`${label}: ${value}`);
  };

  const presetColors = [
    { name: 'Purple', color: '#8b5cf6' },
    { name: 'Blue', color: '#3b82f6' },
    { name: 'Pink', color: '#ec4899' },
    { name: 'Green', color: '#10b981' },
    { name: 'Orange', color: '#f59e0b' },
    { name: 'Red', color: '#ef4444' },
  ];

  const presetGradients = [
    { name: 'Sunset', from: '#ff6b6b', to: '#ffd93d' },
    { name: 'Ocean', from: '#667eea', to: '#764ba2' },
    { name: 'Forest', from: '#134e5e', to: '#71b280' },
    { name: 'Fire', from: '#f12711', to: '#f5af19' },
    { name: 'Ice', from: '#89f7fe', to: '#66a6ff' },
    { name: 'Night', from: '#0f0c29', to: '#302b63' },
  ];

  const applyGradient = (from: string, to: string, name: string) => {
    onUpdateLayer({ gradient: { from, to } });
    toast.success(`Applied ${name} gradient`);
  };

  const applySolidColor = (color: string, name: string) => {
    onUpdateLayer({ color, gradient: undefined });
    toast.success(`Applied ${name} color`);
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
        <Sparkles className="w-5 h-5 text-purple-400" />
        <h2 className="text-white">Edit Layer</h2>
      </div>

      {/* Layer Name */}
      <div>
        <label className="block text-white/80 mb-2">Layer Name</label>
        <input
          type="text"
          value={layer.name}
          onChange={(e) => onUpdateLayer({ name: e.target.value })}
          className="w-full bg-black/30 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-white/30 focus:outline-none focus:border-purple-500 transition-colors"
        />
      </div>

      {/* Glow Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <label className="text-white/80">Glow</label>
          </div>
          <span className="text-purple-400">{layer.glow}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={layer.glow}
          onChange={(e) =>
            handleSliderChange('glow', parseInt(e.target.value), 'Glow')
          }
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Transparency Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Droplet className="w-4 h-4 text-blue-400" />
            <label className="text-white/80">Transparency</label>
          </div>
          <span className="text-purple-400">{layer.transparency}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={layer.transparency}
          onChange={(e) =>
            handleSliderChange(
              'transparency',
              parseInt(e.target.value),
              'Transparency'
            )
          }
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
          <span className="text-purple-400">{layer.blur}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="50"
          value={layer.blur}
          onChange={(e) =>
            handleSliderChange('blur', parseInt(e.target.value), 'Blur')
          }
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Solid Colors */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Palette className="w-4 h-4 text-pink-400" />
          <label className="text-white/80">Solid Colors</label>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {presetColors.map((preset) => (
            <motion.button
              key={preset.name}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => applySolidColor(preset.color, preset.name)}
              className="h-12 rounded-lg border-2 border-white/10 hover:border-white/30 transition-all relative overflow-hidden group"
              style={{ backgroundColor: preset.color }}
            >
              <span className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center text-white opacity-0 group-hover:opacity-100">
                {preset.name}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Gradients */}
      <div>
        <label className="text-white/80 mb-3 block">Gradients</label>
        <div className="grid grid-cols-2 gap-2">
          {presetGradients.map((preset) => (
            <motion.button
              key={preset.name}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => applyGradient(preset.from, preset.to, preset.name)}
              className="h-16 rounded-lg border-2 border-white/10 hover:border-white/30 transition-all relative overflow-hidden group"
              style={{
                background: `linear-gradient(135deg, ${preset.from}, ${preset.to})`,
              }}
            >
              <span className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center text-white opacity-0 group-hover:opacity-100">
                {preset.name}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Custom Color Picker */}
      <div>
        <label className="text-white/80 mb-3 block">Custom Color</label>
        <div className="flex gap-2">
          <input
            type="color"
            value={layer.color}
            onChange={(e) => {
              onUpdateLayer({ color: e.target.value, gradient: undefined });
              toast.info('Custom color applied');
            }}
            className="w-16 h-10 rounded-lg cursor-pointer bg-transparent border border-white/10"
          />
          <input
            type="text"
            value={layer.color}
            onChange={(e) => {
              onUpdateLayer({ color: e.target.value, gradient: undefined });
            }}
            className="flex-1 bg-black/30 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-white/30 focus:outline-none focus:border-purple-500 transition-colors"
            placeholder="#000000"
          />
        </div>
      </div>
    </motion.div>
  );
}
