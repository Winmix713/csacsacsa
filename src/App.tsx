import { useState } from 'react';
import { Header } from './components/Header';
import { LoginModal } from './components/LoginModal';
import { EditorContainer } from './components/EditorContainer';
import { PhonePreview } from './components/PhonePreview';
import { LayerPanel } from './components/LayerPanel';
import { WelcomeBanner } from './components/WelcomeBanner';
import { QuickTips } from './components/QuickTips';
import { KeyboardShortcuts } from './components/KeyboardShortcuts';
import { Toaster } from 'sonner@2.0.3';

export interface Layer {
  id: string;
  name: string;
  visible: boolean;
  glow: number;
  transparency: number;
  blur: number;
  color: string;
  gradient?: {
    from: string;
    to: string;
  };
}

export default function App() {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [layers, setLayers] = useState<Layer[]>([
    {
      id: '1',
      name: 'Background',
      visible: true,
      glow: 0,
      transparency: 100,
      blur: 0,
      color: '#1a1a2e',
      gradient: {
        from: '#0f0c29',
        to: '#302b63',
      },
    },
  ]);
  const [selectedLayerId, setSelectedLayerId] = useState<string>('1');

  const selectedLayer = layers.find((l) => l.id === selectedLayerId);

  const updateLayer = (id: string, updates: Partial<Layer>) => {
    setLayers((prev) =>
      prev.map((layer) => (layer.id === id ? { ...layer, ...updates } : layer))
    );
  };

  const addLayer = () => {
    const newLayer: Layer = {
      id: Date.now().toString(),
      name: `Layer ${layers.length + 1}`,
      visible: true,
      glow: 20,
      transparency: 80,
      blur: 0,
      color: '#3b82f6',
    };
    setLayers((prev) => [...prev, newLayer]);
    setSelectedLayerId(newLayer.id);
  };

  const deleteLayer = (id: string) => {
    if (layers.length === 1) return;
    setLayers((prev) => prev.filter((l) => l.id !== id));
    if (selectedLayerId === id) {
      setSelectedLayerId(layers[0].id);
    }
  };

  const toggleLayerVisibility = (id: string) => {
    setLayers((prev) =>
      prev.map((layer) =>
        layer.id === id ? { ...layer, visible: !layer.visible } : layer
      )
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Toaster position="bottom-right" theme="dark" />
      
      <Header onLoginClick={() => setShowLoginModal(true)} />
      
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />

      <KeyboardShortcuts />

      <main className="container mx-auto px-4 py-8">
        <WelcomeBanner />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Layer Panel */}
          <div className="lg:col-span-3">
            <LayerPanel
              layers={layers}
              selectedLayerId={selectedLayerId}
              onSelectLayer={setSelectedLayerId}
              onAddLayer={addLayer}
              onDeleteLayer={deleteLayer}
              onToggleVisibility={toggleLayerVisibility}
            />
            <QuickTips />
          </div>

          {/* Phone Preview */}
          <div className="lg:col-span-5">
            <PhonePreview layers={layers} />
          </div>

          {/* Editor Panel */}
          <div className="lg:col-span-4">
            {selectedLayer && (
              <EditorContainer
                layer={selectedLayer}
                onUpdateLayer={(updates) => updateLayer(selectedLayer.id, updates)}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}