export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  img: string;
  id: string;
  location: string;
  focus: string;
  description: string;
  specialties: string[];
};

export const teamMembers: TeamMember[] = [
  {
    slug: 'elena-rostova',
    name: 'Elena Rostova',
    role: 'Creative Director',
    img: 'https://picsum.photos/seed/elena/800/1000',
    id: 'A7X9K2',
    location: 'London / Remote',
    focus: 'Brand worlds and launch narratives',
    description:
      'Placeholder profile copy for Elena Rostova. Replace this section with her full story, leadership approach, and the creative direction she brings to campaigns, digital experiences, and brand systems.',
    specialties: ['Creative systems', 'Campaign direction', 'Brand storytelling'],
  },
  {
    slug: 'marcus-chen',
    name: 'Marcus Chen',
    role: 'Lead Engineer',
    img: 'https://picsum.photos/seed/marcus/800/1000',
    id: 'B4M1P8',
    location: 'Singapore / Remote',
    focus: 'High-performance web platforms',
    description:
      'Placeholder profile copy for Marcus Chen. Use this area for his engineering background, technical leadership, and the way he turns complex product goals into stable, polished builds.',
    specialties: ['Architecture', 'Performance', 'Interactive systems'],
  },
  {
    slug: 'sarah-jenkins',
    name: 'Sarah Jenkins',
    role: 'VFX Supervisor',
    img: 'https://picsum.photos/seed/sarah/800/1000',
    id: 'C9L3Q5',
    location: 'Toronto / Hybrid',
    focus: 'Motion language and cinematic polish',
    description:
      'Placeholder profile copy for Sarah Jenkins. This can later describe her visual effects process, production expertise, and how she shapes motion-heavy work into a cohesive final experience.',
    specialties: ['VFX direction', 'Motion design', 'Post-production'],
  },
  {
    slug: 'david-kim',
    name: 'David Kim',
    role: 'Drone Operator',
    img: 'https://picsum.photos/seed/david/800/1000',
    id: 'D2R6V4',
    location: 'Seoul / On-site',
    focus: 'Aerial capture for industrial stories',
    description:
      'Placeholder profile copy for David Kim. Add his field experience, safety expertise, and the kind of aerial perspective he contributes to industrial, documentary, and branded productions.',
    specialties: ['Aerial capture', 'Survey visuals', 'On-location operations'],
  },
];

export function getTeamMember(slug: string) {
  return teamMembers.find((member) => member.slug === slug);
}
