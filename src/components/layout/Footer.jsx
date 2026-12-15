export function Footer({ name, location, year = 2026 }) {
  return (
    <footer
      className="stagger-section pb-6 pt-2 text-center text-[13px] font-normal text-[var(--muted)]/80 md:col-span-6"
      style={{ animationDelay: "170ms" }}
    >
      <p>
        © {year} {name}
        {location ? ` · ${location}` : ""}
      </p>
    </footer>
  );
}
