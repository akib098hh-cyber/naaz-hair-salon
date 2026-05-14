export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      className="text-center py-7 px-6"
      style={{ background: "#102a1f", color: "white" }}
      data-ocid="footer.section"
    >
      <p className="text-sm font-medium mb-2">
        © {year} NAAZ HAIR PROFESSIONAL SALOON | Luxury Indian Style Salon
        Website
      </p>
      <p className="text-xs opacity-60">
        Built with love using{" "}
        <a
          href={caffeineUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:opacity-90"
        >
          caffeine.ai
        </a>
      </p>
    </footer>
  );
}
