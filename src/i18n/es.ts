import type { Content } from './index';

export const es: Content = {
	meta: {
		title: 'Guilherme Marinho | Soluciones Full Stack y Seguridad',
		description:
			'Portafolio de Guilherme Marinho, desarrollador full stack enfocado en back-end .NET y Python, IA aplicada y seguridad. Proyectos con ASP.NET, FastAPI, Next.js, LangChain y RAG.',
		ogImageAlt: 'Guilherme Marinho — Desarrollador Full Stack (.NET, Python e IA aplicada)',
		jobTitle: 'Desarrollador Full Stack',
	},
	nav: {
		home: 'Inicio',
		about: 'Sobre mí',
		projects: 'Proyectos',
		contact: 'Contacto',
		cta: 'Hablemos',
		language: 'Idioma',
	},
	hero: {
		available: 'Disponible para nuevos proyectos',
		headline: ['Código que', 'resuelve.', 'Seguridad', 'que protege.'],
		intro:
			'Transformo ideas en soluciones full stack robustas, combinando desarrollo limpio con experiencia en seguridad. Para startups y empresas que necesitan más que código: necesitan confianza.',
		ctaProjects: 'Ver Proyectos',
		ctaAbout: 'Sobre Mí',
		badgeSecurity: 'Enfoque en Seguridad',
		badgeFullStack: 'Desarrollador Full Stack',
	},
	about: {
		titleLead: 'Del diseño y la infraestructura a la',
		titleHighlight: 'Ingeniería de Software, IA y Automatización.',
		subtitle:
			'Una trayectoria construida con evolución continua, desarrollo full stack, automatización inteligente y soluciones modernas enfocadas en rendimiento, experiencia y seguridad.',
		timeline: {
			freelancer: {
				year: '2019 — 2023',
				yearMobile: '2019-2023',
				title: 'Freelancer',
				highlight: 'Web & Diseño',
				description:
					'Creación de landing pages y sitios web (HTML, CSS, JS, PHP y WordPress) para pequeños negocios, con hosting e infraestructura en HostGator y Cloudflare, además de identidad visual para redes sociales.',
				tags: ['WordPress', 'CSS', 'JS', 'UI/UX'],
			},
			unip: {
				year: '2023 — 2025',
				yearMobile: '2023-2025',
				title: 'Aprendiz de Laboratorio',
				highlight: 'de Informática — UNIP',
				description:
					'Gestión y mantenimiento de 9 laboratorios con más de 250 estaciones (Windows y Linux), administración de servidores, máquinas virtuales y VPN, soporte N1 y N2 y participación en el desarrollo de sistemas web en C#, .NET y PHP.',
				tags: ['Linux', 'Infra y Seguridad'],
			},
			education: {
				year: '2023 — 2025',
				yearMobile: '2023-2025',
				title: 'Formación',
				highlight: 'y Bootcamps',
				description:
					'Carrera de Análisis y Desarrollo de Sistemas en la UNIP (finalizada en 2025) y programa WEX End-to-End Engineering (DIO), con más de 90 horas y 9 proyectos en C#, .NET, Docker y AWS.',
				tags: ['Python', '.NET', 'Cloud & DevOps'],
			},
			fadi: {
				year: '2025 — 2026',
				yearMobile: '2025-2026',
				title: 'Auxiliar de',
				highlight: 'Tecnología — FADI',
				description:
					'Solución con IA que redujo la migración de documentos a Google Cloud de 2 meses a 2 semanas, optimización de páginas con un aumento del 66% en la conversión de leads, administración del ERP Sophia y backups con Acronis y Google Cloud.',
				tags: ['WordPress', 'ERP Sophia', 'IA y Automatización'],
			},
			current: {
				year: '2025 — Actualidad',
				yearMobile: '2025-Actual',
				title: 'Desarrollador',
				highlight: 'Full Stack e IA',
				description:
					'Proyectos freelance y propios: sistema de gestión para Web Prime Motors (ASP.NET Core y SQL Server, con despliegue en Azure) y proyectos de IA con RAG, agentes y automatización, como Nexus-AI, News Analytics y CleanChain.',
				tags: ['Full Stack', 'GenAI', 'Agentes de IA'],
			},
		},
		competencies: {
			title: 'Competencias Técnicas',
			fullStack: 'Full Stack & Ingeniería de Software',
			aiSecurity: 'IA, Automatización & Ciberseguridad',
		},
		education: {
			title: 'Formación Académica',
			degree: 'Análisis y Desarrollo de Sistemas',
			institution: 'Universidade Paulista (UNIP) — Finalizado',
			certifications: ['Ciberseguridad — DIO', 'Analista de Seguridad — Cisco', 'AI Fundamentals — Google'],
		},
	},
	projects: {
		titleLead: 'Problemas reales,',
		titleMid: 'soluciones reales.',
		titleHighlight: 'Full Stack, IA y Automatización.',
		subtitle:
			'Cada proyecto resuelve un problema específico — desde aplicaciones web completas hasta automatizaciones con inteligencia artificial.',
		featured: {
			nexus: {
				category: '// IA APLICADA Y RAG',
				status: '🧠 Proyecto de IA',
				problem: 'Responder preguntas sobre una base de documentos sin inventar información.',
				description:
					'Asistente con RAG, búsqueda semántica, reranking y control de alucinaciones, siempre citando las fuentes. Pruebas con pytest y despliegue en Docker en Oracle Cloud vía GitHub Actions.',
			},
			news: {
				category: '// AGENTES DE IA Y DATOS DE MERCADO',
				status: '📈 Multiagentes',
				problem: 'Explicar al inversor qué mueve el mercado, sin noticias inventadas ni números equivocados.',
				description:
					'Una redacción de agentes (Agno + Groq) que investiga, verifica en varias fuentes, contrasta los hechos con datos reales del mercado brasileño (B3, Selic, CDI, IPCA y dólar) y entrega la nota con referencias. Panel Quantum Terminal con telemetría del pipeline en tiempo real.',
			},
			webprime: {
				category: '// FULL STACK Y SISTEMAS',
				status: '💻 .NET MVC',
				problem: 'Gestionar el catálogo de vehículos, usuarios y ventas en una plataforma web.',
				description:
					'Sistema de gestión para concesionaria con ASP.NET Core MVC, Entity Framework Core (Code First), perfiles de acceso Administrador y Estándar, y CRUD completo de usuarios y vehículos.',
			},
			xedit: {
				category: '// FULL STACK Y BACK-END',
				status: '🌐 En línea',
				problem: 'Construir desde cero una plataforma web con registro, autenticación y activación de cuentas.',
				description:
					'Proyecto desarrollado de punta a punta en curso.dev: API con Next.js, PostgreSQL con migraciones, sesiones, activación por correo, pruebas con Jest y CI en GitHub Actions. En línea en xedit.com.br.',
			},
		},
		highlightsTitle: '// Otros destacados',
		prevLabel: 'Proyecto anterior',
		nextLabel: 'Siguiente proyecto',
		highlights: {
			biblioteca: {
				title: 'Biblioteca Virtual',
				codeTag: '[ 04 // C# ]',
				problem: 'Controlar el acervo, los usuarios y los préstamos de una biblioteca.',
				description:
					'Sistema en C# con .NET: registro de libros y usuarios, préstamos, devoluciones y consulta del acervo, aplicando POO. Proyecto PIM de la UNIP.',
			},
			vision: {
				title: 'Vision Mind',
				codeTag: '[ 05 // LANGCHAIN ]',
				problem: 'Interpretar imágenes y generar explicaciones de forma automatizada.',
				description:
					'Asistente multimodal con Python, LangChain y Gemini Vision: agente ReAct que elige la herramienta adecuada, analiza imágenes y mantiene el contexto de la conversación.',
			},
			banco: {
				title: 'Banco Digital',
				codeTag: '[ 06 // POO ]',
				problem: 'Simular las operaciones de un banco digital con reglas de negocio.',
				description:
					'Sistema en Java por terminal: cuentas corriente y de ahorro, depósito, retiro, transferencia y extracto, con herencia, polimorfismo e interfaces.',
			},
			agno: {
				title: 'Agente Agno',
				codeTag: '[ 07 // RAG ]',
				problem: 'Crear agentes de IA con memoria y consulta de documentos.',
				description:
					'Plataforma modular con Agno, Groq, FastAPI, Streamlit y ChromaDB: RAG con PDF y memoria persistente.',
			},
			filmspro: {
				title: 'FilmsPro',
				codeTag: '[ 08 // FASTAPI ]',
				problem: 'Recomendar películas a partir de preferencias en lenguaje natural.',
				description: 'API REST con FastAPI y agente Agno + Groq que consulta OMDB y devuelve recomendaciones.',
			},
			ransomware: {
				title: 'Ransomware Shield',
				codeTag: '[ 09 // SECURITY ]',
				problem: 'Entender en la práctica cómo operan el ransomware y los keyloggers.',
				description:
					'Simulación educativa, en un entorno aislado, de cifrado de archivos con recuperación por clave y captura de teclas.',
			},
		},
		exploreGithub: 'Explora más en GitHub',
		evidenceTitle: 'Evidencias Técnicas y Trayectoria',
		evidence: {
			projects: {
				metric: '10',
				title: 'Proyectos Destacados',
				description: 'Proyectos propios en GitHub: APIs, sistemas web, agentes de IA y estudios de seguridad.',
				tag: 'Con pruebas y CI',
			},
			experience: {
				metric: '+3 Años',
				title: 'Experiencia en TI',
				description: 'Trabajando en TI desde 2023, en la UNIP y la FADI, además de proyectos freelance desde 2019.',
				tag: 'Desde 2023',
			},
			stack: {
				metric: 'Full Stack',
				title: '.NET • Python • GenAI',
				description: 'Desarrollo con C#, Next.js, FastAPI, LangChain y RAG.',
				tag: 'IA y Automatización',
			},
			infra: {
				metric: 'Infra & Cloud',
				title: 'Experiencia Práctica',
				description: 'Experiencia con servidores, Linux, redes, soporte corporativo y Cloudflare.',
				tag: 'Linux y Redes',
			},
		},
	},
	card: {
		problem: 'Problema',
		viewRepo: 'Ver Repo',
		viewLive: 'Ver en vivo',
		openLiveLabel: 'Abrir {name} en vivo',
		viewCodeLabel: 'Ver el código de {name} en GitHub',
	},
	contact: {
		kicker: '¿Listo para el Próximo Nivel?',
		titleLead: 'Voy a elevar',
		titleHighlight: 'tu visión.',
		text: 'Del desarrollo full stack y las soluciones inteligentes con IA a la seguridad y la automatización, transformo desafíos en resultados escalables.',
		email: 'Enviar Correo',
		statusTitle: 'Estado: Activo',
		statusDescription: 'Atento a nuevas oportunidades en ingeniería de software, IA, automatización y seguridad.',
		statusLabel: 'Estado',
		protocolLabel: 'Contacto',
		protocol: 'WhatsApp · Correo',
		availability: 'Abierto a propuestas',
	},
	footer: {
		tagline: 'Desarrollador Full Stack y Seguridad.',
		taglineSub: 'Transformando complejidad en elegancia.',
		navigation: '// Navegación',
		connect: '// Connect',
		backToTop: 'Volver arriba',
	},
};
