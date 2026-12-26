export const profile: { name: string; intro: string; portrait?: string } = {
  name: 'Elodie Xie',
  intro: 'A personal collection of projects, interests, and reflections from my high school years.',
};

export const sections = ['projects', 'achievements', 'activities', 'journal', 'interests', 'cv'] as const;
export type Section = typeof sections[number];
export const labels: Record<Section,string> = {
  projects: 'Projects', journal: 'Journal', interests: 'Interests',
  achievements: 'Achievements', activities: 'Activities', cv: 'CV',
};
export const number = (n: number) => String(n).padStart(2, '0');
export const dateLabel = (date: Date) => date.toLocaleDateString('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});
