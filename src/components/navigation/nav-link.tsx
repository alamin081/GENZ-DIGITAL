"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface NavLinkProps {
  readonly href: string;
  readonly children: ReactNode;
  readonly className?: string;
  readonly exact?: boolean;
  readonly onClick?: () => void;
}

export function NavLink({
  href,
  children,
  className,
  exact = false,
  onClick,
}: NavLinkProps) {
  const pathname = usePathname();
  const isActive =
    exact || href === "/"
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "text-nav-item relative inline-flex items-center whitespace-nowrap rounded-md px-3 py-2 transition-enterprise focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isActive
          ? "text-foreground"
          : "text-foreground/80 hover:bg-black/[0.04] hover:text-foreground",
        className,
      )}
    >
      {children}
      {isActive ? (
        <span
          aria-hidden="true"
          className="absolute inset-x-2.5 -bottom-px h-0.5 rounded-full bg-brand-deep"
        />
      ) : null}
    </Link>
  );
}
