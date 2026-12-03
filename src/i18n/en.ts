import type { Content } from './index';

export const en: Content = {
	meta: {
		title: 'Guilherme Marinho | Full Stack & Security Solutions',
		description:
			'Portfolio of Guilherme Marinho, a full stack developer focused on .NET and Python back-end, applied AI and security. Projects with ASP.NET, FastAPI, Next.js, LangChain and RAG.',
		ogImageAlt: 'Guilherme Marinho — Full Stack Developer (.NET, Python and applied AI)',
		jobTitle: 'Full Stack Developer',
	},
	nav: {
		home: 'Home',
		about: 'About',
		projects: 'Projects',
		contact: 'Contact',
		cta: "Let's Talk",
		language: 'Language',
	},
	hero: {
		available: 'Available for new projects',
		headline: ['Code that', 'solves.', 'Security', 'that protects.'],
		intro:
			'I turn ideas into robust full stack solutions, combining clean development with security expertise. For startups and companies that need more than code—they need trust.',
		ctaProjects: 'View Projects',
		ctaAbout: 'About Me',
		badgeSecurity: 'Security Focused',
		badgeFullStack: 'Full Stack Developer',
	},
	about: {
		titleLead: 'From design and infrastructure to',
		titleHighlight: 'Software Engineering, AI and Automation.',
		subtitle:
			'A journey built on continuous growth, full stack development, intelligent automation and modern solutions focused on performance, experience and security.',
		timeline: {
			freelancer: {
				year: '2019 — 2023',
				yearMobile: '2019-2023',
				title: 'Freelancer',
				highlight: 'Web & Design',
				description:
					'Landing pages and websites (HTML, CSS, JS, PHP and WordPress) for small businesses, with hosting and infrastructure on HostGator and Cloudflare, plus visual identity for social media.',
				tags: ['WordPress', 'CSS', 'JS', 'UI/UX'],
			},
			unip: {
				year: '2023 — 2025',
				yearMobile: '2023-2025',
				title: 'Computer Lab',
				highlight: 'Apprentice — UNIP',
				description:
					'Managed and maintained 9 labs with 250+ workstations (Windows and Linux), administered servers, virtual machines and VPNs, provided L1 and L2 support and contributed to web systems built with C#, .NET and PHP.',
				tags: ['Linux', 'Infra & Security'],
			},
			education: {
				year: '2023 — 2025',
				yearMobile: '2023-2025',
				title: 'Education',
				highlight: '& Bootcamps',
				description:
					'Degree in Systems Analysis and Development from UNIP (completed in 2025) and the WEX End-to-End Engineering program (DIO), with 90+ hours and 9 projects in C#, .NET, Docker and AWS.',
				tags: ['Python', '.NET', 'Cloud & DevOps'],
			},
			fadi: {
				year: '2025 — 2026',
				yearMobile: '2025-2026',
				title: 'IT',
				highlight: 'Assistant — FADI',
				description:
					'Built an AI solution that cut document migration to Google Cloud from 2 months to 2 weeks, optimized pages for a 66% increase in lead conversion, and managed the Sophia ERP and backups with Acronis and Google Cloud.',
				tags: ['WordPress', 'Sophia ERP', 'AI & Automation'],
			},
			current: {
				year: '2025 — Present',
				yearMobile: '2025-Present',
				title: 'Full Stack',
				highlight: '& AI Developer',
				description:
					'Freelance and personal projects: a management system for Web Prime Motors (ASP.NET Core and SQL Server, deployed on Azure) and AI projects with RAG, agents and automation, such as Nexus-AI, News Analytics and CleanChain.',
				tags: ['Full Stack', 'GenAI', 'AI Agents'],
			},
		},
		competencies: {
			title: 'Technical Skills',
			fullStack: 'Full Stack & Software Engineering',
			aiSecurity: 'AI, Automation & Cybersecurity',
		},
		education: {
			title: 'Education',
			degree: 'Systems Analysis and Development',
			institution: 'Universidade Paulista (UNIP) — Completed',
			certifications: ['Cybersecurity — DIO', 'Security Analyst — Cisco', 'AI Fundamentals — Google'],
		},
	},
	projects: {
		titleLead: 'Real problems,',
		titleMid: 'real solutions.',
		titleHighlight: 'Full Stack, AI and Automation.',
		subtitle:
			'Each project solves a specific problem — from complete web applications to automations powered by artificial intelligence.',
		featured: {
			nexus: {
				category: '// APPLIED AI & RAG',
				status: '🧠 AI Project',
				problem: 'Answer questions about a document base without making things up.',
				description:
					'Assistant with RAG, semantic search, reranking and hallucination control, always citing its sources. Tested with pytest and deployed with Docker on Oracle Cloud via GitHub Actions.',
			},
			news: {
				category: '// AI AGENTS & MARKET DATA',
				status: '📈 Multi-agent',
				problem: 'Explain to investors what moves the market, with no made-up news or wrong numbers.',
				description:
					'A newsroom of agents (Agno + Groq) that researches, verifies across multiple sources, fact-checks against real Brazilian market data (B3, Selic, CDI, IPCA and the dollar) and delivers the article with references. Quantum Terminal dashboard with real-time pipeline telemetry.',
			},
			webprime: {
				category: '// FULL STACK & SYSTEMS',
				status: '💻 .NET MVC',
				problem: 'Manage a vehicle catalog, users and sales on a web platform.',
				description:
					'Car dealership management system with ASP.NET Core MVC, Entity Framework Core (Code First), Admin and Standard access roles, and full CRUD for users and vehicles.',
			},
			xedit: {
				category: '// FULL STACK & BACK-END',
				status: '🌐 Online',
				problem: 'Build a web platform from scratch with sign-up, authentication and account activation.',
				description:
					'Built end to end in the curso.dev course: Next.js API, PostgreSQL with migrations, sessions, email activation, Jest tests and CI on GitHub Actions. Live at xedit.com.br.',
			},
		},
		highlightsTitle: '// Other highlights',
		prevLabel: 'Previous project',
		nextLabel: 'Next project',
		highlights: {
			biblioteca: {
				title: 'Virtual Library',
				codeTag: '[ 04 // C# ]',
				problem: "Manage a library's collection, users and loans.",
				description:
					'C# and .NET system: book and user registration, loans, returns and catalog search, applying OOP. UNIP PIM project.',
			},
			vision: {
				title: 'Vision Mind',
				codeTag: '[ 05 // LANGCHAIN ]',
				problem: 'Interpret images and generate explanations automatically.',
				description:
					'Multimodal assistant with Python, LangChain and Gemini Vision: a ReAct agent that picks the right tool, analyzes images and keeps the conversation context.',
			},
			banco: {
				title: 'Digital Bank',
				codeTag: '[ 06 // OOP ]',
				problem: "Simulate a digital bank's operations with business rules.",
				description:
					'Terminal-based Java system: checking and savings accounts, deposits, withdrawals, transfers and statements, using inheritance, polymorphism and interfaces.',
			},
			agno: {
				title: 'Agno Agent',
				codeTag: '[ 07 // RAG ]',
				problem: 'Build AI agents with memory and document lookup.',
				description:
					'Modular platform with Agno, Groq, FastAPI, Streamlit and ChromaDB: RAG over PDFs and persistent memory.',
			},
			filmspro: {
				title: 'FilmsPro',
				codeTag: '[ 08 // FASTAPI ]',
				problem: 'Recommend movies based on preferences written in natural language.',
				description: 'REST API with FastAPI and an Agno + Groq agent that queries OMDB and returns recommendations.',
			},
			ransomware: {
				title: 'Ransomware Shield',
				codeTag: '[ 09 // SECURITY ]',
				problem: 'Understand in practice how ransomware and keyloggers operate.',
				description:
					'Educational simulation, in an isolated environment, of file encryption with key-based recovery and keystroke capture.',
			},
		},
		exploreGithub: 'Explore more on GitHub',
		evidenceTitle: 'Technical Evidence & Track Record',
		evidence: {
			projects: {
				metric: '10',
				title: 'Featured Projects',
				description: 'Personal projects on GitHub: APIs, web systems, AI agents and security studies.',
				tag: 'With tests & CI',
			},
			experience: {
				metric: '3+ Years',
				title: 'IT Experience',
				description: 'Working in IT since 2023, at UNIP and FADI, plus freelance projects since 2019.',
				tag: 'Since 2023',
			},
			stack: {
				metric: 'Full Stack',
				title: '.NET • Python • GenAI',
				description: 'Development with C#, Next.js, FastAPI, LangChain and RAG.',
				tag: 'AI & Automation',
			},
			infra: {
				metric: 'Infra & Cloud',
				title: 'Hands-on Experience',
				description: 'Hands-on work with servers, Linux, networking, corporate support and Cloudflare.',
				tag: 'Linux & Networking',
			},
		},
	},
	card: {
		problem: 'Problem',
		viewRepo: 'View Repo',
		viewLive: 'View live',
		openLiveLabel: 'Open {name} live',
		viewCodeLabel: 'View {name} source code on GitHub',
	},
	contact: {
		kicker: 'Ready for the Next Level?',
		titleLead: "I'll elevate",
		titleHighlight: 'your vision.',
		text: 'From full stack development and AI-powered solutions to security and automation, I turn challenges into scalable results.',
		email: 'Send Email',
		statusTitle: 'Status: Active',
		statusDescription: 'Looking for new opportunities in software engineering, AI, automation and security.',
		statusLabel: 'Status',
		protocolLabel: 'Contact',
		protocol: 'WhatsApp · Email',
		availability: 'Open to offers',
	},
	footer: {
		tagline: 'Full Stack Developer & Security.',
		taglineSub: 'Turning complexity into elegance.',
		navigation: '// Navigation',
		connect: '// Connect',
		backToTop: 'Back to Top',
	},
};
