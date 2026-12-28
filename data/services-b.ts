import type { Service } from "./service-types";
export const servicesB: Service[] = [
  {
    slug: "ac-repair-maintenance", title: "Air Conditioning Repair & Maintenance", icon: "Wrench", image: "/images/ac-repair.jpg",
    short: "Fault diagnosis, repair and routine servicing to keep air conditioning systems running efficiently.",
    metaTitle: "AC Repair & Maintenance Services for Commercial Air Conditioners – COLD MAKE",
    metaDescription: "AC repair and maintenance by COLD MAKE: fault diagnosis, gas and leak checks, cleaning, servicing and preventive maintenance for commercial air conditioning systems.",
    intro: [
      "Air conditioners work hard, especially in commercial settings where they run for long hours. Dust, worn parts, refrigerant leaks and electrical faults gradually reduce cooling and increase power consumption. COLD MAKE provides air conditioning repair and maintenance to restore performance and help prevent avoidable breakdowns.",
      "Our approach is to diagnose the root cause rather than treat symptoms. We inspect the system, explain what we find, and discuss the repair or servicing needed. Regular preventive servicing is usually more economical than emergency repair, and it helps keep your space comfortable without interruption."
    ],
    offerings: ["Fault diagnosis and repair", "Refrigerant leak checks and recharge", "Indoor and outdoor unit cleaning", "Electrical and control checks", "Drain line and filter servicing", "Scheduled preventive maintenance visits"],
    applications: ["Offices and commercial buildings", "Retail stores and showrooms", "Hotels and restaurants", "Clinics and laboratories", "Server and equipment rooms"],
    planning: ["Type and age of the air conditioning system", "Symptoms such as poor cooling, noise or water leakage", "Usage hours and criticality of the space", "Past service and repair history"],
    benefits: [
      { t: "Root-cause diagnosis", d: "We aim to identify why a problem occurs, not just patch it." },
      { t: "Preventive focus", d: "Routine servicing helps reduce the chance of sudden failures." },
      { t: "Efficiency", d: "Clean, well-maintained units tend to run more efficiently." },
      { t: "Flexible plans", d: "One-time service or recurring visits through an AMC." }
    ],
    faqs: [
      { q: "How often should commercial AC be serviced?", a: "It depends on usage and the environment. Systems in dusty or heavy-use spaces generally need more frequent servicing. We can suggest a schedule after inspection." },
      { q: "My AC is not cooling properly. What could be wrong?", a: "Common causes include dirty filters or coils, low refrigerant, or electrical or compressor issues. A technical inspection is needed to confirm." },
      { q: "Can servicing be scheduled regularly?", a: "Yes, through an Annual Maintenance Contract." }
    ]
  },
  {
    slug: "refrigeration-equipment-installation", title: "Refrigeration Equipment Installation", icon: "Settings2", image: "/images/equipment.jpg",
    short: "Installation and commissioning of compressors, condensing units, evaporators and related equipment.",
    metaTitle: "Refrigeration Equipment Installation & Commissioning – COLD MAKE",
    metaDescription: "Installation and commissioning of refrigeration equipment including compressors, condensing units, evaporators, piping and controls by COLD MAKE technical teams.",
    intro: [
      "Even the best refrigeration equipment will underperform if it is installed poorly. Correct mounting, piping, evacuation, charging and commissioning are what turn a set of components into a reliable refrigeration system. COLD MAKE handles the installation and commissioning of refrigeration equipment with attention to these technical details.",
      "Whether you are adding a condensing unit to an existing cold room, installing a new refrigeration rack or replacing worn equipment, we work through the layout, services and safety requirements with you. The goal is a clean, serviceable installation that is easy to maintain over its working life."
    ],
    offerings: ["Compressor and condensing unit installation", "Evaporator and air-cooler installation", "Refrigerant piping, insulation and supports", "Leak testing, evacuation and charging", "Electrical panel and control connection", "Commissioning and operating checks"],
    applications: ["New cold rooms and storage facilities", "Equipment replacement and upgrades", "Commercial kitchens and stores", "Process cooling installations", "Expansion of existing refrigeration systems"],
    planning: ["Equipment location, ventilation and access", "Piping routes and lengths", "Power supply and protection", "Space for future servicing"],
    benefits: [
      { t: "Technical care", d: "Piping, testing and charging are handled with attention to detail." },
      { t: "Serviceable layout", d: "Equipment is positioned so technicians can reach it." },
      { t: "Commissioned and checked", d: "Operation is verified before handover." },
      { t: "Works with new or existing systems", d: "Installation, replacement or expansion." }
    ],
    faqs: [
      { q: "Can you replace a failed compressor or condensing unit?", a: "Yes. We assess the system and discuss repair or replacement options." },
      { q: "Do you supply the equipment as well?", a: "We can discuss equipment selection together with installation. Please share your requirement for a recommendation." },
      { q: "Is leak testing included?", a: "Leak testing and evacuation are standard parts of a careful refrigeration installation." }
    ]
  },
  {
    slug: "refrigeration-system-maintenance", title: "Refrigeration System Maintenance", icon: "ClipboardCheck", image: "/images/maintenance.jpg",
    short: "Preventive and corrective maintenance to help minimise breakdowns and support consistent performance.",
    metaTitle: "Refrigeration System Maintenance & Repair – COLD MAKE",
    metaDescription: "Preventive and corrective refrigeration maintenance for cold rooms, cold storage and commercial systems: inspections, repairs, cleaning and performance checks by COLD MAKE.",
    intro: [
      "Refrigeration failures rarely happen without warning. Gradual signs such as longer run times, ice build-up, unusual noise or temperature drift often appear first. Regular maintenance catches these early, protecting your stored products and avoiding emergency repair. COLD MAKE provides preventive and corrective maintenance for refrigeration systems across commercial and industrial settings.",
      "A maintenance visit goes beyond a quick look. We check operating conditions, inspect components, clean coils, review controls and discuss any concerns with you. Where repairs are needed, we explain the problem and the recommended action, so you can make informed decisions about your equipment."
    ],
    offerings: ["Routine inspection and performance checks", "Condenser and evaporator coil cleaning", "Refrigerant level and leak checks", "Electrical, controller and sensor checks", "Defrost system and door seal checks", "Breakdown repair support"],
    applications: ["Cold rooms and freezer rooms", "Cold storage warehouses", "Commercial kitchens and supermarkets", "Process cooling plants", "Pharmaceutical and dairy storage"],
    planning: ["Age and condition of the equipment", "Criticality of stored products", "Operating environment and usage", "Service history and known issues"],
    benefits: [
      { t: "Early problem detection", d: "Regular checks help identify issues before they escalate." },
      { t: "Protects stored goods", d: "Stable operation helps keep products within temperature." },
      { t: "Longer equipment life", d: "Clean, well-maintained components tend to last longer." },
      { t: "Clear communication", d: "You are told what was found and what is recommended." }
    ],
    faqs: [
      { q: "What is the difference between preventive and corrective maintenance?", a: "Preventive maintenance is scheduled servicing to avoid failures, while corrective maintenance is repair after something has gone wrong." },
      { q: "Can you service equipment installed by someone else?", a: "Yes. We can inspect and discuss maintenance for existing refrigeration systems." },
      { q: "Do you offer emergency support?", a: "Please call us with your situation and we will do our best to respond. Priority support can be discussed under an AMC." }
    ]
  },
  {
    slug: "annual-maintenance-contracts", title: "Annual Maintenance Contracts (AMC)", icon: "CalendarCheck", image: "/images/amc.jpg",
    short: "Scheduled maintenance plans for your cooling and refrigeration equipment, structured around your requirements.",
    metaTitle: "Annual Maintenance Contracts (AMC) for Refrigeration & AC – COLD MAKE",
    metaDescription: "Annual Maintenance Contracts (AMC) for refrigeration, cold storage and air conditioning. Scheduled servicing plans from COLD MAKE tailored to your equipment.",
    intro: [
      "An Annual Maintenance Contract (AMC) gives your cooling and refrigeration equipment regular, planned attention throughout the year. Instead of reacting to breakdowns, you agree a service schedule in advance, which makes maintenance costs easier to plan and helps keep equipment in good working order.",
      "COLD MAKE structures AMC discussions around your equipment, usage and expectations. The scope, visit frequency and coverage are agreed in writing, so both sides know exactly what to expect. AMC can apply to cold rooms, cold storage, commercial refrigeration and air conditioning systems."
    ],
    offerings: ["Scheduled preventive maintenance visits", "Inspection and performance reports as agreed", "Cleaning and routine parts checks", "Defined scope for repairs and parts, as agreed", "Support channel for breakdown calls", "Contracts tailored to equipment type and quantity"],
    applications: ["Cold storage and cold rooms", "Commercial refrigeration in hotels and restaurants", "Supermarkets and retail chains", "Offices and commercial AC systems", "Industrial and process cooling equipment"],
    planning: ["Number and type of equipment covered", "Visit frequency and response expectations", "Scope of labor and parts coverage", "Contract duration and renewal"],
    benefits: [
      { t: "Planned servicing", d: "Visits are scheduled so maintenance is not forgotten." },
      { t: "Predictable budgeting", d: "A defined scope makes costs easier to plan." },
      { t: "Fewer surprises", d: "Regular checks help reduce unexpected failures." },
      { t: "Clear terms", d: "Scope and responsibilities are agreed in writing." }
    ],
    faqs: [
      { q: "What does an AMC usually include?", a: "The scope is agreed per contract, typically covering scheduled inspections and servicing, with repair and parts terms defined in the agreement." },
      { q: "Can an AMC cover equipment I did not buy from you?", a: "Yes, after an initial inspection of the equipment." },
      { q: "How do I get an AMC quotation?", a: "Share your equipment details through our contact page, WhatsApp or phone, and we will discuss the right plan." }
    ]
  },
  {
    slug: "industrial-chillers", title: "Industrial Chillers & Cooling Systems", icon: "Thermometer", image: "/images/chillers.jpg",
    short: "Chiller and cooling system solutions for process cooling and large-scale air conditioning needs.",
    metaTitle: "Industrial Chillers & Cooling Systems | Installation & Service – COLD MAKE",
    metaDescription: "Industrial chiller and cooling system solutions: selection, installation, commissioning and maintenance of chillers for process cooling and large-scale air conditioning.",
    intro: [
      "Chillers remove heat from a liquid, usually water or a water-glycol mixture, which is then circulated to cool processes, machinery or entire buildings. They are central to many industrial processes and large air conditioning installations. COLD MAKE supports businesses with industrial chiller and cooling system solutions, from selection to installation and long-term maintenance.",
      "Choosing a chiller means balancing capacity, temperature requirement, space, power and water availability. We discuss these with you, along with piping, pumps, controls and heat rejection, so the complete system works together. After installation, regular maintenance keeps the chiller efficient and reliable."
    ],
    offerings: ["Chiller system selection discussions", "Installation of chillers, pumps and piping", "Chilled water circuit and control setup", "Commissioning and performance verification", "Preventive maintenance and servicing", "Repair and retrofit support"],
    applications: ["Plastics, packaging and manufacturing", "Food, beverage and dairy processing", "Pharmaceutical and chemical plants", "Large commercial air conditioning systems", "Hospitals and data-heavy facilities"],
    planning: ["Cooling capacity and required temperature", "Air-cooled or water-cooled arrangement", "Space, power and water availability", "Redundancy and continuity needs"],
    benefits: [
      { t: "Complete-system view", d: "Chiller, piping, pumps and controls are considered together." },
      { t: "Process-appropriate", d: "Selection is driven by your temperature and load requirement." },
      { t: "Maintenance planning", d: "Service schedules help keep chillers running efficiently." },
      { t: "Retrofit options", d: "Existing chiller systems can be reviewed for repair or upgrade." }
    ],
    faqs: [
      { q: "What is the difference between air-cooled and water-cooled chillers?", a: "Air-cooled chillers reject heat to the air and need less supporting infrastructure, while water-cooled chillers use a cooling tower or similar and are common for larger loads. The right choice depends on your site." },
      { q: "Can you maintain existing chillers?", a: "Yes. We can inspect and discuss maintenance for chillers already in operation." },
      { q: "What do I need to share for a chiller recommendation?", a: "Cooling load or process details, required temperature, operating hours and site utilities help us suggest a suitable approach." }
    ]
  },
  {
    slug: "customized-refrigeration-solutions", title: "Customized Refrigeration Solutions", icon: "SlidersHorizontal", image: "/images/custom.jpg",
    short: "Custom-engineered refrigeration setups for applications that standard equipment does not fit.",
    metaTitle: "Customized Refrigeration Solutions for Special Applications – COLD MAKE",
    metaDescription: "Customized refrigeration solutions from COLD MAKE for applications standard equipment cannot meet: tailored design discussion, installation and ongoing support.",
    intro: [
      "Not every cooling requirement fits a standard product. Unusual temperature ranges, tight spaces, special products or demanding operating conditions often call for a customized approach. COLD MAKE works with you to understand these needs and discuss refrigeration solutions designed around them.",
      "Customization begins with a conversation: what you are cooling, why it matters, how your operation runs and what limits you face. From there we discuss practical options, covering equipment, layout, controls and maintenance, and refine them with you until the solution suits your application."
    ],
    offerings: ["Requirement study and technical discussion", "Custom cold rooms and temperature zones", "Special layouts for constrained spaces", "Combined cooling and storage arrangements", "Custom control and monitoring setups", "Installation, commissioning and support"],
    applications: ["Unusual storage dimensions or layouts", "Multi-temperature facilities", "Specialty food and beverage storage", "Laboratory and pharmaceutical cooling", "Expansion of existing systems"],
    planning: ["Exact temperature, humidity and airflow needs", "Product handling and workflow", "Space, structural and power limits", "Future expansion and maintenance access"],
    benefits: [
      { t: "Designed around you", d: "Your application drives the solution, not the other way round." },
      { t: "Practical engineering", d: "Options are discussed with installation and maintenance in mind." },
      { t: "Flexible scope", d: "From a single custom room to multi-zone facilities." },
      { t: "Direct communication", d: "You discuss your requirement directly with the technical team." }
    ],
    faqs: [
      { q: "What makes a solution 'customized'?", a: "It is planned around your specific product, space and operation rather than chosen from a fixed standard configuration." },
      { q: "How do I start?", a: "Send us your requirement using the contact form, WhatsApp or phone. We will discuss the details and next steps." },
      { q: "Can customized systems be maintained later?", a: "Yes. We can discuss maintenance or an AMC for the installed system." }
    ]
  }
];
