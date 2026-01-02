import { Sparkles, Wine, Box, Layers3, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { EditorPanel } from './EditorPanel';
import { GlowEffectEditor } from './GlowEffectEditor';
import { GlassmorphismEditor } from './GlassmorphismEditor';
import { ClaymorphismEditor } from './ClaymorphismEditor';
import { NeumorphismEditor } from './NeumorphismEditor';
import type { Layer } from '../App';

interface EditorContainerProps {
  layer: Layer;
  onUpdateLayer: (updates: Partial<Layer>) => void;
}

type EditorMode = 'layers' | 'glow' | 'glass' | 'clay' | 'neumorphism';

export function EditorContainer({ layer, onUpdateLayer }: EditorContainerProps) {
  const [mode, setMode] = useState<EditorMode>('layers');

  const modes = [
    { id: 'layers' as const, label: 'Layer Editor', icon: Layers3 },
    { id: 'glow' as const, label: 'Glow', icon: Sparkles },
    { id: 'glass' as const, label: 'Glass', icon: Wine },
    { id: 'clay' as const, label: 'Clay', icon: Box },
    { id: 'neumorphism' as const, label: 'Neuro', icon: Shield },
  ];

  return (
    <div className="space-y-4">
      {/* Mode Switcher */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-black/30 backdrop-blur-xl border border-white/10 rounded-2xl p-2"
      >
        <div className="grid grid-cols-5 gap-2">
          {modes.map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                onClick={() => setMode(m.id)}
                className={`flex flex-col items-center justify-center gap-1 px-2 py-3 rounded-lg transition-all ${
                  mode === m.id
                    ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50'
                    : 'text-white/60 hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-xs">{m.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Editor Content */}
      {mode === 'layers' && <EditorPanel layer={layer} onUpdateLayer={onUpdateLayer} />}
      {mode === 'glow' && <GlowEffectEditor layer={layer} onUpdateLayer={onUpdateLayer} />}
      {mode === 'glass' && <GlassmorphismEditor layer={layer} onUpdateLayer={onUpdateLayer} />}
      {mode === 'clay' && <ClaymorphismEditor layer={layer} onUpdateLayer={onUpdateLayer} />}
      {mode === 'neumorphism' && (
        <NeumorphismEditor layer={layer} onUpdateLayer={onUpdateLayer} />
      )}
    </div>
  );
}
