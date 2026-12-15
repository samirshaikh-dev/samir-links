import Image from "next/image";
import { AvailabilityBadge } from "./AvailabilityBadge";

export function ProfileHeader({ profile }) {
  return (
    <header className="stagger-section flex flex-col items-center text-center">
      <div className="mb-4 rounded-full bg-[var(--surface)] p-1 shadow-[var(--shadow-card)] ring-1 ring-[var(--line)]">
        <Image
          src={profile.avatar}
          alt={profile.avatarAlt || profile.name}
          width={88}
          height={88}
          priority
          className="h-[88px] w-[88px] rounded-full object-cover"
        />
      </div>

      <h1 className="text-[27px] font-[650] leading-tight tracking-[-0.02em] text-[var(--ink)]">
        {profile.name}
      </h1>

      <p className="mt-1.5 text-[15px] font-medium text-[var(--muted)]">
        {profile.title}
      </p>

      {profile.availability?.enabled ? (
        <div className="mt-3">
          <AvailabilityBadge label={profile.availability.label} />
        </div>
      ) : null}

      {profile.valueProposition ? (
        <p className="mt-4 max-w-[38ch] text-[15px] leading-[1.55] text-[var(--ink)]">
          {profile.valueProposition}
        </p>
      ) : null}

      {profile.proofLine ? (
        <p className="mt-1.5 text-[13px] font-medium text-[var(--muted)]">
          {profile.proofLine}
        </p>
      ) : null}
    </header>
  );
}
