import { motion, Variants } from "framer-motion"; // <-- Importações do Framer Motion
import { Code, Globe, Search, Server, Smartphone, TrendingUp } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description: "Sites responsivos e modernos construídos com as melhores tecnologias do mercado.",
  },
  {
    icon: Server,
    title: "Enterprise Solutions",
    description: "Soluções corporativas escaláveis, ERPs e sistemas de gestão personalizados.",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description: "Estratégias de otimização para mecanismos de busca que geram resultados reais.",
  },
  {
    icon: Code,
    title: "Custom Software",
    description: "Desenvolvimento de software sob medida para as necessidades do seu negócio.",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    description: "Aplicativos mobile nativos e híbridos com experiência de usuário impecável.",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    description: "Campanhas digitais que conectam sua marca ao público certo no momento certo.",
  },
];

// Configuração da animação do container (exatamente igual ao portfólio)
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

// Configuração da animação individual de cada card (exatamente igual ao portfólio)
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

const ServicesSection = () => {
  return (
    <section id="services" className="relative py-32 bg-secondary/30 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <div className="mb-16 text-center">
          <p className="text-muted-foreground text-sm tracking-[0.3em] uppercase mb-3">O que fazemos</p>
          <h2 className="text-foreground font-black text-5xl md:text-6xl uppercase tracking-tight">
            Serviços
          </h2>
          <div className="w-16 h-1 bg-foreground mt-6 mx-auto" />
        </div>

        {/* Grid com animação de stagger (agora com gap-6, igual ao portfólio) */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                // Classes Tailwind ajustadas para p-6, sem fundo de card, e hover:bg-secondary/50 (exatamente igual ao portfólio)
                className="group border border-border rounded-lg p-6 hover:bg-secondary/50 transition-colors duration-300 cursor-pointer"
              >
                {/* Ícone agora centralizado acima do bloco de texto */}
                <div className="w-12 h-12 rounded-md bg-foreground/10 flex items-center justify-center mb-5 group-hover:bg-foreground/20 transition-colors mx-auto">
                  <Icon className="w-6 h-6 text-foreground" />
                </div>
                {/* Texto permanece centralizado em bloco abaixo do ícone */}
                <h3 className="text-foreground text-lg font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                {/* Linha de hover no final, igual ao portfólio */}
                <div className="mt-4 w-0 group-hover:w-full h-px bg-foreground/30 transition-all duration-500" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;