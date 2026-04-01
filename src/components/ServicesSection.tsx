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

const ServicesSection = () => {
  return (
    <section id="services" className="relative py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-16 text-center">
          <p className="text-muted-foreground text-sm tracking-[0.3em] uppercase mb-3">O que fazemos</p>
          <h2 className="text-foreground font-black text-5xl md:text-6xl uppercase tracking-tight">
            Serviços
          </h2>
          <div className="w-16 h-1 bg-foreground mt-6 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group relative border border-border rounded-lg p-8 bg-card/50 hover:bg-card transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-md bg-foreground/10 flex items-center justify-center mb-5 group-hover:bg-foreground/20 transition-colors">
                  <Icon className="w-6 h-6 text-foreground" />
                </div>
                <h3 className="text-foreground text-lg font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-px bg-foreground/40 transition-all duration-500" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
