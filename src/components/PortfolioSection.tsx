import { motion, Variants } from "framer-motion";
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

// Configuração da animação do container tipada com Variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// Configuração da animação individual de cada card tipada com Variants
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 50,
      damping: 15,
      duration: 0.8,
    },
  },
};

const PortfolioSection = () => {
  return (
    <section id="portfolio" className="relative py-32 bg-background overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 opacity-20">
        <img 
          src={portfolioBg} 
          alt="Portfolio Background" 
          className="w-full h-full object-cover" 
          loading="lazy" 
          width={1920} 
          height={800} 
        />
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

        {/* Grid com animação de stagger do Framer Motion */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }} 
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              className="group border border-border rounded-lg p-6 hover:bg-secondary/50 transition-colors duration-300 cursor-pointer"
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
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;