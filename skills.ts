// src/data/skills.ts
export const skillsData = {
  categories: [
    {
      name: 'Frontend Development',
      icon: 'Code2',
      skills: [
        { name: 'React', level: 95 },
        { name: 'Next.js', level: 92 },
        { name: 'TypeScript', level: 90 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'Vue.js', level: 85 },
        { name: 'Angular', level: 75 },
      ],
    },
    {
      name: 'Backend Development',
      icon: 'Server',
      skills: [
        { name: 'Node.js', level: 88 },
        { name: 'Python', level: 82 },
        { name: 'PostgreSQL', level: 85 },
        { name: 'MongoDB', level: 80 },
        { name: 'GraphQL', level: 78 },
        { name: 'Redis', level: 75 },
      ],
    },
    {
      name: 'UI/UX Design',
      icon: 'Palette',
      skills: [
        { name: 'Figma', level: 90 },
        { name: 'Adobe XD', level: 85 },
        { name: 'Photoshop', level: 88 },
        { name: 'Illustrator', level: 82 },
        { name: 'Prototyping', level: 90 },
        { name: 'User Research', level: 80 },
      ],
    },
    {
      name: 'Creative Skills',
      icon: 'Camera',
      skills: [
        { name: 'Video Editing', level: 85 },
        { name: 'Photography', level: 88 },
        { name: 'Motion Graphics', level: 78 },
        { name: 'Color Grading', level: 82 },
        { name: 'Sound Design', level: 75 },
      ],
    },
  ],
  tools: [
    'VS Code', 'Figma', 'Adobe Suite', 'DaVinci Resolve', 
    'Git', 'Docker', 'AWS', 'Vercel', 'Notion', 'Linear'
  ],
}