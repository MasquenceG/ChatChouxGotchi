import type { Mood } from '@/hooks/useCreatureStats';

export interface CreatureSvgProps {
  mood: Mood;
  /** Classe CSS additionnelle (animations d'action ponctuelles). */
  className?: string;
}

/** Chemin SVG de la bouche selon l'humeur (réutilisé par les deux persos). */
export function mouthPath(mood: Mood): string {
  switch (mood) {
    case 'happy':
      return 'M 40 70 Q 50 82 60 70'; // sourire
    case 'sad':
      return 'M 40 78 Q 50 68 60 78'; // moue
    case 'asleep':
      return 'M 43 74 Q 50 78 57 74'; // léger
    case 'neutral':
    default:
      return 'M 42 74 L 58 74'; // trait
  }
}
