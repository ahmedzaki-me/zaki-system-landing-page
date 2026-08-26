"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

type SectionLinkProps = {
  href: string;
  targetId: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
};

export function SectionLink({
  href,
  targetId,
  children,
  className,
  onClick,
}: SectionLinkProps) {
  function handleClick(e: MouseEvent<HTMLAnchorElement>) {
    onClick?.();

    const target = document.getElementById(targetId);

    if (target && window.location.hash === `#${targetId}`) {
      e.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }

  return (
    <Link href={href} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
