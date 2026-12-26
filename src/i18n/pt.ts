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
					'Projetos freelance e próprios: sistema de gestão para a Web Prime Motors (ASP.NET Core e SQL Server) e projetos de IA com agentes, RAG e automação, como Reator LLM Local, CleanChain, Nexus-AI e News Analytics.',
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
			'Do app desktop ao agente de IA: cada projeto resolve um problema específico.',
		featured: {
			reator: {
				category: '// IA LOCAL & FERRAMENTAS DEV',
				status: '🖥️ v2.0 · Desktop',
				problem: 'Controlar os modelos de IA da própria máquina sem depender do terminal.',
				description:
					'Painel web e desktop para Ollama, LM Studio e llama.cpp: liga runtimes, testa modelos e planeja o uso de GPU e RAM, com servidor MCP para agentes de código. Mais de 600 testes, CI e instaladores para Windows, Linux e macOS.',
			},
			cleanchain: {
				category: '// AGENTE DE IA & SEGURANÇA',
				status: '🛡️ v1.2 · Desktop',
				problem: 'Liberar espaço em disco com IA sem o risco de apagar o que não devia.',
				description:
					'Agente que analisa o disco, explica o que ocupa espaço e só limpa com a sua aprovação. Cada item é validado duas vezes e vai para a Lixeira. IA na nuvem ou local, servidor MCP, 280 testes e instaladores para Windows, macOS e Linux.',
			},
			nexus: {
				category: '// IA APLICADA & RAG',
				status: '🧠 AI Project',
				problem: 'Responder perguntas sobre uma base de documentos sem inventar informações.',
				description:
					'Assistente RAG que cita as fontes, valida os números e refaz as contas em código. Avaliado com 99 perguntas: 95,4% de recall@5 e 2,9% de alucinação nas 34 sem resposta na base. 200 testes e CI no GitHub Actions.',
			},
			news: {
				category: '// AGENTES DE IA & DADOS DE MERCADO',
				status: '📈 Multiagentes',
				problem: 'Explicar ao investidor o que move o mercado, sem notícia inventada nem número errado.',
				description:
					'Redação de agentes (Agno + Groq) que pesquisa, apura em várias fontes, checa os fatos contra dados reais da B3, Selic, CDI, IPCA e dólar e entrega a matéria com referências. Painel com telemetria em tempo real, mais de 100 testes e CI.',
			},
		},
		highlightsTitle: '// Outros destaques',
		prevLabel: 'Projeto anterior',
		nextLabel: 'Próximo projeto',
		highlights: {
			xedit: {
				title: 'Xedit',
				codeTag: '[ 05 // NEXT.JS ]',
				problem: 'Construir do zero uma plataforma com cadastro, login e ativação de contas.',
				description: 'API com Next.js e PostgreSQL, sessões, ativação por e-mail, testes com Jest e CI. Feito no curso.dev.',
			},
			webprime: {
				title: 'WebPrime Motors',
				codeTag: '[ 06 // .NET ]',
				problem: 'Gerenciar veículos, usuários e vendas de uma concessionária.',
				description: 'Sistema web com ASP.NET Core MVC, Entity Framework Core e SQL Server.',
			},
			livu: {
				title: 'Livú Nutri',
				codeTag: '[ 07 // IA & SAÚDE ]',
				problem: 'Registrar refeições sem digitar cada alimento.',
				description: 'App web que calcula os macros a partir da foto do prato e mostra o progresso. Next.js e PostgreSQL.',
			},
			galilei: {
				title: 'Galilei',
				codeTag: '[ 08 // AGENTE PESSOAL ]',
				problem: 'Reunir chat, e-mail, agenda e notas em um só assistente.',
				description: 'Painel 3D em Three.js com o Claude Code como cérebro, rodando na própria máquina.',
			},
			vision: {
				title: 'Vision Mind',
				codeTag: '[ 09 // LANGCHAIN ]',
				problem: 'Interpretar imagens e gerar explicações de forma automatizada.',
				description:
					'Assistente multimodal com Python, LangChain e Gemini Vision: agente ReAct que escolhe a ferramenta certa, analisa imagens e mantém o contexto da conversa.',
			},
		},
		exploreGithub: 'Explore mais no GitHub',
		evidenceTitle: 'Evidências Técnicas & Trajetória',
		evidence: {
			projects: {
				metric: '9',
				title: 'Projetos em Destaque',
				description: 'Produtos desktop, agentes de IA e sistemas web, do código à entrega.',
				tag: '4 principais com testes & CI',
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
