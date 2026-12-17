export function Footer({ name, location, year = 2026 }) {
  return (
    <footer className="pb-6 pt-2 text-center font-mono text-xs font-normal text-text-muted">
      <p>
        © {year} {name}
        {location ? ` · ${location}` : ""}
      </p>
    </footer>
  );
}
