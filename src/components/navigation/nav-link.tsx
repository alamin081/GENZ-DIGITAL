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
      data-active={isActive ? "true" : "false"}
      className={cn(
        "genz-nav-link relative inline-flex items-center whitespace-nowrap rounded-full px-3 py-1.5 text-[14px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#82977E] xl:px-3.5 xl:text-[15px]",
        className,
      )}
    >
      <span>{children}</span>
      {isActive ? (
        <span
          aria-hidden="true"
          className="genz-nav-indicator absolute right-3 bottom-0.5 left-3 h-[1.5px] rounded-full"
        />
      ) : null}
    </Link>
  );
}
