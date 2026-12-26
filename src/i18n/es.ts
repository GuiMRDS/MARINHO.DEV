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
					'Proyectos freelance y propios: sistema de gestión para Web Prime Motors (ASP.NET Core y SQL Server) y proyectos de IA con agentes, RAG y automatización, como Reator LLM Local, CleanChain, Nexus-AI y News Analytics.',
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
			'De la app de escritorio al agente de IA: cada proyecto resuelve un problema específico.',
		featured: {
			reator: {
				category: '// IA LOCAL Y HERRAMIENTAS DEV',
				status: '🖥️ v2.0 · Escritorio',
				problem: 'Controlar los modelos de IA de tu propia máquina sin depender de la terminal.',
				description:
					'Panel web y de escritorio para Ollama, LM Studio y llama.cpp: enciende runtimes, prueba modelos y planifica el uso de GPU y RAM, con servidor MCP para agentes de código. Más de 600 pruebas, CI e instaladores para Windows, Linux y macOS.',
			},
			cleanchain: {
				category: '// AGENTE DE IA Y SEGURIDAD',
				status: '🛡️ v1.2 · Escritorio',
				problem: 'Liberar espacio en disco con IA sin el riesgo de borrar lo que no se debe.',
				description:
					'Agente que analiza el disco, explica qué ocupa espacio y solo limpia con tu aprobación. Cada elemento se valida dos veces y va a la Papelera. IA en la nube o local, servidor MCP, 280 pruebas e instaladores para Windows, macOS y Linux.',
			},
			nexus: {
				category: '// IA APLICADA Y RAG',
				status: '🧠 Proyecto de IA',
				problem: 'Responder preguntas sobre una base de documentos sin inventar información.',
				description:
					'Asistente RAG que cita las fuentes, valida los números y rehace los cálculos en código. Evaluado con 99 preguntas: 95,4% de recall@5 y 2,9% de alucinación en las 34 sin respuesta en la base. 200 pruebas y CI en GitHub Actions.',
			},
			news: {
				category: '// AGENTES DE IA Y DATOS DE MERCADO',
				status: '📈 Multiagentes',
				problem: 'Explicar al inversor qué mueve el mercado, sin noticias inventadas ni números equivocados.',
				description:
					'Una redacción de agentes (Agno + Groq) que investiga, verifica en varias fuentes, contrasta los hechos con datos reales del mercado brasileño (B3, Selic, CDI, IPCA y dólar) y entrega la nota con referencias. Panel con telemetría en tiempo real, más de 100 pruebas y CI.',
			},
		},
		highlightsTitle: '// Otros destacados',
		prevLabel: 'Proyecto anterior',
		nextLabel: 'Siguiente proyecto',
		highlights: {
			xedit: {
				title: 'Xedit',
				codeTag: '[ 05 // NEXT.JS ]',
				problem: 'Construir desde cero una plataforma con registro, inicio de sesión y activación de cuentas.',
				description: 'API con Next.js y PostgreSQL, sesiones, activación por correo, pruebas con Jest y CI. Hecho en curso.dev.',
			},
			webprime: {
				title: 'WebPrime Motors',
				codeTag: '[ 06 // .NET ]',
				problem: 'Gestionar vehículos, usuarios y ventas de un concesionario.',
				description: 'Sistema web con ASP.NET Core MVC, Entity Framework Core y SQL Server.',
			},
			livu: {
				title: 'Livú Nutri',
				codeTag: '[ 07 // IA Y SALUD ]',
				problem: 'Registrar comidas sin escribir cada alimento.',
				description: 'App web que calcula los macros a partir de la foto del plato y muestra el progreso. Next.js y PostgreSQL.',
			},
			galilei: {
				title: 'Galilei',
				codeTag: '[ 08 // AGENTE PERSONAL ]',
				problem: 'Reunir chat, correo, agenda y notas en un solo asistente.',
				description: 'Panel 3D en Three.js con Claude Code como cerebro, ejecutado en tu propia máquina.',
			},
			vision: {
				title: 'Vision Mind',
				codeTag: '[ 09 // LANGCHAIN ]',
				problem: 'Interpretar imágenes y generar explicaciones de forma automatizada.',
				description:
					'Asistente multimodal con Python, LangChain y Gemini Vision: agente ReAct que elige la herramienta adecuada, analiza imágenes y mantiene el contexto de la conversación.',
			},
		},
		exploreGithub: 'Explora más en GitHub',
		evidenceTitle: 'Evidencias Técnicas y Trayectoria',
		evidence: {
			projects: {
				metric: '9',
				title: 'Proyectos Destacados',
				description: 'Productos de escritorio, agentes de IA y sistemas web, del código a la entrega.',
				tag: '4 principales con pruebas y CI',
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
