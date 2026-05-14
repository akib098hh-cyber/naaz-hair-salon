const contactItems = [
  {
    title: "Address",
    icon: "📍",
    content: (
      <p className="leading-relaxed text-sm" style={{ color: "#444" }}>
        2/4, Baje Shibpur Road,
        <br />
        Shibpur, Howrah 711102,
        <br />
        Kolkata, India
      </p>
    ),
  },
  {
    title: "Phone",
    icon: "📞",
    content: (
      <a
        href="tel:+919831989948"
        className="text-sm font-semibold hover:underline"
        style={{ color: "#1b4332" }}
      >
        +91 98319 89948
      </a>
    ),
  },
  {
    title: "Email",
    icon: "✉️",
    content: (
      <a
        href="mailto:mdziauddin621@gmail.com"
        className="text-sm font-semibold break-all hover:underline"
        style={{ color: "#1b4332" }}
      >
        mdziauddin621@gmail.com
      </a>
    ),
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 px-6 md:px-[8%]"
      style={{ background: "#f5eadc" }}
      data-ocid="contact.section"
    >
      <h2
        className="text-center text-3xl md:text-5xl font-bold mb-14"
        style={{
          color: "#1b4332",
          textShadow:
            "0 1px 0 rgba(27,67,50,0.9), 0 2px 0 rgba(27,67,50,0.7), 0 3px 0 rgba(27,67,50,0.5), 0 4px 8px rgba(27,67,50,0.3), 0 8px 20px rgba(27,67,50,0.18)",
        }}
        data-parallax="0.03"
      >
        Contact Us
      </h2>

      <div
        className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto"
        data-ocid="contact.list"
      >
        {contactItems.map((item, i) => (
          <div
            key={item.title}
            className="rounded-2xl p-8 text-center transition-smooth hover:-translate-y-2"
            style={{
              background: "white",
              boxShadow:
                "0 4px 0 rgba(27,67,50,0.12), 0 8px 0 rgba(27,67,50,0.07), 0 12px 30px rgba(27,67,50,0.15), 0 24px 50px rgba(27,67,50,0.08)",
            }}
            data-ocid={`contact.item.${i + 1}`}
          >
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="font-bold text-lg mb-3" style={{ color: "#1b4332" }}>
              {item.title}
            </h3>
            {item.content}
          </div>
        ))}
      </div>
    </section>
  );
}
