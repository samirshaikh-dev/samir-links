import Image from "next/image";

export function ProfileHeader({ profile }) {
  return (
    <header className="stagger-section flex flex-col justify-center px-1 py-2 md:col-span-6">
      <div className="flex items-center gap-4">
        {profile.avatarUrl ? (
          <Image
            src={profile.avatarUrl}
            alt={profile.name}
            width={72}
            height={72}
            priority
            className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-[var(--line-hover)] shadow-[0_8px_24px_rgba(15,2,5,0.45)] sm:h-[72px] sm:w-[72px]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[var(--line-hover)] bg-gradient-to-br from-[#5a0f1b] via-[#3d0912] to-[#26070d] text-[22px] font-bold tracking-[-0.03em] text-[var(--accent-hover)] shadow-[0_8px_24px_rgba(15,2,5,0.45),inset_0_1px_0_rgba(255,224,150,0.28)] sm:h-[72px] sm:w-[72px] sm:text-[24px]"
          >
            {profile.initials || "SS"}
          </div>
        )}

        <div className="min-w-0">
          <h1 className="text-[24px] font-bold leading-tight tracking-[-0.02em] text-[var(--ink)] sm:text-[28px]">
            {profile.name}
          </h1>
          <p className="mt-1 text-[14px] font-medium text-[var(--muted)] sm:text-[15px]">
            {profile.title}
          </p>
        </div>
      </div>

      {profile.valueProposition ? (
        <p className="mt-4 max-w-[46ch] text-[19px] font-semibold leading-[1.35] tracking-[-0.01em] text-[var(--ink)] sm:text-[21px]">
          {profile.valueProposition}
        </p>
      ) : null}

      {profile.proofPoint ? (
        <p className="mt-2 text-[14px] font-medium leading-relaxed text-[var(--muted)]">
          {profile.proofPoint}
        </p>
      ) : null}
    </header>
  );
}
