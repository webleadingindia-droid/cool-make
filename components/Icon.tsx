import {
  Warehouse, Snowflake, Store, Factory, Wind, AirVent, Wrench, Settings2, ClipboardCheck, CalendarCheck,
  Thermometer, SlidersHorizontal, UtensilsCrossed, Pill, Milk, Hotel, ChefHat, ShoppingCart, Truck,
  Layers, HardHat, BadgeCheck, Leaf, Headset, Cpu, ThermometerSnowflake, ShieldCheck, Phone, Mail,
  Building2, Package, Fan, Zap, Gauge, Droplets, Award, Users, Clock, Star, Home, Sprout, Banana, type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

export const ICONS: Record<string, ComponentType<LucideProps>> = {
  Warehouse, Snowflake, Store, Factory, Wind, AirVent, Wrench, Settings2, ClipboardCheck, CalendarCheck,
  Thermometer, SlidersHorizontal, UtensilsCrossed, Pill, Milk, Hotel, ChefHat, ShoppingCart, Truck,
  Layers, HardHat, BadgeCheck, Leaf, Headset, Cpu, ThermometerSnowflake, ShieldCheck, Phone, Mail,
  Building2, Package, Fan, Zap, Gauge, Droplets, Award, Users, Clock, Star, Home, Sprout, Banana,
};
export const ICON_NAMES = Object.keys(ICONS);

export default function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = ICONS[name] ?? Snowflake;
  return <C aria-hidden="true" {...props} />;
}
