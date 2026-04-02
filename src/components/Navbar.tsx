import { useEffect, useState } from "react";
import styles from "./Navbar.module.css"; // Importando o módulo CSS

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
        className={`pointer-events-auto relative overflow-hidden w-full max-w-6xl rounded-xl text-white border border-white/10 shadow-lg transition-all duration-500 ease-in-out ${
          isMounted ? "animate-fade-in" : "opacity-0"
        } ${
          isVisible
            ? "translate-y-0 opacity-100"
            : "-translate-y-24 opacity-0 pointer-events-none"
        }`}
      >
        {/* Fundo Animado (CSS Module) */}
        <div className={styles.container} />

        {/* Conteúdo da Nav envolto em relative z-10 para ficar acima do fundo */}
        <div className="relative z-10 flex items-center justify-between w-full px-8 py-4">
          <div className="font-bold text-2xl tracking-tight select-none">
            <span className="font-black">N</span>D
          </div>
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase().replace(/\s/g, "-")}`}
                  className="text-sm font-semibold hover:opacity-60 transition-opacity whitespace-nowrap drop-shadow-md"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;