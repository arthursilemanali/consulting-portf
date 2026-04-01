import aboutBg from "@/assets/about-bg.jpg";

const stats = [
  { value: "150+", label: "Projetos Entregues" },
  { value: "8+", label: "Anos de Experiência" },
  { value: "50+", label: "Clientes Ativos" },
  { value: "99%", label: "Satisfação" },
];

const AboutSection = () => {
  return (
    <section id="about-us" className="relative py-32 bg-background overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-15">
        <img src={aboutBg} alt="" className="w-full h-full object-cover" loading="lazy" width={1920} height={800} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/70" />

      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-muted-foreground text-sm tracking-[0.3em] uppercase mb-3">Quem Somos</p>
            <h2 className="text-foreground font-black text-5xl md:text-6xl uppercase tracking-tight">
              About Us
            </h2>
            <div className="w-16 h-1 bg-foreground mt-6 mb-8" />
            <p className="text-muted-foreground leading-relaxed mb-6">
              Somos uma equipe apaixonada por tecnologia e inovação. Com anos de experiência no mercado digital, transformamos ideias em soluções que geram resultados reais para nossos clientes.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Nossa missão é unir criatividade, tecnologia e estratégia para construir experiências digitais que fazem a diferença. Do conceito à execução, estamos comprometidos com a excelência em cada projeto.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="border border-border rounded-lg p-6 text-center bg-card/30">
                <div className="text-foreground font-black text-4xl mb-2">{stat.value}</div>
                <div className="text-muted-foreground text-sm tracking-wider uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
