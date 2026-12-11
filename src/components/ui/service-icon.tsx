import {
  BrainCircuit,
  Code2,
  Cpu,
  Network,
  Server,
  ShieldAlert,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconName } from "@/types";

const serviceIconRegistry: Record<ServiceIconName, LucideIcon> = {
  "code-2": Code2,
  "brain-circuit": BrainCircuit,
  network: Network,
  server: Server,
  "shield-alert": ShieldAlert,
  cpu: Cpu,
};

export interface ServiceIconProps {
  readonly name: ServiceIconName;
  readonly className?: string;
}

export function ServiceIcon({ name, className }: ServiceIconProps) {
  const Icon = serviceIconRegistry[name];
  return <Icon className={className} aria-hidden="true" />;
}
