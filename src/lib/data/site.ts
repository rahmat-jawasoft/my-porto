export const site = {
	name: 'Rahmat Aditya Qudaedah',
	shortName: 'Rahmat Aditya',
	role: 'Software Engineer',
	tagline:
		'React & Svelte developer who likes turning messy problems into clean, usable interfaces.',
	availability: 'Open to new opportunities',
	location: 'Jakarta, Indonesia',
	email: 'adityaqudaedah@gmail.com',
	whatsapp: 'https://wa.me/6285973162728',
	linkedin: 'https://linkedin.com/in/rahmatadityaqudaedah',
	github: 'https://github.com/adityaqudaedah',
	summary:
		'Software engineer with 4+ years building web applications for companies and products in Indonesia. I work mostly in the React ecosystem — React, Next.js and TypeScript — and care about maintainable code, clear data flows and interfaces that people can actually use.',
	stats: [
		{ value: '4+', label: 'Years of experience' },
		{ value: '4', label: 'Companies worked with' },
		{ value: '3.77', label: 'GPA / 4.0' },
		{ value: '8', label: 'Featured projects' }
	]
} as const;

export const navLinks = [
	{ label: 'About', href: '#about' },
	{ label: 'Skills', href: '#skills' },
	{ label: 'Experience', href: '#experience' },
	{ label: 'Projects', href: '#projects' },
	{ label: 'Contact', href: '#contact' }
] as const;
