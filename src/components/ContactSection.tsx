import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact-us" className="relative py-32 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-16 text-center">
          <p className="text-muted-foreground text-sm tracking-[0.3em] uppercase mb-3">Fale Conosco</p>
          <h2 className="text-foreground font-black text-5xl md:text-6xl uppercase tracking-tight">
            Contact Us
          </h2>
          <div className="w-16 h-1 bg-foreground mt-6 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            <p className="text-muted-foreground leading-relaxed">
              Pronto para transformar sua presença digital? Entre em contato e vamos conversar sobre como podemos ajudar seu negócio a crescer.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-md bg-foreground/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-foreground" />
                </div>
                <div>
                  <p className="text-muted-foreground text-xs uppercase tracking-wider">Email</p>
                  <p className="text-foreground text-sm">contact@unitedofweb.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-md bg-foreground/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-foreground" />
                </div>
                <div>
                  <p className="text-muted-foreground text-xs uppercase tracking-wider">Telefone</p>
                  <p className="text-foreground text-sm">+55 (11) 9999-9999</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-md bg-foreground/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-foreground" />
                </div>
                <div>
                  <p className="text-muted-foreground text-xs uppercase tracking-wider">Endereço</p>
                  <p className="text-foreground text-sm">São Paulo, SP - Brasil</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <input
                type="text"
                placeholder="Seu nome"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-card/50 border border-border rounded-lg px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-foreground/50 transition-colors"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Seu email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-card/50 border border-border rounded-lg px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-foreground/50 transition-colors"
              />
            </div>
            <div>
              <textarea
                placeholder="Sua mensagem"
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-card/50 border border-border rounded-lg px-4 py-3 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:border-foreground/50 transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="bg-foreground text-background px-8 py-3 rounded-lg text-sm font-semibold tracking-wider uppercase hover:opacity-90 transition-opacity"
            >
              Enviar Mensagem
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-24 border-t border-border pt-8 max-w-7xl mx-auto px-8">
        <p className="text-muted-foreground text-sm text-center">
          © 2026 United of Web. Todos os direitos reservados.
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
