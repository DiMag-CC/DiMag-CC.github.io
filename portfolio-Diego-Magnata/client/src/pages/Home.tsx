import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Linkedin, Mail, ExternalLink, Star, GitFork, Calendar } from "lucide-react";
import { useState, useEffect } from "react";

/**
 * Design Philosophy: Dark Mode Elegante com Gradientes Sutis
 * - Neomorfismo Moderno com superfícies suaves e profundidade
 * - Paleta: Roxo (#A855F7) + Rosa (#EC4899) em fundo escuro (#0F1419)
 * - Tipografia: Space Grotesk (display) + Poppins (body) + Fira Code (mono)
 * - Animações suaves, orbes no background, glassmorphism sutil
 */

// Links e Dados
const LINKS = {
  github: "https://github.com/DiMag-CC",
  linkedin: "https://www.linkedin.com/in/diegomagcc/",
  email: "mailto:dfm@cesar.school",
  projects: {
    onlyFootballFans: "https://github.com/raulmaiab/projeto-Only-Football-Fans",
    echo: "https://github.com/arthurdfoliveira/Echo",
    theLastMan: "https://github.com/VR0414/TheLastMan",
    desigualdadeBrasil: "https://github.com/DiMag-CC/Desigualdade-Brasil-API",
  },
};

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  url: string;
  stars: number;
  forks: number;
  language: string | null;
  updated_at: string;
}

