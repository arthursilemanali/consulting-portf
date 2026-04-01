import portfolioBg from "@/assets/portfolio-bg.jpg";

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Website Development",
    description: "Plataforma completa de vendas online com sistema de pagamentos integrado.",
  },
  {
    title: "Corporate Dashboard",
    category: "Enterprise Solutions",
    description: "Painel administrativo com analytics em tempo real para gestão empresarial.",
  },
  {
    title: "Brand Identity",
    category: "Marketing & SEO",
    description: "Identidade visual completa e estratégia de posicionamento digital.",
  },
  {
    title: "SaaS Application",
    category: "Website Development",
    description: "Aplicação web escalável com arquitetura moderna e UX otimizada.",
  },
  {
    title: "Mobile App Landing",
    category: "Marketing & SEO",
    description: "Landing page de alta conversão para lançamento de aplicativo mobile.",
  },
  {
    title: "ERP Integration",
    category: "Enterprise Solutions",
    description: "Integração de sistemas empresariais com automação de processos.",
  },
];

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="relative py-32 bg-background overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 opacity-20">
        <img src={portfolioBg} alt="" className="w-full h-full object-cover" loading="lazy" width={1920} height={800} />
      </div>
      <div className="absolute inset-0 bg-background/80" />

      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <div className="mb-16">
          <p className="text-muted-foreground text-sm tracking-[0.3em] uppercase mb-3">Nosso Trabalho</p>
          <h2 className="text-foreground font-black text-5xl md:text-6xl uppercase tracking-tight">
            Portfólio
          </h2>
          <div className="w-16 h-1 bg-foreground mt-6" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="group border border-border rounded-lg p-6 hover:bg-secondary/50 transition-all duration-300 cursor-pointer"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <span className="text-muted-foreground text-xs tracking-[0.2em] uppercase">
                {project.category}
              </span>
              <h3 className="text-foreground text-xl font-bold mt-2 group-hover:translate-x-1 transition-transform">
                {project.title}
              </h3>
              <p className="text-muted-foreground text-sm mt-3 leading-relaxed">
                {project.description}
              </p>
              <div className="mt-4 w-0 group-hover:w-full h-px bg-foreground/30 transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
