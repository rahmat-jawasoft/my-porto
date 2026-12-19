export type Project = {
	id: string;
	title: string;
	subtitle: string;
	description: string;
	year: string;
	tags: string[];
	demo?: string;
	source: string;
	featured?: boolean;
	/** Tailwind gradient classes used for the card cover */
	cover: string;
	/** Short monogram shown on the cover */
	monogram: string;
};

export const projects: Project[] = [
	{
		id: 'makan-web',
		title: 'Makan',
		subtitle: 'Public web for a food-diary app',
		description:
			'Marketing site and public restaurant pages for Makan — a food diary that helps people decide what to order. Now live at makanofficial.com on Firebase App Hosting, with EN/ID internationalisation, live Firestore aggregates, public Eat-or-Yeet standings and scroll-driven scenes.',
		year: '2026',
		tags: ['Next.js 16', 'React 19', 'TypeScript', 'next-intl', 'Firebase', 'Tailwind'],
		demo: 'https://www.makanofficial.com',
		source: 'https://github.com/jawasoft-services/makan-web',
		featured: true,
		cover: 'from-amber-300 via-orange-300 to-rose-300',
		monogram: 'M'
	},
	{
		id: 'dkriuk-apps',
		title: 'Dkriuk Apps',
		subtitle: 'Offline-first POS & finance PWA',
		description:
			'An offline-first cashier and bookkeeping PWA for a fried-chicken stall. Local Dexie database is the source of truth, with two-way Supabase sync (push queue plus pull on refresh), store accounts with password recovery and device switching, PIN lock, backups, CSV export and WhatsApp receipts. Menus and stock are grouped by category with gram-level units. Indonesian UI, tests, strict TypeScript and Cloudflare Pages-ready.',
		year: '2026',
		tags: ['React 19', 'TypeScript', 'Vite', 'Tailwind 4', 'Dexie', 'Supabase', 'PWA', 'Vitest'],
		source: 'https://github.com/rahmat-jawasoft/dkriuk-apps',
		featured: true,
		cover: 'from-red-300 via-orange-200 to-amber-200',
		monogram: 'D'
	},
	{
		id: 'pokemon-awesome',
		title: 'Pokemon Awesome',
		subtitle: 'Pokémon information web app',
		description:
			'Fetches and displays Pokémon types, sprites, abilities, base stats and moves from PokéAPI, with context-based authentication and a persistent session in localStorage.',
		year: '2025',
		tags: ['Next.js 15', 'TypeScript', 'React Query', 'React Hook Form', 'Tailwind', 'PokeAPI'],
		demo: 'https://pokemon-awesome-pied.vercel.app',
		source: 'https://github.com/adityaqudaedah/pokemon-awesome',
		cover: 'from-yellow-300 via-amber-200 to-orange-300',
		monogram: 'P'
	},
	{
		id: 'github-explorer',
		title: 'GitHub Repo Explorer',
		subtitle: 'Search repositories with the GitHub API',
		description:
			'Responsive repository search powered by the GitHub API, with schema validation and client-side caching. Deployed on Vercel.',
		year: '2023',
		tags: ['Next.js 13', 'TypeScript', 'Zod', 'SWR', 'Tailwind', 'GitHub API'],
		demo: 'https://github-repositories-explorer-pearl.vercel.app',
		source: 'https://github.com/adityaqudaedah/Github-Repositories-Explorer',
		cover: 'from-slate-300 via-zinc-200 to-neutral-300',
		monogram: 'GH'
	},
	{
		id: 'ask-by-rahmat',
		title: 'Ask By Rahmat',
		subtitle: 'Anonymous question rooms',
		description:
			'A Secreto-like app where people share a question-room link on social media and receive anonymous questions, backed by Supabase.',
		year: '2022',
		tags: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind'],
		demo: 'https://ask-by-rahmat.vercel.app',
		source: 'https://github.com/adityaqudaedah/ask-by-rahmat',
		cover: 'from-violet-300 via-fuchsia-200 to-pink-300',
		monogram: 'A'
	},
	{
		id: 'order-management',
		title: 'Order Management',
		subtitle: 'Bulk order editor with smart pricing',
		description:
			'Admin mockup that lets users create and edit multiple orders in a single submit, with automatic price calculation based on product type and quantity.',
		year: '2024',
		tags: ['Next.js 14', 'TypeScript', 'React Query', 'React Hook Form', 'Axios'],
		source: 'https://github.com/adityaqudaedah/order-management-app',
		cover: 'from-sky-300 via-cyan-200 to-teal-300',
		monogram: 'O'
	},
	{
		id: 'ethereum-evote',
		title: 'E-Voting System',
		subtitle: 'Smart-contract based voting simulation',
		description:
			'An e-voting web app for a student council election simulation, using a Solidity smart contract as the system logic and MetaMask for wallet connection.',
		year: '2022',
		tags: ['React', 'Solidity', 'Ethers.js', 'Hardhat', 'MetaMask'],
		source: 'https://github.com/adityaqudaedah/Ethereum-Evote',
		cover: 'from-indigo-300 via-blue-200 to-sky-300',
		monogram: 'E'
	},
	{
		id: 'go-restful-api',
		title: 'Go RESTful API',
		subtitle: 'Small REST service in Go',
		description:
			'A REST API service written in Go, part of my backend experiments alongside frontend work.',
		year: '2023',
		tags: ['Go', 'REST', 'SQL'],
		source: 'https://github.com/adityaqudaedah/go-restful-api',
		cover: 'from-cyan-300 via-teal-200 to-emerald-300',
		monogram: 'Go'
	}
];
