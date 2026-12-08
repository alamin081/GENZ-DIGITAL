import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ActionLink, Badge, Button, Container, Panel } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "The requested page on GENZ DIGITAL could not be found. Explore our engineering services, industries, blog, or contact our team.",
  robots: {
    index: false,
    follow: true,
  },
};

const RECOVERY_LINKS = [
  { href: "/services", label: "Explore All 6 Service Divisions" },
  { href: "/industries", label: "Browse Industries We Serve" },
  { href: "/case-studies", label: "Read Technical Case Studies" },
  { href: "/blog", label: "Visit Engineering Blog" },
  { href: "/contact", label: "Request a Free Consultation" },
] as const;

export default function NotFound() {
  return (
    <Container as="section" className="py-20 md:py-28">
      <div className="mx-auto max-w-2xl space-y-6">
        <Badge variant="outline">404 — Page Not Found</Badge>
        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          We couldn&apos;t find the page you requested.
        </h1>
        <p className="text-base leading-relaxed text-muted-foreground">
          The URL may have changed, been typed incorrectly, or been consolidated
          to a canonical page. Use the links below to continue navigating GENZ
          DIGITAL.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button asChild size="lg">
            <Link href="/">
              <ArrowLeft aria-hidden="true" />
              Return Home
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/contact">
              Contact GENZ DIGITAL
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <Panel variant="subtle" className="mt-6 space-y-3 p-6">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            Helpful Destinations
          </p>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {RECOVERY_LINKS.map((item) => (
              <li key={item.href}>
                <ActionLink href={item.href} withArrow size="sm">
                  {item.label}
                </ActionLink>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </Container>
  );
}
