export function AvailabilityBadge({ label }) {
  if (!label) return null;

  return (
    <div className="inline-flex items-center gap-2 rounded-full bg-[var(--success-soft)] px-3 py-1 text-[13px] font-medium text-[#15803d]">
      <span
        className="availability-dot h-2 w-2 rounded-full bg-[var(--success)]"
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}
