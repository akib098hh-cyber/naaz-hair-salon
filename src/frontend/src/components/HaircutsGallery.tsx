import { useTilt } from "@/hooks/useTilt";
import { useEffect, useRef } from "react";

const haircuts = [
  {
    name: "Buzz Cut",
    desc: "Clean, sharp & low-maintenance military classic",
    photo:
      "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&q=80",
  },
  {
    name: "Taper Fade",
    desc: "Smooth gradient from skin to longer top",
    photo:
      "https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?w=400&q=80",
  },
  {
    name: "Pompadour",
    desc: "Voluminous swept-back crown with faded sides",
    photo:
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=400&q=80",
  },
  {
    name: "French Crop",
    desc: "Textured fringe with tight faded sides",
    photo:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&q=80",
  },
  {
    name: "Undercut",
    desc: "Dramatic contrast — shaved sides, full top",
    photo:
      "https://images.unsplash.com/photo-1519735777090-ec97162dc266?w=400&q=80",
  },
  {
    name: "Low Fade",
    desc: "Subtle fade that starts just above the ear",
    photo:
      "https://images.unsplash.com/photo-1595152452543-e5fc28ebc2b8?w=400&q=80",
  },
  {
    name: "High Fade",
    desc: "Bold skin fade rising high on the temples",
    photo:
      "https://images.unsplash.com/photo-1493256338651-d82f7acb2b38?w=400&q=80",
  },
  {
    name: "Modern Mullet",
    desc: "Edgy short front, flowing longer in the back",
    photo:
      "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=400&q=80",
  },
];

function HaircutCard({
  cut,
  index,
}: {
  cut: (typeof haircuts)[number];
  index: number;
}) {
  const [ref, handlers] = useTilt();
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("haircut-card--visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      className="haircut-card-wrapper"
      style={{ "--delay": `${index * 0.08}s` } as React.CSSProperties}
    >
      <div
        ref={ref}
        className="glass-card rounded-2xl overflow-hidden relative"
        style={{
          boxShadow:
            "0 4px 0 rgba(27,67,50,0.18), 0 8px 0 rgba(27,67,50,0.1), 0 14px 40px rgba(27,67,50,0.18), 0 28px 60px rgba(27,67,50,0.1)",
          willChange: "transform",
          cursor: "default",
          transformStyle: "preserve-3d",
          minWidth: "220px",
        }}
        data-ocid={`haircuts.item.${index + 1}`}
        {...handlers}
      >
        {/* Glare */}
        <div
          className="tilt-glare absolute inset-0 rounded-2xl pointer-events-none z-10"
          style={{ opacity: 0, transition: "opacity 0.25s" }}
        />

        {/* Photo */}
        <div className="relative overflow-hidden" style={{ height: "200px" }}>
          <img
            src={cut.photo}
            alt={cut.name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(27,67,50,0.55) 0%, transparent 55%)",
            }}
          />
        </div>

        {/* Info */}
        <div className="p-5">
          <h3
            className="text-base font-bold mb-1 leading-tight"
            style={{ color: "#1b4332" }}
          >
            {cut.name}
          </h3>
          <p className="text-xs leading-relaxed mb-3" style={{ color: "#555" }}>
            {cut.desc}
          </p>
          <span
            className="inline-block text-xs font-semibold px-3 py-1 rounded-full"
            style={{ background: "#d8c3a5", color: "#1b4332" }}
          >
            Call for Price
          </span>
        </div>
      </div>
    </div>
  );
}

export default function HaircutsGallery() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === "right" ? 280 : -280, behavior: "smooth" });
  };

  return (
    <section
      id="haircuts"
      className="py-20 px-6 md:px-[8%] overflow-hidden"
      style={{ background: "#f5eadc" }}
      data-ocid="haircuts.section"
    >
      {/* Title */}
      <h2
        className="text-center text-3xl md:text-5xl font-bold mb-4"
        style={{
          color: "#1b4332",
          textShadow:
            "0 1px 0 rgba(27,67,50,0.9), 0 2px 0 rgba(27,67,50,0.65), 0 4px 8px rgba(27,67,50,0.25)",
        }}
        data-parallax="0.04"
      >
        Our Signature Haircuts
      </h2>
      <p className="text-center mb-12 text-sm" style={{ color: "#6b7b6b" }}>
        Swipe or scroll to explore our most-loved styles
      </p>

      {/* Scroll controls — desktop */}
      <div className="relative">
        <button
          type="button"
          aria-label="Scroll left"
          onClick={() => scroll("left")}
          className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 items-center justify-center w-10 h-10 rounded-full shadow-lg transition-smooth hover:scale-110"
          style={{ background: "#1b4332", color: "#f5eadc" }}
          data-ocid="haircuts.scroll_left_button"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Scroll right"
          onClick={() => scroll("right")}
          className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 items-center justify-center w-10 h-10 rounded-full shadow-lg transition-smooth hover:scale-110"
          style={{ background: "#1b4332", color: "#f5eadc" }}
          data-ocid="haircuts.scroll_right_button"
        >
          ›
        </button>

        {/* Horizontal scroll row — desktop | 2-col grid — mobile */}
        <div
          ref={scrollRef}
          className="
            hidden md:flex gap-6
            overflow-x-auto pb-4
            scroll-smooth
          "
          style={{
            scrollSnapType: "x mandatory",
            WebkitOverflowScrolling: "touch",
            perspective: "1200px",
            scrollbarWidth: "none",
          }}
          data-ocid="haircuts.scroll_row"
        >
          {haircuts.map((cut, i) => (
            <div
              key={cut.name}
              style={{
                scrollSnapAlign: "start",
                flexShrink: 0,
                width: "240px",
              }}
            >
              <HaircutCard cut={cut} index={i} />
            </div>
          ))}
        </div>

        {/* Mobile 2-column grid */}
        <div
          className="grid grid-cols-2 gap-4 md:hidden"
          style={{ perspective: "1200px" }}
          data-ocid="haircuts.grid"
        >
          {haircuts.map((cut, i) => (
            <HaircutCard key={cut.name} cut={cut} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
