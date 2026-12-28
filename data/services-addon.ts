import type { Service } from "./service-types";

export const servicesAddon: Service[] = [
  {
    slug: "prefabricated-houses", title: "Prefabricated Houses", icon: "Home", image: "/images/custom.jpg",
    short: "Insulated prefabricated houses, site offices and cabins built with PUF sandwich panels for faster installation.",
    metaTitle: "Prefabricated Houses & PUF Panel Cabins | COLD MAKE",
    metaDescription: "Insulated prefabricated houses, site offices and portable cabins using PUF sandwich panels. Discuss size, layout and insulation with COLD MAKE.",
    intro: [
      "A prefabricated house is made from factory-made components that are assembled at site. Using PUF sandwich panels (a rigid polyurethane foam core between two coated steel sheets), walls and roof get insulation and finish in one piece.",
      "COLD MAKE can discuss prefab houses, site offices, security cabins and utility rooms around your plot, usage and budget. Factory-made panels generally reduce on-site work compared with conventional masonry."
    ],
    offerings: ["PUF panel wall and roof construction", "Prefab houses and farmhouses", "Site offices and portable cabins", "Security cabins and utility rooms", "Doors, windows and electrical provisions", "Air conditioning planning for insulated rooms"],
    applications: ["Farmhouses", "Construction sites", "Factories and warehouses", "Staff accommodation", "Temporary offices"],
    planning: ["Size, layout and number of rooms", "Panel thickness for your climate", "Foundation and site access", "Local building approvals that may apply"],
    benefits: [
      { t: "Faster installation", d: "Components arrive ready to assemble." },
      { t: "Thermal insulation", d: "PUF core reduces heat transfer through walls and roof." },
      { t: "Lightweight", d: "Puts less load on the base than brick construction." },
      { t: "Flexible layouts", d: "Sizes and openings can be planned to suit the use." }
    ],
    faqs: [
      { q: "Which material is used in prefabricated houses?", a: "Commonly a steel structure with PUF sandwich panels. The final specification depends on the design and use." },
      { q: "How much does a prefab house cost in India?", a: "Cost depends on area, panel thickness, structure, fittings and transport. Share your requirement for a quotation." },
      { q: "Is approval needed to install one?", a: "Rules vary by location and land type, so please check with your local authority." }
    ]
  },
  {
    slug: "mushroom-cultivation-chambers", title: "Mushroom Cultivation Chambers", icon: "Sprout", image: "/images/cold-room.jpg",
    short: "Climate-controlled growing rooms with temperature, humidity and fresh-air control for mushroom farming.",
    metaTitle: "Mushroom Cultivation Chamber & Growing Room Setup | COLD MAKE",
    metaDescription: "Climate-controlled mushroom growing rooms for button, oyster and milky mushroom with insulated panels, cooling, humidity and ventilation control.",
    intro: [
      "Mushrooms are sensitive to temperature, humidity and carbon dioxide. A controlled cultivation chamber helps growers plan production beyond the natural season.",
      "Needs differ by variety and growth stage. White button mushroom typically needs about 22–25°C during spawn run and about 14–18°C during fruiting, with high humidity. Oyster mushroom suits moderate temperatures of roughly 20–30°C, while milky mushroom prefers warm conditions. Your spawn supplier's guidance should set the final values."
    ],
    offerings: ["Insulated PUF panel growing rooms", "Cooling and heating as required", "Humidification system", "Fresh-air ventilation and CO₂ control", "Air circulation design", "Temperature and humidity controllers"],
    applications: ["Button mushroom farms", "Oyster mushroom units", "Milky mushroom units", "Spawn run rooms", "Agri-entrepreneurs and FPOs"],
    planning: ["Mushroom variety and growth stages", "Compost or bag quantity per batch", "Local summer and winter conditions", "Power and water availability"],
    benefits: [
      { t: "Season-independent planning", d: "Controlled rooms reduce dependence on outside weather." },
      { t: "Consistent conditions", d: "Stable climate supports more uniform crops." },
      { t: "Better hygiene", d: "Washable insulated panels are easier to clean." },
      { t: "Scalable", d: "Rooms can be added as production grows." }
    ],
    faqs: [
      { q: "What humidity does a mushroom room need?", a: "Usually high, often around 80–90% relative humidity, but it varies by variety and stage." },
      { q: "Why is ventilation important?", a: "Mushrooms release CO₂. Too much of it during fruiting can affect the shape and growth of the crop." },
      { q: "Can mushrooms be grown all year?", a: "With a properly designed controlled room, year-round cultivation can be planned." }
    ]
  },
  {
    slug: "banana-ripening-chambers", title: "Banana Ripening Chambers", icon: "Banana", image: "/images/cold-storage.jpg",
    short: "Ethylene-based ripening chambers with temperature, humidity and CO₂ control for uniform ripening.",
    metaTitle: "Banana Ripening Chamber Setup & Installation | COLD MAKE",
    metaDescription: "Banana ripening chamber with ethylene, temperature, humidity and CO₂ control for uniform, safer ripening. Enquire with COLD MAKE.",
    intro: [
      "A banana ripening chamber is an insulated, airtight room where green bananas are ripened under controlled temperature, humidity and ethylene, giving more even colour and predictable supply.",
      "FSSAI guidance permits ethylene gas up to 100 ppm and calcium carbide is prohibited for ripening fruit. Bananas are typically ripened at about 15–18°C and 90–95% relative humidity, with ethylene exposure of 24–48 hours."
    ],
    offerings: ["Airtight insulated chambers", "Refrigeration and air circulation system", "Humidity control", "Ethylene dosing provision", "CO₂ venting system", "Control panel and monitoring"],
    applications: ["Fruit wholesalers", "Mandi traders", "Retail supply chains", "Farmer producer organisations", "Mango, papaya and tomato ripening"],
    planning: ["Capacity per batch in tonnes", "Number of chambers for daily supply", "Crate stacking and airflow", "Power supply and site layout"],
    benefits: [
      { t: "Uniform ripening", d: "Even airflow helps fruit ripen together." },
      { t: "Safer method", d: "Controlled ethylene instead of banned calcium carbide." },
      { t: "Less wastage", d: "Controlled conditions help reduce spoilage." },
      { t: "Planned sales", d: "Ripening can be scheduled around demand." }
    ],
    faqs: [
      { q: "How long does banana ripening take?", a: "Ethylene exposure is typically 24–48 hours. Time to sale depends on fruit maturity and the colour stage you need." },
      { q: "What CO₂ level should be maintained?", a: "FSSAI guidance advises keeping it below 5000 ppm, so ventilation is essential." },
      { q: "Can other fruits be ripened?", a: "Yes, such as mango and papaya, with their own temperature settings." }
    ]
  },
  {
    slug: "curd-incubation", title: "Curd Incubation Rooms", icon: "Milk", image: "/images/equipment.jpg",
    short: "Curd (dahi) incubation rooms with uniform temperature for consistent setting in dairy units.",
    metaTitle: "Curd Incubation Room for Dairy & Dahi Plants | COLD MAKE",
    metaDescription: "Curd incubation rooms with uniform temperature control for consistent dahi setting, planned with blast cooling and cold storage for dairies.",
    intro: [
      "Curd sets through bacterial fermentation, so uneven temperature can mean under-set or sour batches. An incubation room holds filled cups and containers at a steady temperature.",
      "Dahi is commonly incubated at around 42°C for 4–6 hours until the target acidity is reached, then cooled quickly and stored at about 4–5°C. Settings depend on your culture and recipe."
    ],
    offerings: ["Insulated incubation rooms", "Heating with uniform air circulation", "Temperature controller and timer", "Trolley-friendly layout", "Blast cooling room integration", "Cold storage for finished product"],
    applications: ["Dairy plants", "Curd and yogurt brands", "Sweet shops", "Cloud and central kitchens", "Milk cooperatives"],
    planning: ["Batch size in litres and cup size", "Batches per day", "Culture temperature and setting time", "Product movement to cooling"],
    benefits: [
      { t: "Consistent texture", d: "Even heat supports uniform setting." },
      { t: "Controlled acidity", d: "Timely transfer to cooling limits over-souring." },
      { t: "Hygienic", d: "Panel surfaces are easy to clean." },
      { t: "Higher throughput", d: "Planned batches improve daily output." }
    ],
    faqs: [
      { q: "What temperature is used for curd incubation?", a: "Around 42°C is common, though some cultures need a different setting." },
      { q: "Why cool curd immediately after setting?", a: "Fermentation continues while warm and makes curd sour." },
      { q: "What capacity can be planned?", a: "The room is sized on your litres per batch, packaging and trolleys." }
    ]
  },
  {
    slug: "blast-chiller", title: "Blast Chiller", icon: "ThermometerSnowflake", image: "/images/chillers.jpg",
    short: "Blast chillers that cool cooked food and dairy products rapidly to safe storage temperatures.",
    metaTitle: "Blast Chiller for Food, Dairy & Commercial Kitchens | COLD MAKE",
    metaDescription: "Blast chiller solutions for rapid cooling of cooked food, sweets and dairy products to support food safety, quality and shelf life.",
    intro: [
      "A blast chiller uses fast-moving cold air to pull heat from food much quicker than an ordinary cold room or refrigerator. This limits the time food spends in temperatures where bacteria multiply.",
      "A widely used benchmark for cooked food is cooling from 70°C to 3°C within 90 minutes. Actual time depends on the food, tray depth and load."
    ],
    offerings: ["Reach-in and room-type blast chillers", "Trolley and tray based layouts", "Refrigeration system sizing", "Core temperature probe options", "Installation and commissioning", "Maintenance support"],
    applications: ["Hotels and caterers", "Central kitchens", "Curd and dairy units", "Sweet and bakery makers", "Ready-to-eat food processors"],
    planning: ["Product type and kg per cycle", "Starting and target temperature", "Required cooling time", "Power supply and heat rejection space"],
    benefits: [
      { t: "Food safety", d: "Rapid cooling supports HACCP-based practices." },
      { t: "Better quality", d: "Helps retain texture and freshness." },
      { t: "Longer usable life", d: "Slows microbial growth after cooking." },
      { t: "Production planning", d: "Cook in advance and store safely." }
    ],
    faqs: [
      { q: "Blast chiller vs blast freezer?", a: "A chiller brings food to about 3°C for short-term storage; a freezer takes it to about −18°C for long-term storage." },
      { q: "Can a normal cold room do the same job?", a: "A cold room is designed to hold temperature, not to cool hot food quickly." },
      { q: "How is capacity decided?", a: "By the weight cooled per cycle, product thickness and target time." }
    ]
  },
  {
    slug: "plc-programmable-logic-controller", title: "PLC (Programmable Logic Controller) Automation", icon: "Cpu", image: "/images/industrial.jpg",
    short: "PLC panels and HMI based automation for refrigeration, cold storage and process equipment.",
    metaTitle: "PLC Automation for Refrigeration & Cold Storage | COLD MAKE",
    metaDescription: "PLC control panels, programming and HMI for automating compressors, temperature, humidity and alarms in cold storage and industrial systems.",
    intro: [
      "A Programmable Logic Controller (PLC) is an industrial computer that reads signals from sensors and switches outputs such as compressors, fans, valves and heaters according to a program.",
      "In cooling plants, PLC automation brings temperature, defrost, sequencing and alarms into one control system, with an HMI touchscreen for operators. COLD MAKE can discuss new panels or upgrades to existing controls."
    ],
    offerings: ["PLC control panel design", "PLC programming and HMI screens", "Compressor and pump sequencing", "Temperature and humidity control", "Alarms and data logging", "Retrofit and troubleshooting"],
    applications: ["Cold storages", "Ripening and mushroom chambers", "Chiller plants", "Dairy and food processing", "Manufacturing lines"],
    planning: ["List of equipment and sensors", "Input and output count", "Remote monitoring needs", "Existing wiring and panel condition"],
    benefits: [
      { t: "Less manual work", d: "Routine switching happens automatically." },
      { t: "Consistency", d: "Set points are followed reliably." },
      { t: "Faster fault finding", d: "Alarms show where to look." },
      { t: "Energy management", d: "Smart sequencing can reduce unnecessary running." }
    ],
    faqs: [
      { q: "PLC vs ordinary temperature controller?", a: "A temperature controller handles a limited task; a PLC can coordinate many devices with custom logic." },
      { q: "Can an old system be automated?", a: "Often yes, after checking the equipment, wiring and sensors." },
      { q: "Is remote monitoring possible?", a: "It can be added with suitable communication hardware and internet access." }
    ]
  }
];
