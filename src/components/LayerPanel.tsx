import { Plus, Eye, EyeOff, Trash2, Layers } from 'lucide-react';
import { motion } from 'motion/react';
import { toast } from 'sonner@2.0.3';
import type { Layer } from '../App';

interface LayerPanelProps {
  layers: Layer[];
  selectedLayerId: string;
  onSelectLayer: (id: string) => void;
  onAddLayer: () => void;
  onDeleteLayer: (id: string) => void;
  onToggleVisibility: (id: string) => void;
}

export function LayerPanel({
  layers,
  selectedLayerId,
  onSelectLayer,
  onAddLayer,
  onDeleteLayer,
  onToggleVisibility,
}: LayerPanelProps) {
  const handleAddLayer = () => {
    onAddLayer();
    toast.success('New layer added');
  };

  const handleDeleteLayer = (id: string, name: string) => {
    if (layers.length === 1) {
      toast.error('Cannot delete the last layer');
      return;
    }
    onDeleteLayer(id);
    toast.success(`Deleted ${name}`);
  };

  const handleToggleVisibility = (id: string, visible: boolean) => {
    onToggleVisibility(id);
    toast.info(visible ? 'Layer hidden' : 'Layer visible');
  };

  return (
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-black/30 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-purple-400" />
          <h2 className="text-white">Layers</h2>
        </div>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleAddLayer}
          className="p-2 bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" />
        </motion.button>
      </div>

      {/* Layers List */}
      <div className="space-y-2">
        {layers.map((layer, index) => (
          <motion.div
            key={layer.id}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => onSelectLayer(layer.id)}
            className={`p-3 rounded-lg cursor-pointer transition-all ${
              selectedLayerId === layer.id
                ? 'bg-purple-500/20 border border-purple-500/50'
                : 'bg-white/5 border border-transparent hover:bg-white/10'
            }`}
          >
            <div className="flex items-center justify-between">
              {/* Layer Info */}
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <div
                  className="w-8 h-8 rounded-md flex-shrink-0"
                  style={{
                    background: layer.gradient
                      ? `linear-gradient(135deg, ${layer.gradient.from}, ${layer.gradient.to})`
                      : layer.color,
                    opacity: layer.transparency / 100,
                  }}
                />
                <span className="text-white truncate">{layer.name}</span>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-1">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleVisibility(layer.id, layer.visible);
                  }}
                  className="p-1 hover:bg-white/10 rounded transition-colors"
                >
                  {layer.visible ? (
                    <Eye className="w-4 h-4 text-white/60" />
                  ) : (
                    <EyeOff className="w-4 h-4 text-white/30" />
                  )}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteLayer(layer.id, layer.name);
                  }}
                  className="p-1 hover:bg-red-500/20 rounded transition-colors"
                  disabled={layers.length === 1}
                >
                  <Trash2
                    className={`w-4 h-4 ${
                      layers.length === 1 ? 'text-white/20' : 'text-red-400'
                    }`}
                  />
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
