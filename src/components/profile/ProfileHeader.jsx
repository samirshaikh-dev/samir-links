import Image from "next/image";

export function ProfileHeader({ profile }) {
  return (
    <header className="flex flex-col justify-center px-1 py-2">
      <div className="flex items-center gap-4">
        {profile.avatarUrl ? (
          <Image
            src={profile.avatarUrl}
            alt={profile.name}
            width={72}
            height={72}
            priority
            className="h-16 w-16 shrink-0 rounded-full border border-border-primary object-cover sm:h-[72px] sm:w-[72px]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-border-secondary bg-card font-mono text-[20px] font-semibold tracking-[-0.03em] text-foreground sm:h-[72px] sm:w-[72px] sm:text-[22px]"
          >
            {profile.initials || "SS"}
          </div>
        )}

        <div className="min-w-0">
          <h1 className="text-[24px] font-bold leading-tight tracking-[-0.02em] text-foreground sm:text-[28px]">
            {profile.name}
          </h1>
        </div>
      </div>

      {profile.title ? (
        <p className="mt-4 max-w-[46ch] text-[19px] font-semibold leading-[1.35] tracking-[-0.01em] text-foreground sm:text-[21px]">
          {profile.title}
        </p>
      ) : null}
    </header>
  );
}
