import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { label: "Services", href: "#services" },
  { label: "Haircuts", href: "#haircuts" },
  { label: "Booking", href: "#booking" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-[8%] py-4"
      style={{
        background: "rgba(27,67,50,0.9)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
      }}
      data-ocid="navbar"
    >
      <h1
        className="text-lg md:text-2xl font-bold tracking-wide"
        style={{ color: "#f5eadc" }}
      >
        NAAZ HAIR PROFESSIONAL SALOON
      </h1>

      {/* Desktop links */}
      <ul className="hidden md:flex gap-8 list-none">
        {links.map((link) => (
          <li key={link.href}>
            <button
              type="button"
              onClick={() => handleNavClick(link.href)}
              className="text-white hover:text-[#d8c3a5] font-medium text-sm transition-colors duration-200"
              data-ocid={`navbar.${link.label.toLowerCase()}_link`}
            >
              {link.label}
            </button>
          </li>
        ))}
      </ul>

      {/* Mobile hamburger */}
      <button
        type="button"
        className="md:hidden text-white p-1"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close menu" : "Open menu"}
        data-ocid="navbar.hamburger_button"
      >
        {open ? <X size={26} /> : <Menu size={26} />}
      </button>

      {/* Mobile dropdown */}
      {open && (
        <div
          className="absolute top-full left-0 w-full md:hidden flex flex-col"
          style={{
            background: "rgba(27,67,50,0.97)",
            backdropFilter: "blur(10px)",
          }}
          data-ocid="navbar.mobile_menu"
        >
          {links.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleNavClick(link.href)}
              className="w-full text-left text-white hover:text-[#d8c3a5] px-8 py-4 font-medium text-base border-b border-white/10 transition-colors duration-200"
              data-ocid={`navbar.mobile_${link.label.toLowerCase()}_link`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
