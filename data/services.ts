import { servicesA } from "./services-a";
import { servicesB } from "./services-b";
import { servicesAddon } from "./services-addon";
import type { Service } from "./service-types";
export type { Service };
export const services: Service[] = [...servicesA, ...servicesB, ...servicesAddon];
export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const processSteps = [
  { t: "Requirement discussion", d: "We listen to your needs, products, space and goals." },
  { t: "Site assessment & planning", d: "We review the site and discuss a suitable technical approach." },
  { t: "Installation & commissioning", d: "Work is carried out and the system is tested before handover." },
  { t: "Support & maintenance", d: "Servicing and AMC options keep the system performing." },
];
