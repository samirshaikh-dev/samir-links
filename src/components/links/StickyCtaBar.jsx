"use client";

import { useEffect, useState } from "react";
import { SiteIcon } from "@/lib/icons";
import { getLinkProps } from "@/lib/links";

export function StickyCtaBar({ cta }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!cta?.enabled) return;
    const target = document.getElementById("primary-cta");
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [cta?.enabled]);

  if (!cta?.enabled || !visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--line)] bg-[var(--bg)]/95 px-5 py-3 backdrop-blur-sm md:hidden">
      <div className="mx-auto max-w-[480px]">
        <a
          {...getLinkProps(cta.url)}
          className="cta-primary flex h-12 w-full items-center justify-center gap-2 rounded-[16px] bg-[var(--accent)] px-5 text-[15px] font-semibold text-[var(--accent-ink)]"
        >
          <SiteIcon name={cta.icon} className="h-4 w-4 shrink-0" />
          <span>{cta.label}</span>
        </a>
      </div>
    </div>
  );
}
