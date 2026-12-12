import { Warehouse, Snowflake, Store, Factory, Wind, AirVent, Wrench, Settings2, ClipboardCheck, CalendarCheck, Thermometer, SlidersHorizontal, UtensilsCrossed, Pill, Milk, Hotel, ChefHat, ShoppingCart, Truck, type LucideProps } from "lucide-react";
import type { ComponentType } from "react";

const map: Record<string, ComponentType<LucideProps>> = {
  Warehouse, Snowflake, Store, Factory, Wind, AirVent, Wrench, Settings2, ClipboardCheck, CalendarCheck,
  Thermometer, SlidersHorizontal, UtensilsCrossed, Pill, Milk, Hotel, ChefHat, ShoppingCart, Truck,
};
export default function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = map[name] ?? Snowflake;
  return <C aria-hidden="true" {...props} />;
}
