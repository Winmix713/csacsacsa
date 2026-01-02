import { Shield, Circle, Droplets, Wind, Target, Shapes } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';
import type { Layer } from '../App';
import { lightenColor, darkenColor } from '../lib/color-utils';

interface NeumorphismEditorProps {
  layer: Layer;
  onUpdateLayer: (updates: Partial<Layer>) => void;
}

type NeumorphismShape = 'flat' | 'concave' | 'convex' | 'pressed';

interface NeumorphismSettings {
  size: number;
  radius: number;
  distance: number;
  intensity: number;
  blur: number;
  shape: NeumorphismShape;
  lightAngle: number;
}

export function NeumorphismEditor({ layer, onUpdateLayer }: NeumorphismEditorProps) {
  const [neuroSettings, setNeuroSettings] = useState<NeumorphismSettings>({
    size: 200,
    radius: 50,
    distance: 20,
    intensity: 0.15,
    blur: 60,
    shape: 'flat',
    lightAngle: 145,
  });

  const updateNeuroSetting = <K extends keyof NeumorphismSettings>(
    key: K,
    value: NeumorphismSettings[K]
  ) => {
    setNeuroSettings((prev) => ({ ...prev, [key]: value }));
    
    if (key === 'blur') {
      onUpdateLayer({ blur: (value as number) / 3 });
    }
  };

  const presets = [
    {
      name: 'Soft',
      icon: '🌙',
      settings: { distance: 15, intensity: 0.1, blur: 40, shape: 'flat' as const },
    },
    {
      name: 'Raised',
      icon: '⬆️',
      settings: { distance: 20, intensity: 0.2, blur: 60, shape: 'convex' as const },
    },
    {
      name: 'Pressed',
      icon: '⬇️',
      settings: { distance: 18, intensity: 0.18, blur: 50, shape: 'pressed' as const },
    },
    {
      name: 'Concave',
      icon: '🔘',
      settings: { distance: 22, intensity: 0.15, blur: 55, shape: 'concave' as const },
    },
  ];

  const applyPreset = (preset: typeof presets[0]) => {
    setNeuroSettings((prev) => ({ ...prev, ...preset.settings }));
    onUpdateLayer({ blur: preset.settings.blur / 3 });
    toast.success(`Applied ${preset.name} preset`);
  };

  const getLightColor = () => lightenColor(layer.color, neuroSettings.intensity * 100);
  const getDarkColor = () => darkenColor(layer.color, neuroSettings.intensity * 100);

  const generateCSS = () => {
    const lightColor = getLightColor();
    const darkColor = getDarkColor();
    const d = neuroSettings.distance;
    const b = neuroSettings.blur;

    let css = `border-radius: ${neuroSettings.radius}px;
background: ${layer.color};
`;

    switch (neuroSettings.shape) {
      case 'flat':
        css += `box-shadow: ${d}px ${d}px ${b}px ${darkColor},
            -${d}px -${d}px ${b}px ${lightColor};`;
        break;
      case 'concave':
        css += `background: linear-gradient(${neuroSettings.lightAngle}deg, ${darkColor}, ${lightColor});
box-shadow: ${d}px ${d}px ${b}px ${darkColor},
            -${d}px -${d}px ${b}px ${lightColor};`;
        break;
      case 'convex':
        css += `background: linear-gradient(${neuroSettings.lightAngle}deg, ${lightColor}, ${darkColor});
box-shadow: ${d}px ${d}px ${b}px ${darkColor},
            -${d}px -${d}px ${b}px ${lightColor};`;
        break;
      case 'pressed':
        css += `box-shadow: inset ${d}px ${d}px ${b}px ${darkColor},
            inset -${d}px -${d}px ${b}px ${lightColor};`;
        break;
    }

    return css;
  };

  const getShapeStyle = () => {
    const lightColor = getLightColor();
    const darkColor = getDarkColor();
    const d = neuroSettings.distance;
    const b = neuroSettings.blur;

    const baseStyle = {
      borderRadius: `${neuroSettings.radius}px`,
      background: layer.color,
    };

    switch (neuroSettings.shape) {
      case 'flat':
        return {
          ...baseStyle,
          boxShadow: `${d}px ${d}px ${b}px ${darkColor}, -${d}px -${d}px ${b}px ${lightColor}`,
        };
      case 'concave':
        return {
          ...baseStyle,
          background: `linear-gradient(${neuroSettings.lightAngle}deg, ${darkColor}, ${lightColor})`,
          boxShadow: `${d}px ${d}px ${b}px ${darkColor}, -${d}px -${d}px ${b}px ${lightColor}`,
        };
      case 'convex':
        return {
          ...baseStyle,
          background: `linear-gradient(${neuroSettings.lightAngle}deg, ${lightColor}, ${darkColor})`,
          boxShadow: `${d}px ${d}px ${b}px ${darkColor}, -${d}px -${d}px ${b}px ${lightColor}`,
        };
      case 'pressed':
        return {
          ...baseStyle,
          boxShadow: `inset ${d}px ${d}px ${b}px ${darkColor}, inset -${d}px -${d}px ${b}px ${lightColor}`,
        };
    }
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
        <Shield className="w-5 h-5 text-indigo-400" />
        <h2 className="text-white">Neumorphism Editor</h2>
      </div>

      {/* Preview Box */}
      <div 
        className="relative rounded-xl p-8 flex items-center justify-center"
        style={{
          background: layer.color,
        }}
      >
        {/* Neumorphic element */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center justify-center cursor-pointer"
          style={{
            width: `${neuroSettings.size}px`,
            height: `${neuroSettings.size}px`,
            ...getShapeStyle(),
          }}
        >
          <div 
            className="text-center"
            style={{ 
              color: neuroSettings.shape === 'pressed' ? getDarkColor() : getLightColor(),
            }}
          >
            Neuro<br/>Effect
          </div>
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

      {/* Shape Selector */}
      <div>
        <label className="text-white/80 mb-3 block">Shape Style</label>
        <div className="grid grid-cols-2 gap-2">
          {(['flat', 'concave', 'convex', 'pressed'] as const).map((shape) => (
            <motion.button
              key={shape}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                updateNeuroSetting('shape', shape);
                toast.info(`Shape: ${shape}`);
              }}
              className={`px-4 py-3 rounded-lg border transition-all capitalize ${
                neuroSettings.shape === shape
                  ? 'bg-purple-500/20 border-purple-500/50 text-purple-400'
                  : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10'
              }`}
            >
              {shape}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Size Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Shapes className="w-4 h-4 text-indigo-400" />
            <label className="text-white/80">Size</label>
          </div>
          <span className="text-purple-400">{neuroSettings.size}px</span>
        </div>
        <input
          type="range"
          min="100"
          max="300"
          value={neuroSettings.size}
          onChange={(e) => {
            const value = parseInt(e.target.value);
            updateNeuroSetting('size', value);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Radius Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Circle className="w-4 h-4 text-pink-400" />
            <label className="text-white/80">Border Radius</label>
          </div>
          <span className="text-purple-400">{neuroSettings.radius}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="150"
          value={neuroSettings.radius}
          onChange={(e) => {
            const value = parseInt(e.target.value);
            updateNeuroSetting('radius', value);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Distance Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-yellow-400" />
            <label className="text-white/80">Distance</label>
          </div>
          <span className="text-purple-400">{neuroSettings.distance}px</span>
        </div>
        <input
          type="range"
          min="5"
          max="50"
          value={neuroSettings.distance}
          onChange={(e) => {
            const value = parseInt(e.target.value);
            updateNeuroSetting('distance', value);
            toast.info(`Distance: ${value}px`);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Intensity Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-blue-400" />
            <label className="text-white/80">Intensity</label>
          </div>
          <span className="text-purple-400">{Math.round(neuroSettings.intensity * 100)}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={neuroSettings.intensity * 100}
          onChange={(e) => {
            const value = parseInt(e.target.value) / 100;
            updateNeuroSetting('intensity', value);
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
          <span className="text-purple-400">{neuroSettings.blur}px</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={neuroSettings.blur}
          onChange={(e) => {
            const value = parseInt(e.target.value);
            updateNeuroSetting('blur', value);
          }}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      {/* Light Angle Control */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-white/80">Light Angle</label>
          <span className="text-purple-400">{neuroSettings.lightAngle}°</span>
        </div>
        <input
          type="range"
          min="0"
          max="360"
          value={neuroSettings.lightAngle}
          onChange={(e) => {
            const value = parseInt(e.target.value);
            updateNeuroSetting('lightAngle', value);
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
          toast.success('Neumorphism CSS copied to clipboard!');
        }}
        className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-3 rounded-lg hover:from-indigo-600 hover:to-purple-600 transition-all"
      >
        Copy CSS Code
      </motion.button>
    </motion.div>
  );
}
