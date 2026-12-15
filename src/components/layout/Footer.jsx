export function Footer({ name, location, year = 2026 }) {
  return (
    <footer className="stagger-section pb-6 pt-2 text-center text-[13px] font-medium text-[var(--muted)] md:col-span-6" style={{ animationDelay: "210ms" }}>
      <p>
        © {year} {name}
        {location ? ` · ${location}` : ""}
      </p>
    </footer>
  );
}
