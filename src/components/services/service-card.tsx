import Link from "next/link";
import { Check } from "lucide-react";
import {
  ActionLink,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ServiceIcon,
} from "@/components/ui";
import type { ServiceIconName, ServiceItemDetail } from "@/types";

export interface ServiceCardProps {
  readonly service: ServiceItemDetail;
  readonly divisionIcon: ServiceIconName;
  readonly showDeliverables?: boolean;
}

export function ServiceCard({
  service,
  divisionIcon,
  showDeliverables = false,
}: ServiceCardProps) {
  return (
    <Card
      variant="interactive"
      className="group flex flex-col justify-between"
    >
      <div>
        <CardHeader className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-brand-tint text-brand transition-enterprise group-hover:border-brand/30 group-hover:bg-brand group-hover:text-brand-foreground">
              <ServiceIcon name={divisionIcon} className="size-4" />
            </span>
            <Badge variant="tech">{service.focusTag}</Badge>
          </div>

          <CardTitle className="text-base leading-snug">
            <Link
              href={`/services#service-${service.slug}`}
              className="transition-enterprise hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {service.title}
            </Link>
          </CardTitle>

          <CardDescription>{service.shortSummary}</CardDescription>
        </CardHeader>

        {showDeliverables ? (
          <CardContent className="pb-4">
            <ul className="space-y-1.5 border-t border-border/70 pt-3">
              {service.deliverables.map((deliverable) => (
                <li
                  key={deliverable}
                  className="flex items-start gap-2 text-xs text-foreground/85"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 size-3.5 shrink-0 text-accent-emerald"
                  />
                  <span>{deliverable}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        ) : null}
      </div>

      <CardFooter className="border-t border-border/70 pt-4">
        <ActionLink
          href={`/services#service-${service.slug}`}
          withArrow
          size="sm"
        >
          Explore {service.title}
        </ActionLink>
      </CardFooter>
    </Card>
  );
}
