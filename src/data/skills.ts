export type SkillLevel = 'Expert' | 'Advanced' | 'Intermediate' | 'Basic';

export interface Skill {
  name: string;
  level: SkillLevel;
}

export const skills: Skill[] = [
  { name: 'Python', level: 'Expert' },
  { name: 'C++', level: 'Advanced' },
  { name: 'Java', level: 'Intermediate' },
  { name: 'R', level: 'Basic' },
  { name: 'REST', level: 'Expert' },
  { name: 'Git', level: 'Advanced' },
  { name: 'OpenCV', level: 'Advanced' },
  { name: 'PyTorch', level: 'Advanced' },
  { name: 'Tensorflow', level: 'Advanced' },
  { name: 'MySQL', level: 'Advanced' },
  { name: 'MongoDB', level: 'Intermediate' },
  { name: 'AWS', level: 'Advanced' },
  { name: 'Hugging Face', level: 'Advanced' },
  { name: 'Langchain', level: 'Advanced' },
  { name: 'Pandas', level: 'Advanced' },
];

export const levelStyles: Record<SkillLevel, string> = {
  Expert: 'bg-foreground text-surface',
  Advanced: 'bg-foreground/80 text-surface',
  Intermediate: 'bg-foreground/50 text-foreground',
  Basic: 'bg-card text-muted border border-line',
};
