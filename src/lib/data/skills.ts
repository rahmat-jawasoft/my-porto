export type SkillGroup = {
	id: string;
	title: string;
	items: string[];
};

export const skillGroups: SkillGroup[] = [
	{
		id: 'languages',
		title: 'Languages',
		items: ['TypeScript', 'JavaScript (ES6+)', 'Go', 'SQL', 'GraphQL', 'HTML', 'CSS', 'Java']
	},
	{
		id: 'frontend',
		title: 'Frontend',
		items: [
			'React',
			'Next.js',
			'Svelte / SvelteKit',
			'Tailwind CSS',
			'Redux Toolkit',
			'React Query',
			'React Hook Form',
			'MUI',
			'Ant Design'
		]
	},
	{
		id: 'backend-tools',
		title: 'Backend & Tools',
		items: [
			'Node.js',
			'PostgreSQL',
			'CockroachDB',
			'MongoDB',
			'Supabase',
			'Firebase',
			'Docker',
			'Git',
			'Webpack / CRACO',
			'Vitest'
		]
	}
];
