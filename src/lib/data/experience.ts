export type Experience = {
	id: string;
	company: string;
	role: string;
	period: string;
	location: string;
	highlights: string[];
};

export const experiences: Experience[] = [
	{
		id: 'edi',
		company: 'PT. Electronic Data Interchange Indonesia',
		role: 'React JS Developer',
		period: 'Jul 2023 — Dec 2024',
		location: 'Jakarta, ID',
		highlights: [
			'Implemented micro-frontends for existing modules by overriding CRA with CRACO and Webpack.',
			'Improved the export & import management app with React, Redux, Ant Design and micro-frontends.',
			'Reduced 6,000+ lines of code by re-engineering the codebase with React functional components.'
		]
	},
	{
		id: 'semai',
		company: 'PT. Semai Raya International',
		role: 'Web Developer',
		period: 'Jun 2022 — Jun 2023',
		location: 'Jakarta, ID',
		highlights: [
			'Built Semai ADIS, used by one of Indonesia’s largest palm-oil companies to monitor CPO & PKO supply chains across 8 mills in Kalimantan.',
			'Delivered two dashboards in one month with histograms, pie charts, bar charts and complex filtering.',
			'Built a map tracking system for 100+ trucks using MapBox, and implemented Keycloak SSO via REST API and Keycloak JS.',
			'Helped configure production environments (SymmetricDS, Apache Server, SSL, FileZilla) and managed sprints in ClickUp.'
		]
	},
	{
		id: 'mayar',
		company: 'PT. Mayar Kernel Supernova',
		role: 'Software Engineer',
		period: 'Dec 2021 — Jun 2022',
		location: 'Bandung, ID',
		highlights: [
			'Developed a platform used by 1,000+ digital creators to manage payments and sell physical and digital products.',
			'Organised SQL queries with joins across CockroachDB to power richer user dashboards.',
			'Enhanced the GraphQL playground using React functional components.'
		]
	},
	{
		id: 'ugm',
		company: 'Universitas Gunadarma — LP Komputerisasi',
		role: 'Course Instructor',
		period: 'Sep 2020 — Sep 2022',
		location: 'Depok, ID',
		highlights: [
			'Guided 30+ students through basic to intermediate database courses (MySQL, Oracle, SQL Server).',
			'Graded student activities and exams.'
		]
	}
];

export const education = {
	school: 'Universitas Gunadarma',
	degree: 'Bachelor of Computer Science',
	period: 'Aug 2018 — Sep 2022',
	location: 'Depok, ID',
	detail:
		'GPA 3.77 / 4.0 · Algorithms, Data Structures, OOP, Database, Operating Systems, Networking'
} as const;

export const involvement = {
	title: 'Open source',
	description:
		'Contributed to an annual open-source event — bug fixes and small features during Hacktoberfest 2020 and 2021.',
	link: 'https://github.com/adityaqudaedah'
} as const;
