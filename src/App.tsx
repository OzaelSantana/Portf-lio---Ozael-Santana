import { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Home,
  Code2,
  Briefcase,
  FolderOpen,
  User,
  Layers,
  FileText,
  X,
  Database,
  Bot,
  Smartphone,
  ShieldCheck,
} from "lucide-react";
import userPhoto from "./Profile.jpg";
import aboutWorkspaceImg from "./assets/images/about_analytics_workspace_1796743037957.jpg";
import expertiseDataImg from "./assets/images/expertise_data_bi_1796743038113.jpg";
import expertiseAutomationImg from "./assets/images/expertise_automation_ai_1796743038413.jpg";
import expertiseWebImg from "./assets/images/expertise_web_mobile_1796743039408.jpg";
import projectExcelearningImg from "./assets/images/project_excelearning_1796743039077.jpg";
import projectFieldopsImg from "./assets/images/project_fieldops_1796743040477.jpg";

interface ProjectItem {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  fullDescription: string;
  stack: string[];
  deliverables: string[];
  liveUrl: string;
  domainLabel: string;
  image?: string;
}

const RESUME_PDF_URL = "/assets/aistudio/Curriculo_Ozael_Barbosa_Santana_v3_7309716a.pdf";

const PROJECTS: ProjectItem[] = [
  {
    id: "excelearning",
    kicker: "Plataforma Educacional · Em Produção",
    title: "EXCELearning",
    summary:
      "Plataforma interativa de capacitação profissional em análise de dados, com trilhas de Excel (básico ao VBA), Power BI, SQL, certificação e tutoria em tempo real com IA (Iany).",
    fullDescription:
      "Aplicação web educacional desenvolvida de ponta a ponta para acelerar a formação prática em análise de dados. Combina módulos interativos de Excel avançado/VBA, Power BI e SQL com avaliações certificadas e suporte contextual em tempo real pela assistente de IA integrada (Iany).",
    stack: ["React.js", "Node.js", "IA Integrada (Iany)", "SQL & Power BI", "Excel & VBA", "Vercel"],
    deliverables: [
      "Trilhas práticas progressivas do Excel básico à automação com VBA",
      "Módulos aplicados de modelagem DAX/Power BI e consultas SQL",
      "Sistema de avaliação com emissão de certificação",
      "Tutoria assistida em tempo real via agente de IA (Iany)",
    ],
    liveUrl: "https://excelearning.com.br",
    domainLabel: "excelearning.com.br",
    image: projectExcelearningImg,
  },
  {
    id: "fieldops",
    kicker: "Planejamento Operacional · Em Produção",
    title: "FieldOps Planner",
    summary:
      "Sistema web para planejamento operacional, gestão de demandas e acompanhamento de equipes em campo, otimizando controle de produção e alocação de recursos.",
    fullDescription:
      "Aplicação web criada para resolver gargalos reais de planejamento e controle operacional em campo. Centraliza o fluxo de demandas, distribui cargas de trabalho por equipe e oferece visibilidade gerencial sobre prazos, produtividade e eficiência da operação.",
    stack: ["React.js", "Tailwind CSS", "Node.js", "Supabase", "KPIs Operacionais", "Vercel"],
    deliverables: [
      "Painel centralizado de planejamento e cronograma operacional",
      "Alocação dinâmica de equipes de campo por demanda e prioridade",
      "Monitoramento de indicadores de produção e taxa de conclusão",
      "Fluxo estruturado para redução de desvios operacionais",
    ],
    liveUrl: "https://fieldops.excelearning.com.br",
    domainLabel: "fieldops.excelearning.com.br",
    image: projectFieldopsImg,
  },
  {
    id: "portfolio-web",
    kicker: "Portfólio & Hub Técnico · Em Produção",
    title: "Portfólio Profissional",
    summary:
      "Aplicação web desenvolvida para centralizar e apresentar soluções em análise de dados, automação e engenharia de software, reunindo projetos interativos e casos de uso práticos.",
    fullDescription:
      "Plataforma pessoal projetada para consolidar minha trajetória em Dados, BI, Automação (RPA & IA) e Engenharia Web & Mobile. Funciona como vitrine técnica viva dos sistemas publicados em produção, com navegação fluida e acesso direto ao currículo.",
    stack: ["React.js", "TypeScript", "Tailwind CSS", "Motion", "Vercel"],
    deliverables: [
      "Vitrine centralizada dos sistemas web publicados em produção",
      "Apresentação estruturada da stack técnica em 4 pilares de atuação",
      "Interface responsiva de alto contraste com interações fluidas",
      "Deploy contínuo integrado via GitHub e Vercel",
    ],
    liveUrl: "https://ozaelsantana.excelearning.com.br",
    domainLabel: "ozaelsantana.excelearning.com.br",
  },
];

