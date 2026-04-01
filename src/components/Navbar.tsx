import { useEffect, useState } from "react";

const navLinks = ["Home", "Portfolio", "Services", "About Us", "Contact Us"];

const Navbar = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    setIsMounted(true);

    const heroSection = document.querySelector("#home");
    if (!heroSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0.1,
      }
    );

    observer.observe(heroSection);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="fixed top-6 w-full flex justify-center z-50 pointer-events-none px-4">
      <nav
        // Alterações principais aqui:
        // 1. Mudamos para backdrop-blur-md (borrão médio, deixa ver os traços)
        // 2. Adicionamos bg-white/5 (fundo 5% branco)
        // 3. Adicionamos border border-white/10 (borda bem suave)
        // 4. Adicionamos shadow-lg para descolar um pouco do fundo
        className={`pointer-events-auto flex items-center justify-between w-full max-w-6xl px-8 py-4 rounded-xl text-black bg-white/5 backdrop-blur-md backdrop-invert border border-white/10 shadow-lg transition-all duration-500 ease-in-out ${
          isMounted ? "animate-fade-in" : "opacity-0"
        } ${
          isVisible
            ? "translate-y-0 opacity-100"
            : "-translate-y-24 opacity-0 pointer-events-none"
        }`}
      >
        <div className="font-bold text-2xl tracking-tight select-none">
          <span className="font-black">N</span>D
        </div>
        <ul className="flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase().replace(/\s/g, "-")}`}
                className="text-sm font-semibold hover:opacity-60 transition-opacity whitespace-nowrap"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;