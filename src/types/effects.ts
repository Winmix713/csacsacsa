// Effect Types
export type EffectType = 'glow' | 'glass' | 'clay' | 'neumorphism';
export type BlendMode = 'normal' | 'multiply' | 'screen' | 'overlay' | 'darken' | 'lighten';
export type NeumorphismShape = 'flat' | 'concave' | 'convex' | 'pressed';

// Glow Effect Settings
export interface GlowSettings {
  intensity: number;
  radius: number;
  spread: number;
  quality: number;
  innerGlow: boolean;
  outerGlow: boolean;
  pulseEffect: boolean;
  pulseSpeed: number;
}

// Glassmorphism Settings
export interface GlassSettings {
  blur: number;
  transparency: number;
  refraction: number;
  borderOpacity: number;
  borderRadius: number;
  depth: number;
  saturation: number;
}

// Claymorphism Settings
export interface ClaySettings {
  roundness: number;
  opacity: number;
  depth: number;
  blur: number;
  shadowColor: string;
  innerShadowIntensity: number;
  highlightIntensity: number;
}

// Neumorphism Settings
export interface NeumorphismSettings {
  size: number;
  radius: number;
  distance: number;
  intensity: number;
  blur: number;
  shape: NeumorphismShape;
  lightAngle: number;
}

// Effect Preset
export interface EffectPreset {
  id: string;
  name: string;
  type: EffectType;
  icon: string;
  description: string;
  settings: GlowSettings | GlassSettings | ClaySettings | NeumorphismSettings;
}

// CSS Output
export interface CSSOutput {
  raw: string;
  tailwind: string;
  variables: Record<string, string>;
}