const SKILL_PILLARS = [
  {
    id: "dados",
    title: "Dados, BI & Cloud",
    icon: Database,
    items: [
      "SQL",
      "Python",
      "Power BI (Power Query, DAX / Power Pivot)",
      "AWS",
      "Azure Databricks",
      "Supabase",
      "Google Looker Studio",
      "Excel Avançado / VBA",
      "Google Sheets",
      "Análise Estatística",
      "Machine Learning",
    ],
  },
  {
    id: "automacao",
    title: "Automação & Inteligência Artificial",
    icon: Bot,
    items: [
      "RPA (Robotic Process Automation)",
      "n8n",
      "Microsoft Power Automate",
      "WinAutomation",
      "Agentes de IA",
      "Chatbots",
      "Google AI Studio",
      "Claude Code",
    ],
  },
  {
    id: "engenharia",
    title: "Desenvolvimento Web, Mobile & Deploy",
    icon: Smartphone,
    items: [
      "React.js",
      "Node.js",
      "Tailwind CSS",
      "Flutter (APK / IPA)",
      "Kotlin / Android Studio",
      "PWA",
      "GitHub Actions",
      "Vercel",
      "PM2",
    ],
  },
  {
    id: "gestao",
    title: "Gestão, Qualidade & Negócios",
    icon: ShieldCheck,
    items: [
      "Lean Six Sigma (Black Belt)",
      "PDCA, Ishikawa & Pareto",
      "Planejamento S&OP",
      "Análise Financeira",
      "Indicadores de Performance (KPIs)",
      "Gestão da Qualidade (SGQ)",
      "Remuneração Variável (RV)",
    ],
  },
];

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const navItems = [
    { name: "Sobre", href: "#sobre" },
    { name: "Projetos", href: "#projetos" },
    { name: "Habilidades", href: "#habilidades" },
    { name: "Trajetória", href: "#trajetoria" },
    { name: "Contato", href: "#contato" },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-blue-600 selection:text-white">
      {/* Top Bar Contract: Brand — 5 single-line nav links — 1 primary action */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 md:px-12 py-3.5">
          <a
            href="#hero"
            className="font-serif text-xl font-bold tracking-tighter whitespace-nowrap shrink-0 hover:text-blue-400 transition-colors duration-200"
          >
            &lt;OS/&gt;
          </a>

          <nav className="hidden md:flex items-center gap-7" aria-label="Navegação principal">
            {navItems.map((item) => (
              <motion.a
                key={item.name}
                href={item.href}
                whileHover={{ scale: 1.06, color: "#60a5fa" }}
                transition={{ duration: 0.15 }}
                className="text-xs font-medium uppercase tracking-widest text-white/65 hover:text-blue-400 transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                {item.name}
              </motion.a>
            ))}
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href="https://wa.me/5571987615043"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-lg text-xs font-semibold tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              Contato
            </a>
          </div>
        </div>
      </header>

      {/* Floating Side Menu */}
      <div className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-3">
        {[
          { icon: <Home className="w-4 h-4" />, href: "#hero", label: "Início" },
          { icon: <User className="w-4 h-4" />, href: "#sobre", label: "Sobre" },
          { icon: <Layers className="w-4 h-4" />, href: "#projetos", label: "Projetos" },
          { icon: <Code2 className="w-4 h-4" />, href: "#expertise", label: "Expertise" },
          { icon: <Briefcase className="w-4 h-4" />, href: "#habilidades", label: "Habilidades" },
          { icon: <FolderOpen className="w-4 h-4" />, href: "#trajetoria", label: "Trajetória" },
          { icon: <Mail className="w-4 h-4" />, href: "#contato", label: "Contato" },
        ].map((item, i) => (
          <div key={i} className="group relative flex items-center justify-end">
            <div className="absolute right-13 px-2.5 py-1 bg-white text-black text-xs font-semibold rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
              {item.label}
            </div>
            <a
              href={item.href}
              aria-label={item.label}
              className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 hover:bg-blue-600 hover:border-blue-500 flex items-center justify-center transition-all duration-200 hover:scale-105 backdrop-blur-sm"
            >
              {item.icon}
            </a>
          </div>
        ))}
      </div>

      {/* Hero Section */}
      <section
        id="hero"
        className="min-h-screen flex items-center justify-center px-6 md:px-12 pt-20 pb-10 relative overflow-hidden"
      >
        <div className="max-w-6xl w-full">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-16">
            <div className="flex-1 z-10 text-left max-w-2xl">
              <motion.p
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-xs uppercase tracking-[0.18em] text-white/55 mb-4"
              >
                Salvador, BA · Dados, Automação &amp; Engenharia Web/Mobile
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                whileHover={{ scale: 1.02, x: 8 }}
                className="font-serif text-4xl sm:text-5xl md:text-[3.5rem] leading-[1.12] mb-5 cursor-default transition-colors duration-300 hover:text-blue-400 text-balance"
              >
                Eu transformo <span className="text-blue-500">dados</span> em inteligência e software.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                whileHover={{ color: "#ffffff" }}
                className="text-base md:text-lg text-white/70 mb-7 max-w-xl leading-relaxed transition-colors duration-200 cursor-default"
              >
                Analista de Dados, BI e Performance na <strong className="text-white font-medium">VITALMED</strong>,
                especializado em automação de processos (RPA &amp; IA) e desenvolvimento de sistemas web e mobile sob medida.
              </motion.p>

              <div className="flex flex-wrap items-center gap-3 mb-8">
                <motion.a
                  href="https://wa.me/5571987615043"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <Phone className="w-4 h-4" />
                  Agendar Conversa
                </motion.a>
                <motion.a
                  href="#projetos"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="bg-white/10 hover:bg-white/15 text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors duration-200 border border-white/15 whitespace-nowrap shrink-0"
                >
                  Ver Sistemas no Ar
                </motion.a>
                <motion.a
                  href={RESUME_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="text-white/75 hover:text-blue-400 px-4 py-3 text-sm font-medium flex items-center gap-1.5 transition-colors duration-200 whitespace-nowrap shrink-0"
                >
                  <FileText className="w-4 h-4" />
                  Currículo (PDF)
                </motion.a>
              </div>
            </div>

            <div className="flex justify-center md:justify-end relative shrink-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15, duration: 0.8 }}
                whileHover={{ scale: 1.15 }}
                className="oval-photo transition-transform duration-300"
              >
                <img
                  src={userPhoto}
                  alt="Ozael Barbosa Santana"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          </div>

          {/* Key Quantitative Strip below Hero Split */}
          <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <p className="font-mono text-2xl font-semibold text-blue-400 tabular-nums">8+ anos</p>
              <p className="text-xs text-white/55 mt-1">
                Atuação em Análise de Dados, BI e Gestão Administrativa
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-blue-400 tabular-nums">6+ anos</p>
              <p className="text-xs text-white/55 mt-1">
                Experiência em Telecomunicações, S&amp;OP e Qualidade (Black Belt)
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-blue-400 tabular-nums">3 sistemas</p>
              <p className="text-xs text-white/55 mt-1">
                Plataformas e aplicações web publicadas em produção
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 px-6 md:px-12 bg-[#050505] border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row-reverse items-center justify-between gap-12 md:gap-16">
          <div className="flex-1 z-10">
            <motion.h2
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 16 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, x: 8 }}
              className="font-serif text-3xl md:text-5xl mb-6 transition-all duration-300 cursor-default hover:text-blue-400 text-balance"
            >
              Quem é o Ozael?
            </motion.h2>
            <div className="space-y-4 text-base md:text-lg leading-relaxed text-white/75 max-w-xl">
              <p>
                Sou profissional multidisciplinar na interseção entre <strong className="text-white font-medium">Análise de Dados</strong>,{" "}
                <strong className="text-white font-medium">Automação Inteligente (RPA &amp; IA)</strong> e{" "}
                <strong className="text-white font-medium">Engenharia de Software Web &amp; Mobile</strong>.
              </p>
              <p>
                Bacharel em Administração (UNEB), com MBA em Data Science e Big Data, Pós-graduação em Gestão da Produção e Qualidade,
                Pós-graduação em Gestão de Pessoas e RH e certificação <strong className="text-white font-medium">Black Belt Lean Six Sigma</strong>.
              </p>
              <p>
                Atualmente atuo como <strong className="text-white font-medium">Analista de Dados, BI e Performance na VITALMED Emergências Médicas</strong>,
                estruturando indicadores para a diretoria, desenvolvendo robôs em Python/RPA e construindo aplicações web internas sob medida.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-white/60">
              <a
                href="https://www.linkedin.com/in/ozael-santana"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-white hover:text-blue-400 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <span aria-hidden="true" className="text-white/25">·</span>
              <a
                href="https://ozaelsantana.excelearning.com.br"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-white/75 hover:text-blue-400 transition-colors"
              >
                ozaelsantana.excelearning.com.br
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="flex-1 flex justify-center w-full">
            <motion.div
              whileInView={{ opacity: 1, scale: 1 }}
              initial={{ opacity: 0, scale: 0.95 }}
              viewport={{ once: true }}
              className="w-full max-w-sm aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-900 border border-white/10"
            >
              <img
                src={aboutWorkspaceImg}
                alt="Ambiente de trabalho de Engenharia de Dados e Software"
                className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects & Systems in Production */}
      <section id="projetos" className="py-24 px-6 md:px-12 border-t border-white/10 bg-[#08080a]">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-xs uppercase tracking-[0.18em] text-blue-400 mb-3">
              Portfólio Técnico
            </p>
            <motion.h2
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 16 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, x: 8 }}
              className="font-serif text-3xl md:text-5xl transition-all duration-300 cursor-default hover:text-blue-400 text-balance"
            >
              Sistemas &amp; Projetos em Produção
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-blue-500/40 transition-colors duration-200"
              >
                <div>
                  {/* Media Container */}
                  <div className="aspect-[4/3] w-full bg-zinc-900 border-b border-white/10 overflow-hidden relative">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`Interface do sistema ${project.title}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      /* Custom Architectural Preview for the Portfolio Web Hub */
                      <div className="w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-[#0d111a] via-[#07090d] to-[#050505]">
                        <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/[0.04] border border-white/10">
                          <span className="font-serif text-sm font-bold tracking-tight text-white">
                            &lt;OS/&gt;
                          </span>
                          <span className="text-[11px] font-mono text-blue-400">
                            ozaelsantana.excelearning.com.br
                          </span>
                        </div>

                        <div className="my-auto px-2 space-y-2.5">
                          <p className="font-serif text-lg leading-snug text-white">
                            Dados, Automação &amp;{" "}
                            <span className="text-blue-400">Engenharia Web</span>
                          </p>
                          <div className="grid grid-cols-3 gap-2 pt-1">
                            {[
                              { label: "Dados & BI", val: "SQL · Python" },
                              { label: "Automação", val: "RPA · n8n · IA" },
                              { label: "Deploy", val: "React · Vercel" },
                            ].map((tile) => (
                              <div
                                key={tile.label}
                                className="p-2 rounded-md bg-white/[0.04] border border-white/10"
                              >
                                <p className="text-[10px] text-white/50">{tile.label}</p>
                                <p className="text-[11px] font-medium text-white mt-0.5 truncate">
                                  {tile.val}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-white/45 font-mono px-1">
                          <span>Hub Profissional</span>
                          <span>React · TypeScript</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <p className="text-xs text-blue-400 font-medium mb-2">{project.kicker}</p>
                    <h3 className="font-serif text-2xl text-white mb-3">{project.title}</h3>
                    <p className="text-sm text-white/70 leading-relaxed mb-5">{project.summary}</p>

                    {/* Unboxed Metadata with typographic separators */}
                    <p className="text-xs text-white/50 leading-relaxed">
                      {project.stack.join(" · ")}
                    </p>
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-xs font-semibold text-white/80 hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Ver Arquitetura
                  </button>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      Acessar Sistema
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs text-white/45 font-mono truncate">
                      {project.domainLabel}
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Pillars Section */}
      <section id="expertise" className="py-20 px-6 md:px-12 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 16 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02, x: 8 }}
            className="font-serif text-3xl md:text-5xl mb-12 transition-all duration-300 cursor-default hover:text-blue-400 text-balance"
          >
            Minha Expertise
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Dados, BI & Cloud",
                desc: "Modelagem em SQL, Python, Power BI (DAX/Power Query), Azure Databricks, Supabase e Machine Learning para suporte executivo.",
                img: expertiseDataImg,
              },
              {
                title: "Automação RPA & Agentes de IA",
                desc: "Robôs e fluxos autônomos com Python, n8n, Power Automate, WinAutomation, Chatbots, Google AI Studio e Claude Code.",
                img: expertiseAutomationImg,
              },
              {
                title: "Engenharia Web, Mobile & Qualidade",
                desc: "Aplicações completas em React.js, Node.js, Flutter e Kotlin/PWA com deploy via Vercel/PM2 e rigor Lean Six Sigma Black Belt.",
                img: expertiseWebImg,
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 24 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="group"
              >
                <div className="arch-frame overflow-hidden aspect-[3/4] mb-4 bg-zinc-900 border border-white/10">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex items-start gap-3">
                  <ArrowRight className="w-4 h-4 mt-1 rotate-45 text-blue-400 shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-1.5 text-white">{item.title}</h3>
                    <p className="text-white/65 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Tools Section — Categorized into 4 Technical Pillars */}
      <section id="habilidades" className="py-24 px-6 md:px-12 border-t border-white/10 bg-[#08080a]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <motion.h2
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 16 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, x: 8 }}
              className="font-serif text-4xl md:text-6xl transition-all duration-300 cursor-default hover:text-blue-400 text-balance"
            >
              Habilidades &amp; <br /> Ferramentas
            </motion.h2>

            <div className="max-w-xl space-y-2 text-sm text-white/70">
              <p>
                <strong className="text-white font-medium">8 anos</strong> de experiência em Análise de Dados,
                Gestão de Indicadores e Rotinas Administrativas, incluindo{" "}
                <strong className="text-white font-medium">6 anos</strong> em Telecomunicações e Qualidade.
              </p>
              <p className="text-white/55">
                Idiomas: Português (Nativo) · Inglês Intermediário
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SKILL_PILLARS.map((pillar, i) => {
              const IconComponent = pillar.icon;
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="p-7 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-blue-500/35 transition-colors duration-200"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-lg bg-blue-600/15 border border-blue-500/25 flex items-center justify-center text-blue-400">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif text-xl text-white">{pillar.title}</h3>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-white/75">
                    {pillar.items.map((skill) => (
                      <li key={skill} className="flex items-baseline gap-2">
                        <span className="text-blue-500 text-xs" aria-hidden="true">—</span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience & Education Section — Clean Vertical Flow */}
      <section id="trajetoria" className="py-24 px-6 md:px-12 bg-[#050505] border-t border-white/10">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 16 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02, x: 8 }}
            className="font-serif text-4xl md:text-6xl mb-14 transition-all duration-300 cursor-default hover:text-blue-400 text-balance"
          >
            Minha Trajetória
          </motion.h2>

          {/* 01. Experiência Profissional */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <ArrowRight className="w-5 h-5 rotate-45 text-blue-400" />
              <h3 className="text-2xl font-serif text-white">Experiência Profissional</h3>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {[
                {
                  role: "Analista de Dados, BI e Performance",
                  company: "VITALMED Emergências Médicas",
                  period: "Dez/2025 – Atual",
                  desc: "Indicadores estratégicos e rentabilidade para diretoria, robôs em Python/RPA e desenvolvimento de aplicações web internas.",
                },
                {
                  role: "Supervisor de Qualidade",
                  company: "R2 Telecomunicações",
                  period: "Abr/2025 – Dez/2025",
                  desc: "Supervisão de analistas, gestão de S&OP, Remuneração Variável (RV), análise crítica do SGQ e planos de melhoria contínua.",
                },
                {
                  role: "Analista de Planejamento e Controle da Produção (PCP)",
                  company: "R2 Telecomunicações",
                  period: "Dez/2023 – Mar/2025",
                  desc: "Gestão de bancos de dados, produtividade operacional, automação de rotinas, controle de produção e S&OP.",
                },
                {
                  role: "Analista de Qualidade",
                  company: "R2 Telecomunicações",
                  period: "Jan/2023 – Dez/2023",
                  desc: "Relatórios gerenciais, análise de desempenho, mapeamento de processos e conformidade regulatória.",
                },
                {
                  role: "Auxiliar Administrativo de Qualidade",
                  company: "R2 Telecomunicações",
                  period: "Out/2019 – Dez/2022",
                  desc: "Apoio nas rotinas administrativas, controle de registros e consolidação de indicadores da Qualidade.",
                },
                {
                  role: "Estagiário Administrativo",
                  company: "Secretaria de Justiça / Relações Institucionais",
                  period: "Jul/2016 – Abr/2019",
                  desc: "Atuação em Recursos Humanos, Coordenação Administrativa e Assessoria Legislativa.",
                },
              ].map((exp, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 6 }}
                  transition={{ duration: 0.15 }}
                  className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-baseline group cursor-default"
                >
                  <div className="md:col-span-4">
                    <p className="font-mono text-xs text-white/50 tabular-nums">{exp.period}</p>
                    <p className="text-sm font-medium text-blue-400 mt-1">{exp.company}</p>
                  </div>
                  <div className="md:col-span-8">
                    <h4 className="text-base font-semibold text-white group-hover:text-blue-400 transition-colors">
                      {exp.role}
                    </h4>
                    <p className="text-white/65 text-sm leading-relaxed mt-1.5">{exp.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 02. Formação Acadêmica */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <ArrowRight className="w-5 h-5 rotate-45 text-blue-400" />
              <h3 className="text-2xl font-serif text-white">Formação Acadêmica</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  title: "Pós-graduação Black Belt (Lean Six Sigma)",
                  inst: "Faculdade Facuminas",
                  status: "Concluído",
                },
                {
                  title: "MBA em Tecnologia: Data Science e Big Data",
                  inst: "Faculdade Facuminas",
                  status: "Concluído",
                },
                {
                  title: "Pós-graduação em Gestão de Pessoas e RH",
                  inst: "Faculdade Facuminas",
                  status: "Concluído",
                },
                {
                  title: "Pós-graduação em Gestão da Produção e Qualidade",
                  inst: "Faculdade Facuminas",
                  status: "Concluído",
                },
                {
                  title: "Bacharelado em Administração",
                  inst: "Universidade do Estado da Bahia (UNEB)",
                  status: "Concluído",
                },
              ].map((edu, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-blue-500/35 transition-colors duration-200 flex flex-col justify-between gap-3"
                >
                  <h4 className="text-sm font-semibold text-white leading-snug">{edu.title}</h4>
                  <p className="text-xs text-white/55">
                    {edu.inst} · {edu.status}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Quote Section */}
      <section className="py-28 px-6 md:px-12 border-t border-white/10 bg-[#08080a] flex flex-col items-center justify-center text-center">
        <motion.blockquote
          whileInView={{ opacity: 1 }}
          initial={{ opacity: 0 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.02, color: "#60a5fa" }}
          className="font-serif text-3xl md:text-5xl max-w-4xl leading-tight italic cursor-default transition-all duration-300 text-balance"
        >
          “A excelência não é um ato, mas um hábito. A qualidade é o que nos define.”
        </motion.blockquote>
      </section>

      {/* Contact Footer */}
      <footer id="contato" className="py-24 px-6 md:px-12 border-t border-white/10 bg-[#050505]">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            whileInView={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 16 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02, x: 8 }}
            className="font-serif text-5xl md:text-7xl mb-16 transition-all duration-300 cursor-default hover:text-blue-400 text-balance"
          >
            Entre em <br /> contato
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
            <div>
              <p className="text-white/45 text-xs uppercase tracking-widest mb-3">Endereço</p>
              <p className="flex items-center gap-2 text-sm text-white/85">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                Salvador, Bahia – Brasil
              </p>
            </div>
            <div>
              <p className="text-white/45 text-xs uppercase tracking-widest mb-3">E-mail</p>
              <a
                href="mailto:ozael.profissional@gmail.com"
                className="flex items-center gap-2 text-sm text-white/85 hover:text-blue-400 transition-colors"
              >
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                ozael.profissional@gmail.com
              </a>
            </div>
            <div>
              <p className="text-white/45 text-xs uppercase tracking-widest mb-3">Telefone / WhatsApp</p>
              <a
                href="https://wa.me/5571987615043"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-white/85 hover:text-blue-400 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                (71) 98761-5043
              </a>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <a
                href="https://www.linkedin.com/in/ozael-santana"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/65 hover:text-blue-400 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                Perfil no LinkedIn
              </a>
              <span aria-hidden="true" className="text-white/20">·</span>
              <a
                href={RESUME_PDF_URL}
                download="Curriculo_Ozael_Barbosa_Santana.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/65 hover:text-blue-400 transition-colors"
              >
                <FileText className="w-4 h-4" />
                Baixar Currículo (PDF)
              </a>
            </div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/55">
              <ArrowRight className="w-4 h-4 rotate-45 text-blue-400" />
              Trabalhe comigo
            </div>
          </div>
        </div>
      </footer>

      {/* Project Architecture Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-2xl bg-[#0b0d12] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-6 border-b border-white/10">
              <div>
                <p className="text-xs text-blue-400 font-medium mb-1">{selectedProject.kicker}</p>
                <h3 id="modal-project-title" className="font-serif text-2xl md:text-3xl text-white">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Fechar detalhes do projeto"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center text-white/75 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
              <p className="text-sm md:text-base text-white/80 leading-relaxed">
                {selectedProject.fullDescription}
              </p>

              <div>
                <h4 className="text-xs uppercase tracking-widest text-white/45 mb-3">
                  Principais Entregas &amp; Funcionalidades
                </h4>
                <ul className="space-y-2.5 text-sm text-white/80">
                  {selectedProject.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="text-blue-400 mt-0.5" aria-hidden="true">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-widest text-white/45 mb-2">
                  Stack &amp; Tecnologias
                </h4>
                <p className="text-sm text-white/70">
                  {selectedProject.stack.join(" · ")}
                </p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-white/10 flex items-center justify-between gap-4 bg-white/[0.02]">
              <span className="text-xs font-mono text-white/50">{selectedProject.domainLabel}</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-lg text-xs font-medium text-white/75 hover:text-white bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Fechar
                </button>
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-colors"
                  >
                    Abrir Sistema
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
