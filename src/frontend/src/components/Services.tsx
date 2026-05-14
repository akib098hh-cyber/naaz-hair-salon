import { useTilt } from "@/hooks/useTilt";

const services = [
  {
    title: "Hair Cutting",
    icon: "✂️",
    description:
      "Buzz Cut, Modern Mullet, Taper Fade, Low Fade, Mid Fade, High Fade, Skin Fade, French Crop, Pompadour, Undercut & more.",
  },
  {
    title: "Hair Care",
    icon: "💆",
    description:
      "Luxury Hair Spa, Hair Smoothening, Keratin Care, Premium Hair Treatment, Deep Conditioning.",
  },
  {
    title: "Beard & Grooming",
    icon: "🪒",
    description:
      "Beard Styling, Royal Shaving, Facial Grooming, Premium Look Styling.",
  },
  {
    title: "Hair Colour",
    icon: "🎨",
    description:
      "Global Colour, Highlighting, Creative Fashion Colours, Stylish Premium Hair Shades.",
  },
  {
    title: "Massage & Spa",
    icon: "🧖",
    description: "Relaxing Head Massage, Stress Relief Spa, Luxury Groom Care.",
  },
  {
    title: "Facial Treatment",
    icon: "✨",
    description:
      "Glow Facial, Skin Care, Professional Clean-Up & Premium Facial Services.",
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[number];
  index: number;
}) {
  const [ref, handlers] = useTilt();

  return (
    <div
      ref={ref}
      className="glass-card rounded-3xl p-9 relative overflow-hidden"
      style={{
        boxShadow:
          "0 4px 0 rgba(27,67,50,0.18), 0 8px 0 rgba(27,67,50,0.12), 0 12px 0 rgba(27,67,50,0.06), 0 14px 40px rgba(27,67,50,0.22), 0 30px 60px rgba(27,67,50,0.12)",
        willChange: "transform",
        cursor: "default",
        transformStyle: "preserve-3d",
      }}
      data-ocid={`services.item.${index + 1}`}
      {...handlers}
    >
      {/* Glare overlay */}
      <div
        className="tilt-glare absolute inset-0 rounded-3xl pointer-events-none"
        style={{ opacity: 0, transition: "opacity 0.25s" }}
      />
      <div className="text-4xl mb-4">{service.icon}</div>
      <h3
        className="text-xl font-bold mb-3"
        style={{
          color: "#1b4332",
          textShadow:
            "0 1px 0 rgba(255,255,255,0.8), 0 2px 4px rgba(27,67,50,0.2)",
        }}
      >
        {service.title}
      </h3>
      <p className="text-sm leading-relaxed mb-4" style={{ color: "#444" }}>
        {service.description}
      </p>
      <p className="font-semibold text-sm" style={{ color: "#1b4332" }}>
        Call To Get Best Price In ₹
      </p>
    </div>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      className="py-20 px-6 md:px-[8%]"
      style={{ background: "#f5eadc" }}
      data-ocid="services.section"
    >
      <h2
        className="text-center text-3xl md:text-5xl font-bold mb-14"
        style={{
          color: "#1b4332",
          textShadow:
            "0 1px 0 rgba(27,67,50,0.9), 0 2px 0 rgba(27,67,50,0.75), 0 3px 0 rgba(27,67,50,0.5), 0 4px 8px rgba(27,67,50,0.3), 0 8px 20px rgba(27,67,50,0.18)",
        }}
        data-parallax="0.04"
      >
        Our Premium Services
      </h2>

      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        data-ocid="services.list"
        style={{ perspective: "1200px" }}
      >
        {services.map((service, i) => (
          <ServiceCard key={service.title} service={service} index={i} />
        ))}
      </div>
    </section>
  );
}
