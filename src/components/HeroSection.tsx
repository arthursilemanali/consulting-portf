import heroBg from "@/assets/hero-bg.jpg";
import Navbar from "./Navbar";
import ServicesBar from "./ServicesBar";
// Importe o componente TypingAnimation
import { TypingAnimation } from "@/components/ui/typing-animation"

const HeroSection = () => {
  // Lista de frases relacionadas a dev web
  const webDevPhrases = [
    "Search Optimization Engine (SEO)",
    "Full Stack Development",
    "High Performance Applications",
    "Modern UI/UX Solutions",
    "Cloud Infrastructure & Scalability"
  ];

  return (
    <section id="home" className="relative w-full min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <div className="relative flex-1 flex items-center overflow-hidden">
        <img
          src={heroBg}
          alt="United of Web hero"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        
        <div className="absolute inset-0 bg-gradient-to-l from-background/80 via-background/40 to-transparent" />
        
        <div className="relative z-10 w-full max-w-7xl mx-auto px-8 flex justify-end">
          <div className="text-right">
            <h1 className="text-foreground font-black text-[6rem] md:text-[8rem] leading-[0.9] tracking-tight uppercase">
              <span className="block opacity-0 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                Unit<span className="inline-block border-r-4 border-foreground pr-1">E</span>d
              </span>
              <span className="block text-[5rem] md:text-[6.5rem] mt-2 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
                of Web
              </span>
            </h1>

            {/* Substituição do <p> pelo TypingAnimation */}
            <div className="mt-8 opacity-0 animate-fade-in" style={{ animationDelay: "0.8s" }}>
              <TypingAnimation
                words={webDevPhrases}
                cursorStyle="block"
                loop={true}
                duration={100} // Velocidade da digitação
                className="text-muted-foreground text-lg tracking-widest uppercase font-medium"
              />
            </div>
          </div>
        </div>
      </div>
      
      <ServicesBar />
    </section>
  );
};

export default HeroSection;