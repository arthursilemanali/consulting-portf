const services = ["Website Development", "Enterprise Solutions", "Marketing & SEO"];

const ServicesBar = () => {
  return (
    <div className="w-full bg-services border-t border-services-border">
      <div className="max-w-7xl mx-auto grid grid-cols-3">
        {services.map((service, i) => (
          <div
            key={service}
            className={`py-5 text-center text-foreground text-sm font-semibold tracking-[0.2em] uppercase ${
              i < 2 ? "border-r border-services-border" : ""
            }`}
          >
            {service}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServicesBar;
