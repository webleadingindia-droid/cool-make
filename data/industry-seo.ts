// SEO content per industry. Temperature ranges are general guidance; confirm against each product.
export type IndustrySeo = { metaTitle: string; metaDescription: string; temperature: string; planning: string; faqs: { q: string; a: string }[] };
export const industrySeo: Record<string, IndustrySeo> = {
  "food-processing": {
    metaTitle: "Food Processing Refrigeration & Cold Room Solutions | COLD MAKE",
    metaDescription: "Cold rooms, blast freezers, chillers and maintenance for food processing units. Plan refrigeration around your product, batch size and schedule.",
    temperature: "Chilled ingredients are usually held at 0°C to 4°C and frozen food at -18°C or below. Blast freezers run much colder, often -30°C to -40°C, to bring product temperature down quickly and limit large ice crystals that damage texture.",
    planning: "Start with the product, the quantity per batch, its incoming temperature and the time available to cool it. These decide compressor and evaporator capacity. Also plan insulated panels, drainage, easy-to-clean surfaces and separate zones for raw and finished goods.",
    faqs: [{ q: "What is the difference between a cold room and a blast freezer?", a: "A cold room holds product that is already cold. A blast freezer removes heat rapidly from fresh or cooked food, so it needs far higher cooling capacity and airflow." }, { q: "How is cold room capacity calculated?", a: "It depends on room size, panel thickness, product load, target temperature, door openings and ambient conditions." }],
  },
  pharmaceutical: {
    metaTitle: "Pharmaceutical Cold Storage & HVAC Solutions | COLD MAKE",
    metaDescription: "Pharma cold rooms, temperature monitoring, HVAC and maintenance support for medicines, vaccines and samples that need stable storage conditions.",
    temperature: "Many vaccines and biological products are stored at 2°C to 8°C, some materials at -20°C or lower, and controlled room temperature products commonly at 20°C to 25°C. Always follow the storage condition on the product label.",
    planning: "Stability matters as much as temperature. Consider standby refrigeration units, power backup, data logging, high and low temperature alarms and temperature mapping of the room. Discuss your regulatory and documentation requirements before design.",
    faqs: [{ q: "Why is a standby unit recommended for pharma cold rooms?", a: "If one refrigeration unit fails, the standby unit can take over and reduce the risk of stock loss." }, { q: "What is temperature mapping?", a: "It records temperatures at several points in a storage area to find warm or cold spots before stock is placed there." }],
  },
  dairy: {
    metaTitle: "Dairy Refrigeration, Milk Chilling & Cold Storage | COLD MAKE",
    metaDescription: "Milk chilling, dairy cold rooms, ice cream storage and refrigeration maintenance for dairies, collection centres and milk product makers.",
    temperature: "Raw milk is generally chilled to about 4°C soon after collection. Paneer, curd and butter are typically kept at 2°C to 6°C, while ice cream needs around -20°C or colder for storage.",
    planning: "Plan for peak intake hours, since large volumes of warm milk arrive together. Separate chilled and frozen rooms, hygienic panel finishes, proper drainage and corrosion-resistant fittings help daily operations.",
    faqs: [{ q: "Can one cold room store both paneer and ice cream?", a: "No. They need very different temperatures, so use separate chilled and frozen rooms." }, { q: "How often should dairy refrigeration be serviced?", a: "Regular planned servicing is advised, with more frequent checks during summer when the system works harder." }],
  },
  "hospitality-hotels": {
    metaTitle: "Hotel Refrigeration, Cold Rooms & HVAC Solutions | COLD MAKE",
    metaDescription: "Walk-in cold rooms, freezers, air conditioning and AMC support for hotels, resorts and banquet facilities with round-the-clock cooling needs.",
    temperature: "Hotel kitchens commonly use chiller rooms at 1°C to 4°C for dairy, vegetables and prepared food, and freezer rooms at around -18°C for meat, seafood and frozen items.",
    planning: "Size storage for banquet and wedding season peaks, not only average days. Consider low-noise outdoor unit placement away from guest rooms, energy use and service access that does not disturb guests.",
    faqs: [{ q: "Is a walk-in cold room better than several refrigerators?", a: "For high volumes it usually gives better use of space, easier stock rotation and more stable temperatures." }, { q: "Do you offer AMC for hotels?", a: "Annual maintenance can be discussed to cover cold rooms, air conditioning and related equipment." }],
  },
  "restaurants-commercial-kitchens": {
    metaTitle: "Restaurant & Commercial Kitchen Refrigeration | COLD MAKE",
    metaDescription: "Compact walk-in cold rooms, commercial freezers, AC and repair support for restaurants, cloud kitchens, caterers and bakeries.",
    temperature: "Keep perishable ingredients at about 1°C to 4°C and frozen stock at -18°C or below. Store raw meat separately and below ready-to-eat food to reduce cross-contamination.",
    planning: "Kitchens are hot and busy, so frequent door openings add load. Allow for strip curtains, ventilation for condensing units and a layout that fits your available space.",
    faqs: [{ q: "Can a small restaurant install a walk-in cold room?", a: "Yes, modular panel rooms can be planned in compact sizes, subject to space and power supply." }, { q: "Why is my cold room not cooling properly?", a: "Common causes include dirty condenser coils, faulty door seals, ice on the evaporator or low refrigerant. A technician should inspect it." }],
  },
  "supermarkets-retail": {
    metaTitle: "Supermarket & Retail Refrigeration Solutions | COLD MAKE",
    metaDescription: "Back-store cold rooms, display refrigeration, air conditioning and maintenance for supermarkets, grocery stores and retail chains.",
    temperature: "Dairy and fresh foods are usually displayed at 2°C to 5°C and frozen foods at -18°C. Fruits and vegetables vary by type, and some are damaged by very low temperatures.",
    planning: "Combine display units with a back-store cold room so shelves can be refilled quickly. Outdoor unit location, heat removal from the sales floor and running cost should be planned together.",
    faqs: [{ q: "How can a store reduce refrigeration power use?", a: "Keep coils clean, repair door gaskets, avoid blocking air vents and set correct temperatures." }, { q: "Do all vegetables need the same cold storage temperature?", a: "No. Leafy greens like it cold, while items such as bananas and tomatoes can suffer chilling damage." }],
  },
  "cold-storage-warehousing": {
    metaTitle: "Cold Storage Construction & Warehouse Refrigeration | COLD MAKE",
    metaDescription: "Planning and installation of cold storage warehouses: PUF panels, racking layout, compressor units, evaporators, controls and maintenance.",
    temperature: "Multi-commodity stores often run several chambers: around 0°C to 10°C for fresh produce and -18°C to -25°C for frozen goods. Each commodity also has its own humidity requirement.",
    planning: "Fix the commodity, tonnage, turnover and number of chambers first. Then plan panel thickness, floor insulation, racking, airflow, loading area, electrical load and room for future expansion.",
    faqs: [{ q: "What affects the cost of a cold storage?", a: "Capacity, temperature range, number of chambers, panel thickness, refrigeration equipment, civil work and power infrastructure." }, { q: "Why use multiple chambers?", a: "They let you hold products at different temperatures and switch off unused space in low season." }],
  },
  "logistics-distribution": {
    metaTitle: "Cold Chain Logistics & Distribution Cooling | COLD MAKE",
    metaDescription: "Cold rooms, staging areas, portable cold storage and maintenance for distributors and cold chain hubs handling perishable goods.",
    temperature: "Distribution hubs usually need chilled zones at 2°C to 8°C and frozen zones at -18°C or below, with a cooled staging area so goods do not warm up during loading.",
    planning: "Design around vehicle timings and throughput. Fast doors or strip curtains, an ante-room, temperature records and backup power help maintain the cold chain.",
    faqs: [{ q: "What is a cold chain?", a: "An unbroken series of temperature-controlled storage and transport steps from producer to customer." }, { q: "What is an ante-room used for?", a: "It is a buffer space that reduces warm, humid air entering the cold room." }],
  },
  manufacturing: {
    metaTitle: "Industrial Chillers & Process Cooling for Manufacturing | COLD MAKE",
    metaDescription: "Industrial chillers, process cooling, HVAC and preventive maintenance for manufacturing plants where temperature affects output and quality.",
    temperature: "Required temperatures differ widely by process. Chilled water systems often supply water at about 7°C to 12°C, while some processes need warmer or much colder cooling.",
    planning: "Share your heat load, required water temperature and flow, running hours and site ambient temperature. Water quality, pump selection and standby capacity also matter.",
    faqs: [{ q: "Air-cooled or water-cooled chiller: which is better?", a: "Air-cooled units are simpler to install. Water-cooled units can be more efficient at larger capacities but need a cooling tower and water treatment." }, { q: "Why is preventive maintenance important?", a: "It catches leaks, fouled coils and electrical faults early and helps avoid unplanned production stops." }],
  },
};
