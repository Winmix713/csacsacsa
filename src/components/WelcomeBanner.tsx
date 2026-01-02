import { Sparkles, Wine, Box, Shield, Layers } from 'lucide-react';
import { motion } from 'motion/react';

export function WelcomeBanner() {
  const features = [
    {
      icon: Sparkles,
      name: 'Glow',
      color: 'from-yellow-500 to-orange-500',
      description: 'Radiant light effects',
    },
    {
      icon: Wine,
      name: 'Glass',
      color: 'from-cyan-500 to-blue-500',
      description: 'Frosted glass blur',
    },
    {
      icon: Box,
      name: 'Clay',
      color: 'from-orange-500 to-red-500',
      description: 'Soft 3D shapes',
    },
    {
      icon: Shield,
      name: 'Neuro',
      color: 'from-indigo-500 to-purple-500',
      description: 'Soft UI design',
    },
    {
      icon: Layers,
      name: 'Layers',
      color: 'from-purple-500 to-pink-500',
      description: 'Multi-effect combo',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-8"
    >
      <div className="bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-orange-500/10 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8">
        <div className="text-center mb-6">
          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="inline-block mb-4"
          >
            <Sparkles className="w-12 h-12 text-purple-400" />
          </motion.div>
          <h1 className="text-3xl md:text-4xl text-white mb-3">
            Unified CSS Effect Generator
          </h1>
          <p className="text-white/60 max-w-2xl mx-auto">
            Create stunning visual effects with 5 powerful editors. Glow, Glassmorphism,
            Claymorphism, Neumorphism, and Layer composition all in one tool.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="bg-black/20 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-center hover:border-white/20 transition-all"
              >
                <div
                  className={`w-10 h-10 mx-auto mb-2 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-white mb-1">{feature.name}</div>
                <div className="text-white/50 text-xs">{feature.description}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
