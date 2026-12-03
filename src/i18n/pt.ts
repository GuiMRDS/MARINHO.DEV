// Textos em português (idioma padrão). en.ts e es.ts seguem exatamente esta estrutura.
export const pt = {
	meta: {
		title: 'Guilherme Marinho | Soluções Full Stack & Segurança',
		description:
			'Portfólio de Guilherme Marinho, desenvolvedor full stack com foco em back-end .NET e Python, IA aplicada e segurança. Projetos com ASP.NET, FastAPI, Next.js, LangChain e RAG.',
		ogImageAlt: 'Guilherme Marinho — Desenvolvedor Full Stack (.NET, Python e IA aplicada)',
		jobTitle: 'Desenvolvedor Full Stack',
	},
	nav: {
		home: 'Início',
		about: 'Sobre',
		projects: 'Projetos',
		contact: 'Contato',
		cta: 'Fale Comigo',
		language: 'Idioma',
	},
	hero: {
		available: 'Disponível para novos projetos',
		headline: ['Código que', 'resolve.', 'Segurança', 'que protege.'],
		intro:
			'Eu transformo ideias em soluções full stack robustas, combinando desenvolvimento limpo com expertise em segurança. Para startups e empresas que precisam de mais que código—precisam de confiança.',
		ctaProjects: 'Ver Projetos',
		ctaAbout: 'Sobre Mim',
		badgeSecurity: 'Foco em Segurança',
		badgeFullStack: 'Full Stack Developer',
	},
	about: {
		titleLead: 'Do design e infraestrutura à',
		titleHighlight: 'Engenharia de Software, IA e Automação.',
		subtitle:
			'Uma trajetória construída através de evolução contínua, desenvolvimento full stack, automação inteligente e soluções modernas focadas em performance, experiência e segurança.',
		timeline: {
			freelancer: {
				year: '2019 — 2023',
				yearMobile: '2019-2023',
				title: 'Freelancer',
				highlight: 'Web & Design',
				description:
					'Criação de landing pages e sites (HTML, CSS, JS, PHP e WordPress) para pequenos negócios, com hospedagem e infraestrutura via HostGator e Cloudflare, além de identidade visual para redes sociais.',
				tags: ['WordPress', 'CSS', 'JS', 'UI/UX'],
			},
			unip: {
				year: '2023 — 2025',
				yearMobile: '2023-2025',
				title: 'Aprendiz de Laboratório',
				highlight: 'de Informática — UNIP',
				description:
					'Gestão e manutenção de 9 laboratórios com mais de 250 estações (Windows e Linux), administração de servidores, máquinas virtuais e VPNs, suporte N1 e N2 e participação no desenvolvimento de sistemas web em C#, .NET e PHP.',
				tags: ['Linux', 'Infra & Security'],
			},
			education: {
				year: '2023 — 2025',
				yearMobile: '2023-2025',
				title: 'Formação',
				highlight: '& Bootcamps',
				description:
					'Graduação em Análise e Desenvolvimento de Sistemas pela UNIP (concluída em 2025) e programa WEX End-to-End Engineering (DIO), com mais de 90 horas e 9 projetos em C#, .NET, Docker e AWS.',
				tags: ['Python', '.NET', 'Cloud & DevOps'],
			},
			fadi: {
				year: '2025 — 2026',
				yearMobile: '2025-2026',
				title: 'Auxiliar de',
				highlight: 'Tecnologia — FADI',
				description:
					'Solução com IA que reduziu a migração de documentos para o Google Cloud de 2 meses para 2 semanas, otimização de páginas com aumento de 66% na conversão de leads, administração do ERP Sophia e backups com Acronis e Google Cloud.',
				tags: ['WordPress', 'ERP Sophia', 'IA & Automação'],
			},
			current: {
				year: '2025 — Atual',
				yearMobile: '2025-Atual',
				title: 'Desenvolvedor',
				highlight: 'Full Stack & IA',
				description:
					'Projetos freelance e próprios: sistema de gestão para a Web Prime Motors (ASP.NET Core e SQL Server, com deploy no Azure) e projetos de IA com RAG, agentes e automação, como Nexus-AI, News Analytics e CleanChain.',
				tags: ['Full Stack', 'GenAI', 'Agentes de IA'],
			},
		},
		competencies: {
			title: 'Competências Técnicas',
			fullStack: 'Full Stack & Software Engineering',
			aiSecurity: 'IA, Automação & Cybersecurity',
		},
		education: {
			title: 'Formação Acadêmica',
			degree: 'Análise e Desenvolvimento de Sistemas',
			institution: 'Universidade Paulista (UNIP) — Concluído',
			certifications: ['Cibersegurança — DIO', 'Analista Segurança — Cisco', 'AI Fundamentals — Google'],
		},
	},
	projects: {
		titleLead: 'Problemas reais,',
		titleMid: 'soluções reais.',
		titleHighlight: 'Full Stack, IA e Automação.',
		subtitle:
			'Cada projeto resolve um problema específico — desde aplicações web completas até automações com inteligência artificial.',
		featured: {
			nexus: {
				category: '// IA APLICADA & RAG',
				status: '🧠 AI Project',
				problem: 'Responder perguntas sobre uma base de documentos sem inventar informações.',
				description:
					'Assistente com RAG, busca semântica, reranqueamento e controle de alucinação, sempre citando as fontes. Testes com pytest e deploy em Docker na Oracle Cloud via GitHub Actions.',
			},
			news: {
				category: '// AGENTES DE IA & DADOS DE MERCADO',
				status: '📈 Multiagentes',
				problem: 'Explicar ao investidor o que move o mercado, sem notícia inventada nem número errado.',
				description:
					'Redação de agentes (Agno + Groq) que pesquisa, apura em várias fontes, checa os fatos contra dados reais da B3, Selic, CDI, IPCA e dólar e entrega a matéria com referências. Painel Quantum Terminal com telemetria do pipeline em tempo real.',
			},
			webprime: {
				category: '// FULL STACK & SISTEMAS',
				status: '💻 .NET MVC',
				problem: 'Gerenciar catálogo de veículos, usuários e vendas em uma plataforma web.',
				description:
					'Sistema de gestão de concessionária com ASP.NET Core MVC, Entity Framework Core (Code First), perfis de acesso Administrador e Padrão, e CRUD completo de usuários e veículos.',
			},
			xedit: {
				category: '// FULL STACK & BACK-END',
				status: '🌐 Online',
				problem: 'Construir do zero uma plataforma web com cadastro, autenticação e ativação de contas.',
				description:
					'Projeto desenvolvido de ponta a ponta no curso.dev: API com Next.js, PostgreSQL com migrations, sessões, ativação por e-mail, testes com Jest e CI no GitHub Actions. No ar em xedit.com.br.',
			},
		},
		highlightsTitle: '// Outros destaques',
		prevLabel: 'Projeto anterior',
		nextLabel: 'Próximo projeto',
		highlights: {
			biblioteca: {
				title: 'Biblioteca Virtual',
				codeTag: '[ 04 // C# ]',
				problem: 'Controlar acervo, usuários e empréstimos de uma biblioteca.',
				description:
					'Sistema em C# com .NET: cadastro de livros e usuários, empréstimos, devoluções e consulta ao acervo, aplicando POO. Projeto PIM da UNIP.',
			},
			vision: {
				title: 'Vision Mind',
				codeTag: '[ 05 // LANGCHAIN ]',
				problem: 'Interpretar imagens e gerar explicações de forma automatizada.',
				description:
					'Assistente multimodal com Python, LangChain e Gemini Vision: agente ReAct que escolhe a ferramenta certa, analisa imagens e mantém o contexto da conversa.',
			},
			banco: {
				title: 'Banco Digital',
				codeTag: '[ 06 // POO ]',
				problem: 'Simular as operações de um banco digital com regras de negócio.',
				description:
					'Sistema em Java via terminal: contas corrente e poupança, depósito, saque, transferência e extrato, com herança, polimorfismo e interfaces.',
			},
			agno: {
				title: 'Agente Agno',
				codeTag: '[ 07 // RAG ]',
				problem: 'Criar agentes de IA com memória e consulta a documentos.',
				description:
					'Plataforma modular com Agno, Groq, FastAPI, Streamlit e ChromaDB: RAG com PDFs e memória persistente.',
			},
			filmspro: {
				title: 'FilmsPro',
				codeTag: '[ 08 // FASTAPI ]',
				problem: 'Recomendar filmes a partir de preferências em linguagem natural.',
				description: 'API REST com FastAPI e agente Agno + Groq que consulta a OMDB e devolve recomendações.',
			},
			ransomware: {
				title: 'Ransomware Shield',
				codeTag: '[ 09 // SECURITY ]',
				problem: 'Entender na prática como ransomware e keylogger operam.',
				description:
					'Simulação educacional, em ambiente isolado, de criptografia de arquivos com recuperação por chave e captura de teclas.',
			},
		},
		exploreGithub: 'Explore mais no GitHub',
		evidenceTitle: 'Evidências Técnicas & Trajetória',
		evidence: {
			projects: {
				metric: '10',
				title: 'Projetos em Destaque',
				description: 'Projetos próprios no GitHub: APIs, sistemas web, agentes de IA e estudos de segurança.',
				tag: 'Com testes & CI',
			},
			experience: {
				metric: '+3 Anos',
				title: 'Experiência em TI',
				description: 'Atuação em TI desde 2023, na UNIP e na FADI, além de projetos freelance desde 2019.',
				tag: 'Desde 2023',
			},
			stack: {
				metric: 'Full Stack',
				title: '.NET • Python • GenAI',
				description: 'Desenvolvimento com C#, Next.js, FastAPI, LangChain e RAG.',
				tag: 'AI & Automation',
			},
			infra: {
				metric: 'Infra & Cloud',
				title: 'Experiência Prática',
				description: 'Vivência em servidores, Linux, redes, suporte corporativo e Cloudflare.',
				tag: 'Linux & Networking',
			},
		},
	},
	card: {
		problem: 'Problema',
		viewRepo: 'View Repo',
		viewLive: 'Ver ao vivo',
		openLiveLabel: 'Abrir {name} no ar',
		viewCodeLabel: 'Ver código de {name} no GitHub',
	},
	contact: {
		kicker: 'Pronto para o Próximo Nível?',
		titleLead: 'Vou elevar',
		titleHighlight: 'sua visão.',
		text: 'Do desenvolvimento full stack e soluções inteligentes com IA à segurança e automação, transformo desafios em resultados escaláveis.',
		email: 'Enviar E-mail',
		statusTitle: 'Status: Ativo',
		statusDescription: 'Monitorando novas oportunidades em engenharia de software, IA, automação e segurança.',
		statusLabel: 'Status',
		protocolLabel: 'Contato',
		protocol: 'WhatsApp · E-mail',
		availability: 'Aberto a propostas',
	},
	footer: {
		tagline: 'Desenvolvedor Full Stack & Segurança.',
		taglineSub: 'Transformando complexidade em elegância.',
		navigation: '// Navegação',
		connect: '// Connect',
		backToTop: 'Back to Top',
	},
};
