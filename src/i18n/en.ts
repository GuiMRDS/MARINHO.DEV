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
					'Freelance and personal projects: a management system for Web Prime Motors (ASP.NET Core and SQL Server) and AI projects with agents, RAG and automation, such as Reator LLM Local, CleanChain, Nexus-AI and News Analytics.',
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
			'From desktop apps to AI agents: each project solves a specific problem.',
		featured: {
			reator: {
				category: '// LOCAL AI & DEV TOOLS',
				status: '🖥️ v2.0 · Desktop',
				problem: "Control your machine's AI models without relying on the terminal.",
				description:
					'Web and desktop dashboard for Ollama, LM Studio and llama.cpp: starts runtimes, tests models and plans GPU and RAM use, with an MCP server for coding agents. Over 600 tests, CI and installers for Windows, Linux and macOS.',
			},
			cleanchain: {
				category: '// AI AGENT & SAFETY',
				status: '🛡️ v1.2 · Desktop',
				problem: 'Free up disk space with AI without the risk of deleting the wrong thing.',
				description:
					'An agent that analyzes the disk, explains what takes up space and only cleans with your approval. Every item is validated twice and goes to the Trash. Cloud or local AI, MCP server, 280 tests and installers for Windows, macOS and Linux.',
			},
			nexus: {
				category: '// APPLIED AI & RAG',
				status: '🧠 AI Project',
				problem: 'Answer questions about a document base without making things up.',
				description:
					'RAG assistant that cites its sources, validates numbers and redoes the math in code. Evaluated on 99 questions: 95.4% recall@5 and 2.9% hallucination on the 34 with no answer in the documents. 200 tests and CI on GitHub Actions.',
			},
			news: {
				category: '// AI AGENTS & MARKET DATA',
				status: '📈 Multi-agent',
				problem: 'Explain to investors what moves the market, with no made-up news or wrong numbers.',
				description:
					'A newsroom of agents (Agno + Groq) that researches, verifies across multiple sources, fact-checks against real Brazilian market data (B3, Selic, CDI, IPCA and the dollar) and delivers the article with references. Dashboard with real-time telemetry, over 100 tests and CI.',
			},
		},
		highlightsTitle: '// Other highlights',
		prevLabel: 'Previous project',
		nextLabel: 'Next project',
		highlights: {
			xedit: {
				title: 'Xedit',
				codeTag: '[ 05 // NEXT.JS ]',
				problem: 'Build a platform from scratch with sign-up, login and account activation.',
				description: 'Next.js and PostgreSQL API, sessions, email activation, Jest tests and CI. Built in the curso.dev course.',
			},
			webprime: {
				title: 'WebPrime Motors',
				codeTag: '[ 06 // .NET ]',
				problem: "Manage a car dealership's vehicles, users and sales.",
				description: 'Web system with ASP.NET Core MVC, Entity Framework Core and SQL Server.',
			},
			livu: {
				title: 'Livú Nutri',
				codeTag: '[ 07 // AI & HEALTH ]',
				problem: 'Log meals without typing in every food.',
				description: 'Web app that works out macros from a photo of the plate and tracks progress. Next.js and PostgreSQL.',
			},
			galilei: {
				title: 'Galilei',
				codeTag: '[ 08 // PERSONAL AGENT ]',
				problem: 'Bring chat, email, calendar and notes into one assistant.',
				description: '3D dashboard in Three.js with Claude Code as its brain, running on your own machine.',
			},
			vision: {
				title: 'Vision Mind',
				codeTag: '[ 09 // LANGCHAIN ]',
				problem: 'Interpret images and generate explanations automatically.',
				description:
					'Multimodal assistant with Python, LangChain and Gemini Vision: a ReAct agent that picks the right tool, analyzes images and keeps the conversation context.',
			},
		},
		exploreGithub: 'Explore more on GitHub',
		evidenceTitle: 'Technical Evidence & Track Record',
		evidence: {
			projects: {
				metric: '9',
				title: 'Featured Projects',
				description: 'Desktop products, AI agents and web systems, from code to delivery.',
				tag: 'Top 4 with tests & CI',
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