export default function Home() {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loadingRepos, setLoadingRepos] = useState(true);

  useEffect(() => {
    const fetchGitHubRepos = async () => {
      try {
        const response = await fetch('https://api.github.com/users/DiMag-CC/repos?sort=updated&per_page=6');
        const data = await response.json();
        const formattedRepos: GitHubRepo[] = data.map((repo: any) => ({
          id: repo.id,
          name: repo.name,
          description: repo.description,
          url: repo.html_url,
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          language: repo.language,
          updated_at: repo.updated_at,
        }));
        setRepos(formattedRepos);
      } catch (error) {
        console.error('Erro ao buscar repositórios:', error);
      } finally {
        setLoadingRepos(false);
      }
    };

    fetchGitHubRepos();
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Background Orbes Animadas */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500 rounded-full blur-3xl opacity-10 animate-pulse" />
        <div className="absolute bottom-40 right-20 w-80 h-80 bg-pink-500 rounded-full blur-3xl opacity-10 animate-pulse" />
        <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-purple-600 rounded-full blur-3xl opacity-5 animate-pulse" />
      </div>

      {/* Conteúdo Principal */}
      <div className="relative z-10">
        {/* Header/Navegação */}
        <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
          <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Diego
            </div>
            <div className="flex gap-8 items-center">
              <button
                onClick={() => handleScrollToSection("about")}
                className="text-sm hover:text-purple-400 transition"
              >
                Sobre
              </button>
              <button
                onClick={() => handleScrollToSection("experience")}
                className="text-sm hover:text-purple-400 transition"
              >
                Experiência
              </button>
              <button
                onClick={() => handleScrollToSection("projects")}
                className="text-sm hover:text-purple-400 transition"
              >
                Projetos
              </button>
              <button
                onClick={() => handleScrollToSection("contact")}
                className="text-sm hover:text-purple-400 transition"
              >
                Contato
              </button>
            </div>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{ backgroundImage: "url('/images/hero-background.jpg')" }}
          />
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <div className="mb-6 inline-block">
              <span className="px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-medium">
                Backend Developer & CS Student
              </span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-bold mb-6 leading-tight">
              Construindo APIs e{" "}
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                Soluções Inteligentes
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Estudante de Ciência da Computação (3º período) na Cesar School. Apaixonado por backend, APIs REST, Python e IA. Transformando ideias em código robusto e escalável.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button
                size="lg"
                className="bg-purple-600 hover:bg-purple-700 text-white gap-2"
                onClick={() => handleScrollToSection("projects")}
              >
                Ver Meus Projetos <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-purple-500/50 hover:bg-purple-500/10"
                asChild
              >
                <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
                  Visitar GitHub
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Sobre Mim</h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  Sou Diego Magnata, estudante de Ciência da Computação na Cesar School, atualmente no terceiro período. Tenho paixão por desenvolvimento backend e estou constantemente explorando novas tecnologias e metodologias.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Meu foco principal está em construir APIs REST robustas, explorar análise de dados com Python e mergulhar no mundo da inteligência artificial. Estou aprendendo TypeScript e Java para fortalecer minha compreensão de sistemas backend complexos.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Acredito na importância de código limpo, arquitetura escalável e boas práticas de desenvolvimento. Sempre buscando aprender com a comunidade e contribuir com projetos significativos.
                </p>
              </div>
              <div className="bg-card border border-border rounded-2xl p-8 backdrop-blur-sm">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-purple-400 font-semibold mb-2">Formação</h3>
                    <p className="text-sm text-muted-foreground">
                      Ciência da Computação - Cesar School (3º período)
                    </p>
                  </div>
                  <div className="border-t border-border pt-4">
                    <h3 className="text-purple-400 font-semibold mb-2">Localização</h3>
                    <p className="text-sm text-muted-foreground">
                      Recife, Pernambuco, Brasil
                    </p>
                  </div>
                  <div className="border-t border-border pt-4">
                    <h3 className="text-purple-400 font-semibold mb-2">Interesse</h3>
                    <p className="text-sm text-muted-foreground">
                      Backend • APIs REST • Python • IA • Data Analysis
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Experiência</h2>
            <div className="space-y-8">
              {/* Only Football Fans */}
              <a
                href={LINKS.projects.onlyFootballFans}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="bg-card border border-border rounded-xl p-8 hover:border-purple-500/50 transition cursor-pointer transform hover:scale-105">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-purple-400">
                        OnlyFootballFans
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Scrum Master & Desenvolvedor
                      </p>
                    </div>
                    <span className="text-xs bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full">
                      2024
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Aplicativo web em Django que funciona como diário digital de experiências de torcedores. Registro de jogos, avaliações de estádios, galeria de mídia e timeline interativa.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs bg-purple-500/10 text-purple-300 px-3 py-1 rounded-full font-mono">
                      Django
                    </span>
                    <span className="text-xs bg-purple-500/10 text-purple-300 px-3 py-1 rounded-full font-mono">
                      Python
                    </span>
                    <span className="text-xs bg-purple-500/10 text-purple-300 px-3 py-1 rounded-full font-mono">
                      HTML/CSS
                    </span>
                    <span className="text-xs bg-purple-500/10 text-purple-300 px-3 py-1 rounded-full font-mono">
                      JavaScript
                    </span>
                  </div>
                </div>
              </a>

              {/* Echo */}
              <a
                href={LINKS.projects.echo}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="bg-card border border-border rounded-xl p-8 hover:border-pink-500/50 transition cursor-pointer transform hover:scale-105">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-pink-400">Echo</h3>
                      <p className="text-sm text-muted-foreground">
                        Scrum Master & Desenvolvedor
                      </p>
                    </div>
                    <span className="text-xs bg-pink-500/20 text-pink-300 px-3 py-1 rounded-full">
                      2024
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Portal web em Django com foco em experiência do usuário e usabilidade. Navegação otimizada, recomendações personalizadas, notificações e jogos interativos.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs bg-pink-500/10 text-pink-300 px-3 py-1 rounded-full font-mono">
                      Django
                    </span>
                    <span className="text-xs bg-pink-500/10 text-pink-300 px-3 py-1 rounded-full font-mono">
                      Python
                    </span>
                    <span className="text-xs bg-pink-500/10 text-pink-300 px-3 py-1 rounded-full font-mono">
                      PostgreSQL
                    </span>
                    <span className="text-xs bg-pink-500/10 text-pink-300 px-3 py-1 rounded-full font-mono">
                      Azure
                    </span>
                  </div>
                </div>
              </a>

              {/* TheLastMan */}
              <a
                href={LINKS.projects.theLastMan}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="bg-card border border-border rounded-xl p-8 hover:border-purple-500/50 transition cursor-pointer transform hover:scale-105">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-purple-400">
                        TheLastMan
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Agile Coach & Desenvolvedor
                      </p>
                    </div>
                    <span className="text-xs bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full">
                      2024
                    </span>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Jogo em C no estilo Top-Down inspirado em Frogger. Desenvolvido com Raylib, implementando programação imperativa e funcional com colisão em tempo real.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs bg-purple-500/10 text-purple-300 px-3 py-1 rounded-full font-mono">
                      C
                    </span>
                    <span className="text-xs bg-purple-500/10 text-purple-300 px-3 py-1 rounded-full font-mono">
                      Raylib
                    </span>
                    <span className="text-xs bg-purple-500/10 text-purple-300 px-3 py-1 rounded-full font-mono">
                      Game Dev
                    </span>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Projetos em Andamento</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "API REST - Análise de Desigualdades",
                  description:
                    "API em Node.js e TypeScript para análise de desigualdades socioeconômicas no Brasil usando dados públicos do IBGE.",
                  tags: ["TypeScript", "Node.js", "REST API", "IBGE"],
                  color: "purple",
                  link: LINKS.projects.desigualdadeBrasil,
                },
                {
                  title: "OnlyFootballFans",
                  description:
                    "Diário digital de experiências de torcedores com registro de jogos, avaliações de estádios e galeria de mídia.",
                  tags: ["Django", "Python", "HTML/CSS", "JavaScript"],
                  color: "pink",
                  link: LINKS.projects.onlyFootballFans,
                },
                {
                  title: "Echo - Portal Web",
                  description:
                    "Portal modernizado com navegação otimizada, recomendações personalizadas, notificações e jogos interativos.",
                  tags: ["Django", "Python", "PostgreSQL", "Azure"],
                  color: "purple",
                  link: LINKS.projects.echo,
                },
                {
                  title: "TheLastMan - Game",
                  description:
                    "Jogo em C estilo Top-Down inspirado em Frogger. Desenvolvido com Raylib com colisão em tempo real.",
                  tags: ["C", "Raylib", "Game Dev"],
                  color: "pink",
                  link: LINKS.projects.theLastMan,
                },
              ].map((project, idx) => (
                <a
                  key={idx}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <div
                    className={`bg-card border border-border rounded-xl p-6 hover:border-${project.color}-500/50 transition cursor-pointer group transform hover:scale-105 h-full`}
                    onMouseEnter={() => setHoveredProject(idx.toString())}
                    onMouseLeave={() => setHoveredProject(null)}
                  >
                    <div className="mb-4 h-32 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-lg flex items-center justify-center">
                      <div className="text-4xl opacity-20">💻</div>
                    </div>
                    <h3 className={`text-lg font-semibold mb-2 text-${project.color}-400`}>
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag, tagIdx) => (
                        <span
                          key={tagIdx}
                          className={`text-xs bg-${project.color}-500/10 text-${project.color}-300 px-2 py-1 rounded font-mono`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`w-full justify-between text-${project.color}-400 hover:bg-${project.color}-500/10 group-hover:translate-x-1 transition`}
                    >
                      Ver Projeto
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Tech Stack</h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { category: "Backend", items: ["Python", "Node.js", "Django", "Express"] },
                { category: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "HTML/CSS"] },
                { category: "Banco de Dados", items: ["PostgreSQL", "MongoDB", "SQLite"] },
                { category: "Ferramentas", items: ["Git", "Docker", "VS Code", "Linux"] },
              ].map((stack, idx) => (
                <div
                  key={idx}
                  className="bg-card border border-border rounded-xl p-6 hover:border-purple-500/50 transition"
                >
                  <h3 className="text-purple-400 font-semibold mb-4">
                    {stack.category}
                  </h3>
                  <ul className="space-y-2">
                    {stack.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="text-sm text-muted-foreground">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Vamos Conversar?</h2>
            <p className="text-lg text-muted-foreground mb-12">
              Estou aberto a novas oportunidades, colaborações e conversas sobre tecnologia. Entre em contato!
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button
                size="lg"
                className="bg-purple-600 hover:bg-purple-700 text-white gap-2"
                asChild
              >
                <a href={LINKS.email}>
                  <Mail className="w-4 h-4" />
                  Enviar Email
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-purple-500/50 hover:bg-purple-500/10 gap-2"
                asChild
              >
                <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-purple-500/50 hover:bg-purple-500/10 gap-2"
                asChild
              >
                <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        {/* GitHub Repositories Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold mb-12 text-center">Repositórios no GitHub</h2>
            {loadingRepos ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Carregando repositórios...</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {repos.map((repo) => {
                  const updatedDate = new Date(repo.updated_at).toLocaleDateString('pt-BR');
                  return (
                    <a
                      key={repo.id}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <div className="bg-card border border-border rounded-xl p-6 hover:border-purple-500/50 transition h-full transform hover:scale-105 flex flex-col">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-purple-400 hover:text-pink-400 transition line-clamp-2">
                              {repo.name}
                            </h3>
                          </div>
                          <Github className="w-5 h-5 text-muted-foreground ml-2 flex-shrink-0" />
                        </div>
                        
                        {repo.description && (
                          <p className="text-sm text-muted-foreground mb-4 line-clamp-3 flex-grow">
                            {repo.description}
                          </p>
                        )}
                        
                        <div className="space-y-3 mt-auto pt-4 border-t border-border">
                          <div className="flex items-center justify-between text-xs text-muted-foreground">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 text-yellow-400" />
                                <span>{repo.stars}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <GitFork className="w-4 h-4 text-blue-400" />
                                <span>{repo.forks}</span>
                              </div>
                            </div>
                            {repo.language && (
                              <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded font-mono text-xs">
                                {repo.language}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span>Atualizado em {updatedDate}</span>
                          </div>
                        </div>
                      </div>
                    </a>
                  );
                })}
              </div>
            )}
            <div className="text-center mt-12">
              <Button
                size="lg"
                className="bg-purple-600 hover:bg-purple-700 text-white gap-2"
                asChild
              >
                <a href={LINKS.github} target="_blank" rel="noopener noreferrer">
                  Ver Todos os Repositórios
                  <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
            <p>© 2026 Diego Magnata. Desenvolvido com React, Tailwind CSS e muito café ☕</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
