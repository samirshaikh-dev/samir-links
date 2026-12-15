export function Footer({ name, location, year = 2026 }) {
  return (
    <footer className="pb-6 pt-2 text-center text-[13px] font-normal text-[var(--muted)]/80">
      <p>
        © {year} {name}
        {location ? ` · ${location}` : ""}
      </p>
    </footer>
  );
}
