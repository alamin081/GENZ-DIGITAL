import {
  Building,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import type { IndustryIconName } from "@/types";

const industryIconRegistry: Record<IndustryIconName, LucideIcon> = {
  "building-2": Building2,
  factory: Factory,
  "heart-pulse": HeartPulse,
  "graduation-cap": GraduationCap,
  "shopping-bag": ShoppingBag,
  landmark: Landmark,
  building: Building,
  layers: Layers,
};

export interface IndustryIconProps {
  readonly name: IndustryIconName;
  readonly className?: string;
}

export function IndustryIcon({ name, className }: IndustryIconProps) {
  const Icon = industryIconRegistry[name];
  return <Icon className={className} aria-hidden="true" />;
}
