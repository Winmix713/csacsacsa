import { motion } from 'motion/react';
import type { Layer } from '../App';

interface PhonePreviewProps {
  layers: Layer[];
}

export function PhonePreview({ layers }: PhonePreviewProps) {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-black/30 backdrop-blur-xl border border-white/10 rounded-2xl p-8"
    >
      <div className="flex flex-col items-center">
        <h2 className="text-white mb-6">Live Preview</h2>

        {/* Phone Frame */}
        <div className="relative">
          {/* Phone Bezel */}
          <div className="bg-slate-950 rounded-[3rem] p-3 shadow-2xl border-4 border-slate-800">
            {/* Screen */}
            <div className="relative w-[280px] h-[560px] bg-black rounded-[2.5rem] overflow-hidden">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-950 rounded-b-2xl z-10" />

              {/* Layer Stack */}
              <div className="relative w-full h-full overflow-hidden">
                {layers
                  .filter((layer) => layer.visible)
                  .map((layer, index) => (
                    <motion.div
                      key={layer.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: layer.transparency / 100 }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-0"
                      style={{
                        zIndex: index,
                      }}
                    >
                      <div
                        className="w-full h-full"
                        style={{
                          background: layer.gradient
                            ? `linear-gradient(135deg, ${layer.gradient.from}, ${layer.gradient.to})`
                            : layer.color,
                          filter: `blur(${layer.blur}px)`,
                          boxShadow: layer.glow > 0
                            ? `0 0 ${layer.glow * 2}px ${layer.glow}px ${layer.color}40`
                            : 'none',
                        }}
                      />
                    </motion.div>
                  ))}

                {/* Sample Content Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none p-8">
                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="text-center w-full"
                  >
                    {/* Demo UI Elements */}
                    <div className="mb-8">
                      <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full mx-auto mb-4 flex items-center justify-center border border-white/20">
                        <div className="w-16 h-16 bg-white/20 rounded-full" />
                      </div>
                    </div>

                    {/* Glass cards demo */}
                    <div className="space-y-3">
                      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-4">
                        <div className="h-2 bg-white/40 rounded-full w-3/4 mx-auto" />
                      </div>
                      <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-4">
                        <div className="h-2 bg-white/40 rounded-full w-2/3 mx-auto" />
                      </div>
                    </div>

                    <p className="text-white/90 mt-6 mb-2">Effect Studio</p>
                    <p className="text-white/50 text-sm">Live preview of your design</p>
                  </motion.div>
                </div>
              </div>

              {/* Bottom Indicator */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full z-10" />
            </div>
          </div>

          {/* Floating Elements */}
          <motion.div
            animate={{
              rotate: [0, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute -top-4 -right-4 w-20 h-20 bg-purple-500/20 rounded-full blur-xl"
          />
          <motion.div
            animate={{
              rotate: [360, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute -bottom-4 -left-4 w-24 h-24 bg-pink-500/20 rounded-full blur-xl"
          />
        </div>

        {/* Info */}
        <div className="mt-6 text-center">
          <p className="text-white/60">
            {layers.filter((l) => l.visible).length} of {layers.length} layers visible
          </p>
          <p className="text-white/40 text-sm mt-1">
            Switch between effect editors to customize
          </p>
        </div>
      </div>
    </motion.div>
  );
}