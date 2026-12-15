export function Footer({ name, year = 2026 }) {
  return (
    <footer className="pb-16 pt-1 text-center text-[13px] text-[var(--muted)] md:col-span-6 md:pb-4">
      <p>
        © {year} {name}
      </p>
    </footer>
  );
}
