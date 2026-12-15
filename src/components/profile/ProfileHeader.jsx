import { AvailabilityBadge } from "./AvailabilityBadge";

export function ProfileHeader({ profile }) {
  return (
    <header className="bento-card stagger-section flex flex-col justify-between gap-4 rounded-[20px] p-5 sm:p-6 md:col-span-4">
      {profile.availability?.enabled ? (
        <div>
          <AvailabilityBadge label={profile.availability.label} />
        </div>
      ) : null}

      <div>
        <h1 className="text-[26px] font-[650] leading-tight tracking-[-0.02em] text-[var(--ink)] sm:text-[28px]">
          {profile.name}
        </h1>
        <p className="mt-1 text-[15px] font-medium text-[var(--muted)]">
          {profile.title}
        </p>
        {profile.valueProposition ? (
          <p className="mt-3 max-w-[44ch] text-[15px] leading-[1.55] text-[var(--ink)]">
            {profile.valueProposition}
          </p>
        ) : null}
      </div>
    </header>
  );
}
