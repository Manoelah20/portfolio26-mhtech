import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Github,
  Calendar,
  TrendingUp,
  Users,
  Clock,
  CheckCircle,
  X,
} from 'lucide-react';
import SpotlightCard from './SpotlightCard';

type ProjectCategory = 'Todos' | 'Full-Stack & IA' | 'Front-End';

interface Project {
  title: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  challenge: string;
  solution: string;
  conflict: string;
  result: string;
  metrics: {
    users: string;
    time: string;
    impact: string;
  };
  tags: string[];
  date: string;
  githubUrl: string;
  liveUrl?: string;
  image?: string;
  hasTests?: boolean;
}

const categories: ProjectCategory[] = ['Todos', 'Full-Stack & IA', 'Front-End'];

const projects: Project[] = [
  {
    title: 'Qdoc — Assistente RAG',
    category: 'Full-Stack & IA',
    challenge:
      'Buscar informações técnicas em documentos longos gera respostas fora do contexto ou superficiais quando depende apenas de correspondência exata de palavras.',
    solution:
      'Pipeline RAG em Python e FastAPI com divisão do texto em chunks com overlap, embeddings vetoriais, ranqueamento por similaridade de cosseno (NumPy) e geração de resposta fundamentada nos trechos recuperados.',
    conflict:
      'Decisão técnica: usar chunking com sobreposição e exibir as fontes/scores de similaridade evita perder contexto entre trechos e permite auditar de onde veio cada resposta em vez de tratar o modelo como caixa-preta.',
    result:
      'API e interface web com exibição de fontes e nível de confiança, validada por 34 testes automatizados com pytest e execução contínua via GitHub Actions.',
    metrics: {
      users: 'RAG & API Python',
      time: '2026',
      impact: '34 testes + CI',
    },
    tags: [
      'Python',
      'FastAPI',
      'Pydantic',
      'NumPy',
      'Google GenAI',
      'Tailwind CSS',
      'pytest',
      'GitHub Actions',
    ],
    date: '2026',
    githubUrl: 'https://github.com/Manoelah20/Qdoc',
    hasTests: true,
  },

  {
    title: 'NexusFlow SaaS',
    category: 'Full-Stack & IA',
    challenge:
      'Em fluxos orientados a eventos e webhooks, falhas silenciosas, atrasos ou estados mal sincronizados dificultam saber o que foi entregue, reprocessado ou bloqueado.',
    solution:
      'Plataforma em TypeScript e React para orquestração de webhooks e automação de eventos com acompanhamento de execuções e painel de telemetria em tempo real.',
    conflict:
      'Decisão técnica: modelar estados explícitos de evento e entrega separando visualização de telemetria e ações operacionais evita telas ambíguas quando há múltiplos disparos simultâneos.',
    result:
      'Fluxos de automação e monitoramento de eventos reunidos em uma interface responsiva com visibilidade em tempo real do estado de execução.',
    metrics: {
      users: 'Eventos & Webhooks',
      time: '2026',
      impact: 'Telemetria em tempo real',
    },
    tags: [
      'TypeScript',
      'React',
      'Webhooks',
      'Automação',
      'Telemetria',
    ],
    date: '2026',
    githubUrl: 'https://github.com/Manoelah20/nexusflow-saas',
  },

  {
    title: 'Accessibility Lab',
    category: 'Full-Stack & IA',
    challenge:
      'Identificar falhas de acessibilidade apenas no fim do desenvolvimento ou sem critério de prioridade atrasa correções e deixa problemas reais de navegação e contraste passarem.',
    solution:
      'Aplicação com Next.js, React e TypeScript integrando Playwright e axe-core para executar auditorias automatizadas em URLs e estruturar os achados por impacto e critérios WCAG.',
    conflict:
      'Decisão técnica: classificar violações por severidade/impacto WCAG e agrupar orientações práticas de correção ajuda o time a atacar primeiro os bloqueios mais críticos em vez de se perder em ruído.',
    result:
      'Relatórios de auditoria com pontuação, filtros por impacto/critério WCAG, exportação em JSON e Markdown e 30 testes automatizados.',
    metrics: {
      users: 'WCAG / Playwright',
      time: '2026',
      impact: '30 testes automatizados',
    },
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Playwright',
      'axe-core',
      'WCAG',
      'A11Y',
    ],
    date: '2026',
    githubUrl: 'https://github.com/Manoelah20/accessibility-lab',
    liveUrl: 'https://accessibility-lab-orcin.vercel.app',
    hasTests: true,
  },

  {
    title: 'JobInbox',
    category: 'Front-End',
    challenge:
      'Acompanhar vagas, cursos e processos seletivos espalhados por e-mails e abas gera perda de prazos e retrabalho manual para organizar dados.',
    solution:
      'Aplicação com Angular 21 (Signals, zoneless change detection e standalone components), design system próprio em CSS custom properties, PWA offline-first com Service Worker e extração assistida de dados.',
    conflict:
      'Decisão técnica: combinar suporte offline-first (PWA) com tipagem consistente de status e exportação estruturada garante acesso rápido às oportunidades mesmo com conexão instável.',
    result:
      'Gerenciador com CRUD, filtros, importação/exportação JSON e CSV, painel de métricas e 129 testes com Vitest em pipeline CI/CD.',
    metrics: {
      users: 'Angular 21 & PWA',
      time: '2026',
      impact: '129 testes + CI/CD',
    },
    tags: [
      'Angular 21',
      'Signals',
      'TypeScript',
      'Vitest',
      'PWA',
      'CSS Custom Properties',
      'GitHub Actions',
    ],
    date: '2026',
    githubUrl: 'https://github.com/Manoelah20/JobinBox',
    liveUrl: 'https://jobin-box.vercel.app',
    hasTests: true,
  },

  {
    title: 'Support Desk Lite',
    category: 'Front-End',
    challenge:
      'Central de chamados com múltiplos status, prioridades e variações de escrita (como acentuação) pode retornar buscas inconsistentes quando os filtros são combinados.',
    solution:
      'Dashboard em Next.js, React, TypeScript e Tailwind CSS com indicadores gerais, busca textual normalizada e filtros combinados por status e prioridade.',
    conflict:
      'Decisão técnica: normalizar strings na busca (ignorando acentos e caixa) e aplicar filtros de forma determinística evita que um filtro de status ou prioridade anule ou distorça a pesquisa.',
    result:
      'Interface de atendimento funcional com métricas resumidas, filtros combinados consistentes e visualização detalhada de cada chamado.',
    metrics: {
      users: 'Next.js & Tailwind',
      time: '2026',
      impact: 'Busca normalizada + filtros',
    },
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
    ],
    date: '2026',
    githubUrl: 'https://github.com/Manoelah20/support-desk-lite',
    liveUrl: 'https://support-desk-lite-chi.vercel.app/',
  },

  {
    title: 'Arremate MH — Casa de Leilões Online',
    category: 'Full-Stack & IA',
    challenge:
      'Em plataformas de leilão, misturar ações de gestão de lotes com a visualização do participante cria confusão de permissões e estados inconsistentes na tela.',
    solution:
      'Aplicação web com React, TypeScript e Vite conectada a API REST, organizando visualização de lotes, lances e fluxos de operação em interface responsiva.',
    conflict:
      'Decisão técnica: separar claramente os fluxos por perfil de uso e sincronizar os estados de interface com os dados da API reduz erros de navegação durante o acompanhamento dos lotes.',
    result:
      'Aplicação publicada na Vercel com separação de fluxos e integração funcional com API REST.',
    metrics: {
      users: 'React & REST API',
      time: '2026',
      impact: 'Deploy na Vercel',
    },
    tags: [
      'React',
      'TypeScript',
      'Vite',
      'REST API',
      'Node.js',
      'Express',
    ],
    date: '2026',
    githubUrl: 'https://github.com/Manoelah20/Desafio-Arremate-MH',
    liveUrl: 'https://desafio-arremate-mh.vercel.app/',
    image: '/images/arremate-mh.png',
  },

  {
    title: 'DevBoard',
    category: 'Front-End',
    challenge:
      'Acompanhar andamento, status e detalhes de múltiplos projetos em telas pequenas ou grandes costuma exigir navegação excessiva entre páginas desconexas.',
    solution:
      'Aplicação em Next.js, React, TypeScript e Tailwind CSS com rotas dinâmicas, gerenciamento de projetos, ações rápidas e suporte a tema claro e escuro.',
    conflict:
      'Decisão técnica: centralizar o estado de status e progresso com rotas dinâmicas por projeto mantém a troca entre visão geral e detalhes previsível em desktop e mobile.',
    result:
      'Dashboard funcional com criação, edição, exclusão, visão detalhada por projeto e alternância de tema.',
    metrics: {
      users: 'Next.js & TypeScript',
      time: '2026',
      impact: 'CRUD + rotas dinâmicas',
    },
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
    ],
    date: '2026',
    githubUrl: 'https://github.com/Manoelah20/DevBoard',
  },

  {
    title: 'FinderBox',
    category: 'Front-End',
    challenge:
      'Ao adicionar busca e filtros sobre listas externas, a interface pode perder clareza de estado ou exibir resultados confusos quando nenhum item corresponde ao filtro.',
    solution:
      'Aplicação web em React e Tailwind CSS com componentes reutilizáveis, busca, filtros e integração com dados externos.',
    conflict:
      'Decisão técnica: desacoplar os componentes de filtro e listagem manteve a interface modular e fácil de evoluir sem quebrar a navegação.',
    result:
      'Aplicação funcional publicada na Vercel com busca, filtros e interface responsiva.',
    metrics: {
      users: 'React & Tailwind',
      time: '2025',
      impact: 'Deploy na Vercel',
    },
    tags: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'REST API',
    ],
    date: '2025',
    githubUrl: 'https://github.com/Manoelah20/FinderBox',
    liveUrl: 'https://finder-box.vercel.app',
  },

  {
    title: 'Invest Simple',
    category: 'Full-Stack & IA',
    challenge:
      'Simulações financeiras costumam afastar o usuário quando apresentam regras de cálculo ou resultados numéricos sem hierarquia visual clara.',
    solution:
      'Aplicação com Vue.js 2 e Node.js estruturando o cálculo de simulações e a apresentação dos resultados em uma interface simples.',
    conflict:
      'Decisão técnica: separar a lógica de cálculo da apresentação visual permitiu ajustar fórmulas e exibir os resultados de forma mais legível.',
    result:
      'MVP funcional publicado na Vercel demonstrando integração entre front-end, lógica de cálculo e backend.',
    metrics: {
      users: 'Vue.js & Node.js',
      time: '2024',
      impact: 'MVP publicado',
    },
    tags: ['Vue.js 2', 'Node.js', 'JavaScript', 'MVP'],
    date: '2024',
    githubUrl: 'https://github.com/Manoelah20/Invest-Simple',
    liveUrl: 'https://invest-simple-49q7.vercel.app',
  },

  {
    title: 'SkyCast Dashboard',
    category: 'Front-End',
    challenge:
      'Consumir APIs climáticas externas exige tratar respostas assíncronas, tempo de carregamento e falhas de rede sem deixar a tela travada ou sem resposta.',
    solution:
      'Dashboard em React integrado à API OpenWeather, adaptando a visualização dos dados climáticos a diferentes resoluções de tela.',
    conflict:
      'Decisão técnica: modelar explicitamente os estados de carregamento, erro e sucesso na requisição evitou que falhas da API quebrassem a renderização da tela.',
    result:
      'Dashboard funcional publicado na Vercel com consulta climática e layout responsivo.',
    metrics: {
      users: 'React & OpenWeather',
      time: '2024',
      impact: 'Deploy na Vercel',
    },
    tags: [
      'React',
      'JavaScript',
      'OpenWeather API',
      'CSS',
      'REST API',
    ],
    date: '2024',
    githubUrl: 'https://github.com/Manoelah20/SkyCast',
    liveUrl: 'https://skycastapp-xi.vercel.app',
  },

  {
    title: 'SafeShield Mobile',
    category: 'Front-End',
    challenge:
      'Transpor fluxos de autenticação e navegação para telas menores exige atenção a transições, espaço útil e organização de rotas mobile.',
    solution:
      'Aplicação mobile com React Native e Expo estruturando navegação entre telas, autenticação e organização de informações.',
    conflict:
      'Decisão técnica: padronizar a estrutura de rotas e componentes mobile evitou fluxos duplicados entre telas e manteve a navegação previsível.',
    result:
      'Aplicação mobile funcional publicada na Vercel para demonstração e estudo prático.',
    metrics: {
      users: 'React Native & Expo',
      time: '2023',
      impact: 'Deploy na Vercel',
    },
    tags: [
      'React Native',
      'Expo',
      'TypeScript',
      'React Navigation',
    ],
    date: '2023',
    githubUrl: 'https://github.com/Manoelah20/safeshield-mobile-App',
    liveUrl: 'https://safeshield-mobile-app.vercel.app/',
  },
];

export default function Projects() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('Todos');

  const filteredProjects =
    selectedCategory === 'Todos'
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20"
    >
      {/* Cabeçalho */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8 sm:mb-10">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-bold text-gradient mb-4"
          >
            Projetos
          </motion.h2>

          <p className="text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed">
            Projetos práticos desenvolvidos para aplicar conhecimentos de
            Front-End, Full-Stack e IA, resolvendo problemas reais de interface,
            arquitetura e experiência do usuário.
          </p>
        </div>

        <a
          href="https://github.com/Manoelah20"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors"
        >
          <Github size={20} />
          <span className="text-sm">GitHub (@Manoelah20)</span>
        </a>
      </div>

      {/* Filtros por Categoria */}
      <div
        role="group"
        aria-label="Filtrar projetos por categoria"
        className="flex flex-wrap items-center gap-2 sm:gap-3 mb-10"
      >
        {categories.map((category) => {
          const isActive = selectedCategory === category;
          const count =
            category === 'Todos'
              ? projects.length
              : projects.filter((p) => p.category === category).length;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={isActive}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                isActive
                  ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border-cyan-400/50 shadow-sm'
                  : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              {category}{' '}
              <span className="ml-1 text-xs opacity-75">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Projetos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.title}
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.4,
              delay: index * 0.05,
            }}
            className="h-full"
          >
            <SpotlightCard className="card-vercel overflow-hidden h-full">
              {project.image && (
                <div className="w-full flex justify-center items-center bg-slate-950 p-3">
                  <img
                    src={project.image}
                    alt={`Captura de tela do projeto ${project.title}`}
                    onClick={() => setSelectedImage(project.image!)}
                    className="w-full max-h-72 object-contain object-center rounded-lg cursor-pointer hover:opacity-95 transition-opacity"
                    loading="lazy"
                  />
                </div>
              )}

              <div className="p-5 sm:p-8">
                {/* Título */}
                <div className="mb-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-200">
                      {project.title}
                    </h3>
                    <span className="text-xs px-2.5 py-0.5 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/70">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex items-center text-slate-500 text-sm mb-4">
                    <Calendar size={14} className="mr-1" />
                    {project.date}
                  </div>

                  {project.hasTests && (
                    <span className="qa-badge inline-flex items-center gap-1">
                      <CheckCircle size={12} />
                      QA & Tests Certified
                    </span>
                  )}
                </div>

                {/* Problema Real */}
                <div className="mb-6">
                  <h4 className="text-cyan-400 font-semibold mb-2 flex items-center gap-2">
                    <TrendingUp size={16} />
                    Problema Real
                  </h4>

                  <p className="text-slate-300 leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                {/* Arquitetura / Implementação */}
                <div className="mb-6">
                  <h4 className="text-blue-400 font-semibold mb-2">
                    Solução & Arquitetura
                  </h4>

                  <p className="text-slate-300 leading-relaxed">
                    {project.solution}
                  </p>
                </div>

                {/* Decisão Técnica */}
                <div className="mb-6">
                  <h4 className="text-purple-400 font-semibold mb-2">
                    Decisão Técnica
                  </h4>

                  <p className="text-slate-300 leading-relaxed">
                    {project.conflict}
                  </p>
                </div>

                {/* Resultado Verificável */}
                <div className="mb-6">
                  <h4 className="text-emerald-400 font-semibold mb-2">
                    Resultado Verificável
                  </h4>

                  <p className="text-slate-300 leading-relaxed">
                    {project.result}
                  </p>
                </div>

                {/* Métricas */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
                  <div className="card-vercel p-3">
                    <div className="flex items-center gap-2 text-cyan-400 mb-1">
                      <Users size={14} />
                      <span className="text-xs">Foco</span>
                    </div>

                    <p className="text-slate-200 font-semibold text-sm">
                      {project.metrics.users}
                    </p>
                  </div>

                  <div className="card-vercel p-3">
                    <div className="flex items-center gap-2 text-blue-400 mb-1">
                      <Clock size={14} />
                      <span className="text-xs">Ano</span>
                    </div>

                    <p className="text-slate-200 font-semibold text-sm">
                      {project.metrics.time}
                    </p>
                  </div>

                  <div className="card-vercel p-3">
                    <div className="flex items-center gap-2 text-cyan-400 mb-1">
                      <TrendingUp size={14} />
                      <span className="text-xs">Evidência</span>
                    </div>

                    <p className="text-slate-200 font-semibold text-sm">
                      {project.metrics.impact}
                    </p>
                  </div>
                </div>

                {/* Tecnologias */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 text-cyan-400 border border-cyan-500/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex flex-wrap gap-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-slate-400 hover:text-blue-400 transition-colors"
                    >
                      <ExternalLink size={16} />
                      <span className="text-sm">Demo</span>
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    <Github size={16} />
                    <span className="text-sm">Código</span>
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-w-4xl max-h-[90vh]"
            >
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                aria-label="Fechar imagem"
                className="absolute -top-12 right-0 text-white hover:text-cyan-400 transition-colors"
              >
                <X size={32} />
              </button>

              <img
                src={selectedImage}
                alt="Demo do projeto"
                className="w-full h-full object-contain rounded-lg"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}