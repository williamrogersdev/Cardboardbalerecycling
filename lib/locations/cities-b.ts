import type { LocationContent } from "./types";

// City pages, keyed "<state slug>/<city slug>". Part B: East and Midwest.
export const citiesB: Record<string, LocationContent> = {
  "pennsylvania/philadelphia": {
    meta:
      "Cardboard bale pickup and OCC sales in Philadelphia: Tioga marine terminal, Navy Yard and I-95 corridor warehouses.",
    intro:
      "Philadelphia mixes rowhouse neighbourhoods with a working port and heavy industry along the Delaware. Cardboard comes from the river wards as much as from Center City.",
    sections: [
      {
        h: "Port and riverfront",
        p: "The Tioga and Packer Avenue marine terminals handle fruit, steel and containers, and warehouses along I-95 and Columbus Boulevard receive the freight. The Navy Yard hosts a mix of manufacturers and logistics tenants.",
      },
      {
        h: "Act 101 and the city",
        p: "Pennsylvania's Act 101 requires recycling in larger municipalities, including at commercial sites. Philadelphia businesses generally have to arrange it through a private hauler.",
      },
      {
        h: "Beyond the line",
        p: "Camden and the New Jersey side are minutes away across the bridges, and some yards serve both.",
      },
    ],
    faq: [
      {
        q: "Do you cover the suburbs?",
        a: "Yes, Delaware, Montgomery and Bucks counties are part of the Philadelphia area routes.",
      },
    ],
  },
  "pennsylvania/pittsburgh": {
    meta:
      "Cardboard bale pickup and OCC sales in Pittsburgh: Strip District wholesalers, three-river industry and hilly route planning.",
    intro:
      "Pittsburgh sits where three rivers meet, and its hills and bridges shape every delivery route. Cardboard comes from food wholesalers, manufacturers and hospital systems.",
    sections: [
      {
        h: "The Strip District",
        p: "Produce and food wholesalers have long clustered in the Strip District along the Allegheny, receiving and repacking boxed goods daily.",
      },
      {
        h: "Hills and tunnels",
        p: "Trucks have to cross rivers and climb grades, so pickup windows are planned around bridge and tunnel traffic. Snow adds to it in January.",
      },
      {
        h: "Western Pennsylvania reach",
        p: "I-76, I-79 and I-376 extend service to Cranberry, Monroeville and the airport area, and over the line into eastern Ohio and northern West Virginia.",
      },
    ],
    faq: [
      {
        q: "Is Pittsburgh close to the Philadelphia route?",
        a: "No, they are about 300 miles apart and served separately.",
      },
    ],
  },
  "ohio/columbus": {
    meta:
      "Cardboard bale pickup and OCC sales in Columbus: Rickenbacker inland port, I-70 and I-71 distribution and e-commerce warehouses.",
    intro:
      "Columbus is a centrally located distribution city. More of the country's population is within a day's drive of it than almost any other metro.",
    sections: [
      {
        h: "Rickenbacker and the warehouse belt",
        p: "The inland port at Rickenbacker, south of town, links air cargo, rail and highway. Warehouses extend from Groveport and Obetz out toward Etna and Pickerington.",
      },
      {
        h: "Retail, insurance and the university",
        p: "Columbus is home to a large state university, retail headquarters and financial firms. Honda's Ohio plants lie about 40 miles northwest.",
      },
      {
        h: "Weather",
        p: "Winters bring freeze-thaw and snow. Cover bales and watch dock icing.",
      },
    ],
    faq: [
      {
        q: "Is Dayton close enough to share yards?",
        a: "Dayton is about 70 miles west on I-70, so sometimes.",
      },
    ],
  },
  "ohio/cleveland": {
    meta:
      "Cardboard bale pickup and OCC sales in Cleveland: Lake Erie port, Cuyahoga industry, hospital systems and I-90, I-71 and I-77.",
    intro:
      "Cleveland blends heavy industry on the Cuyahoga River with large healthcare systems. Both generate cardboard, but in different ways.",
    sections: [
      {
        h: "Industrial flats and the port",
        p: "The Port of Cleveland handles bulk and general cargo on Lake Erie, and the Flats and east-side industrial parks hold metalworking and food companies.",
      },
      {
        h: "Hospitals and universities",
        p: "The Cleveland Clinic and University Hospitals run large supply operations, generating steady volumes of corrugated.",
      },
      {
        h: "Lake snow",
        p: "Lake-effect snow can close docks in the snow belt east of the city. Plan extra storage between December and March.",
      },
    ],
    faq: [
      {
        q: "Do you cover Akron?",
        a: "Akron is 35 miles south, and is often part of the same route.",
      },
    ],
  },
  "ohio/cincinnati": {
    meta:
      "Cardboard bale pickup and OCC sales in Cincinnati: Procter & Gamble's home, DHL's Kentucky hub and I-71 and I-75 warehouses.",
    intro:
      "Cincinnati straddles the Ohio River, and its metro includes northern Kentucky. Consumer-goods companies and air freight make cardboard a steady byproduct.",
    sections: [
      {
        h: "Consumer goods and retail",
        p: "Procter & Gamble and Kroger both have headquarters here, and suppliers around them ship and receive boxed product constantly.",
      },
      {
        h: "The northern Kentucky air hub",
        p: "The Cincinnati/Northern Kentucky airport hosts a large DHL hub and an Amazon air facility. Warehouses on both sides of the river feed them.",
      },
      {
        h: "River valley weather",
        p: "Humid summers and wet springs call for covered storage.",
      },
    ],
    faq: [
      {
        q: "Does a Kentucky yard serve Ohio sites?",
        a: "It can. The metro is one market.",
      },
    ],
  },
  "georgia/atlanta": {
    meta:
      "Cardboard bale pickup and OCC sales in Atlanta: Fulton Industrial, Hartsfield-Jackson freight, I-285 warehouses and rail yards.",
    intro:
      "Atlanta is a southeastern distribution capital. Three interstates converge on the city, and a perimeter highway lets freight avoid downtown.",
    sections: [
      {
        h: "Fulton Industrial and the south side",
        p: "Fulton Industrial Boulevard on the west and the areas around Hartsfield-Jackson on the south are crowded with warehouses. Norfolk Southern's Inman Yard handles intermodal rail.",
      },
      {
        h: "North of the perimeter",
        p: "Gwinnett County and the I-85 corridor to Norcross and Duluth have manufacturing and logistics. Corporate headquarters, including Coca-Cola, add office and event waste.",
      },
      {
        h: "Heat and summer storms",
        p: "Hot, humid afternoons end in thunderstorms. Keep bales covered.",
      },
    ],
    faq: [
      {
        q: "Does a big event create pickup demand?",
        a: "Convention and stadium events do. Send the dates and venue.",
      },
    ],
  },
  "georgia/savannah": {
    meta:
      "Cardboard bale pickup and OCC sales in Savannah: Garden City Terminal imports, Pooler and Rincon warehouses and I-16.",
    intro:
      "Savannah's port is one of the largest container terminals in the U.S., and the warehouses around it are among the fastest-growing in the country. Imported goods arrive packed in cartons.",
    sections: [
      {
        h: "Garden City and Pooler",
        p: "The Garden City Terminal sits just northwest of downtown. Pooler, Bloomingdale and Rincon, west and north along I-16 and I-95, hold huge import distribution centres.",
      },
      {
        h: "Pallets and export rules",
        p: "Exporters through Savannah must use pallets and crates that meet ISPM 15 heat-treatment rules. Cardboard and pallets are often handled by the same operators.",
      },
      {
        h: "Coastal humidity",
        p: "Humid summers make dry storage a priority, and tropical storms can interrupt service.",
      },
    ],
    faq: [
      {
        q: "Does Savannah share yards with Atlanta?",
        a: "Atlanta is about 250 miles away, so usually not.",
      },
    ],
  },
  "north-carolina/charlotte": {
    meta:
      "Cardboard bale pickup and OCC sales in Charlotte: I-85 and I-77 warehouses, bank-city offices and regional rail freight.",
    intro:
      "Charlotte is a financial centre with a large logistics sector underneath. Warehouses in the I-85, I-77 and I-485 corridors produce most of its baled cardboard.",
    sections: [
      {
        h: "Distribution corridors",
        p: "Concord, Gastonia and the airport area have major distribution sites, and the city has a large intermodal rail terminal.",
      },
      {
        h: "Motorsports and events",
        p: "Charlotte's racing industry and venues create seasonal cardboard flows around event weekends.",
      },
      {
        h: "Summer storage",
        p: "Heat and thunderstorms in July and August make covered storage important.",
      },
    ],
    faq: [
      {
        q: "Do you serve Greensboro from Charlotte routes?",
        a: "Greensboro is about 95 miles northeast, and often has separate routes.",
      },
    ],
  },
  "michigan/detroit": {
    meta:
      "Cardboard bale pickup and OCC sales in Detroit: Ambassador Bridge freight, auto suppliers, Hamtramck and downriver plants.",
    intro:
      "Detroit's cardboard comes from the auto supply chain and from cross-border freight. Trucks cross the river to and from Windsor all day.",
    sections: [
      {
        h: "Border and plants",
        p: "The Ambassador Bridge and the Detroit-Windsor tunnel carry one of North America's busiest trade flows. Downriver suburbs and Hamtramck host stamping, assembly and supplier plants.",
      },
      {
        h: "Tier suppliers and sequencing",
        p: "Auto suppliers ship small parts in corrugated cartons and expect on-time pickup so docks stay free. Reliable scheduling matters more than the last cent of price.",
      },
      {
        h: "Freeze-thaw",
        p: "Winters freeze docks, and spring thaw brings mud at unpaved yards.",
      },
    ],
    faq: [
      {
        q: "Does Warren belong to the same route?",
        a: "Yes, Warren is about 12 miles north of downtown.",
      },
    ],
  },
  "new-jersey/newark": {
    meta:
      "Cardboard bale pickup and OCC sales in Newark: Port Newark-Elizabeth, the Ironbound, airport-area warehouses and NJ Turnpike freight.",
    intro:
      "Newark is the freight engine of the New York region. Port Newark, the airport and the Turnpike put it at the centre of the East Coast's logistics.",
    sections: [
      {
        h: "Port and airport warehouses",
        p: "Port Newark-Elizabeth is the East Coast's largest container complex. Newark Liberty Airport adds air freight, and warehouses crowd the Turnpike corridor.",
      },
      {
        h: "State recycling law",
        p: "New Jersey requires businesses to recycle designated materials, including corrugated cardboard.",
      },
      {
        h: "Older buildings",
        p: "The Ironbound and older industrial blocks have tight loading access, so trucks need to fit.",
      },
    ],
    faq: [
      {
        q: "Does Newark connect to New York City yards?",
        a: "Sometimes. The metro is a single freight region.",
      },
    ],
  },
  "washington/seattle": {
    meta:
      "Cardboard bale pickup and OCC sales in Seattle: Harbor Island port freight, SODO warehouses, Boeing suppliers and wet-weather handling.",
    intro:
      "Seattle's cardboard follows the port and the aerospace and tech economies. The city's rules push commercial recycling, and rain makes dry storage a daily concern.",
    sections: [
      {
        h: "SODO and the harbor",
        p: "The industrial district south of downtown, known as SODO, and Harbor Island hold warehouses, food distributors and marine terminals. Boeing's operations in Renton and Everett support a large supplier base.",
      },
      {
        h: "Commercial recycling rules",
        p: "Seattle's solid-waste code bars recyclables such as cardboard from commercial garbage, so businesses need a separate service for it.",
      },
      {
        h: "Rain",
        p: "Months of drizzle wreck uncovered cardboard. Compact or bale under a roof.",
      },
    ],
    faq: [
      {
        q: "Does Tacoma share the Seattle route?",
        a: "Tacoma is about 35 miles south on I-5, and often does.",
      },
    ],
  },
  "arizona/phoenix": {
    meta:
      "Cardboard bale pickup and OCC sales in Phoenix: Sky Harbor freight, Chandler fabs, I-10 and I-17 warehouses and desert-heat handling.",
    intro:
      "Phoenix is a fast-growing logistics market. Its warehouses supply Arizona, southern Nevada and the Southern California border region.",
    sections: [
      {
        h: "Warehouses and fabs",
        p: "Large distribution centres sit in Goodyear, Tolleson and along I-10 west of the city. Chandler and Tempe host semiconductor and electronics plants whose supply chains ship in cartons.",
      },
      {
        h: "Heat and monsoons",
        p: "Summer highs above 110 degrees stress strapping and hydraulics, and July and August monsoon storms can drench open stacks.",
      },
      {
        h: "Reach",
        p: "Tucson is about 115 miles southeast, and Los Angeles about 370 west, so Phoenix has its own yards.",
      },
    ],
    faq: [
      {
        q: "Do Mesa and Scottsdale have the same service?",
        a: "Yes, they are part of the Phoenix metro.",
      },
    ],
  },
  "massachusetts/boston": {
    meta:
      "Cardboard recycling and bale sales in Boston: Seaport and Conley terminal freight, medical-area deliveries and state disposal bans.",
    intro:
      "Boston has narrow streets, big institutions and tough rules about throwing cardboard away. Hospitals, universities and restaurants all rely on dependable collection.",
    sections: [
      {
        h: "Seaport, Conley and the harbor",
        p: "Conley Container Terminal in South Boston and warehouses in Everett and Chelsea handle regional freight. Those sites generate the most baleable cardboard.",
      },
      {
        h: "Longwood and Cambridge",
        p: "Research hospitals and biotech labs receive supplies daily. Loading docks are busy, so balers and compactors are common.",
      },
      {
        h: "State disposal bans",
        p: "Massachusetts's disposal bans cover recyclable cardboard. Sending it to landfill or incineration risks a rejected load.",
      },
    ],
    faq: [
      {
        q: "Do you cover Cambridge and Somerville?",
        a: "Yes, they are part of the Boston routes.",
      },
    ],
  },
  "tennessee/nashville": {
    meta:
      "Cardboard bale pickup and OCC sales in Nashville: La Vergne and Smyrna warehouses, healthcare, tourism and I-24, I-40 and I-65.",
    intro:
      "Nashville's cardboard mixes healthcare, publishing and distribution with a large tourism trade. Three interstates meet in the city.",
    sections: [
      {
        h: "La Vergne, Smyrna and Lebanon",
        p: "Warehouses southeast along I-24 and I-40 in La Vergne, Smyrna and Lebanon serve the region. Nissan's Smyrna assembly plant anchors a supplier base.",
      },
      {
        h: "Tourism downtown",
        p: "Broadway's bars, hotels and music venues discard flattened cardboard from tight alleys.",
      },
      {
        h: "Weather",
        p: "Humid summers, occasional ice in winter.",
      },
    ],
    faq: [
      {
        q: "Does Franklin belong to the same route?",
        a: "Yes, Franklin is about 20 miles south.",
      },
    ],
  },
  "tennessee/memphis": {
    meta:
      "Cardboard bale pickup and OCC sales in Memphis: FedEx superhub, Mississippi River port, rail intermodal and DeSoto County warehouses.",
    intro:
      "Memphis is a mid-South freight hub, with the Mississippi River on one side and a global parcel hub on the other. Its warehouses run around the clock.",
    sections: [
      {
        h: "Parcel, river and rail",
        p: "FedEx's world hub at Memphis International makes the airport one of the busiest cargo airports. The Port of Memphis and several intermodal rail terminals add to it.",
      },
      {
        h: "Crossing the state line",
        p: "Southaven and Olive Branch in Mississippi's DeSoto County hold some of the largest distribution centres in the region.",
      },
      {
        h: "Humid summers",
        p: "Heat and humidity from May to September make dry storage a priority.",
      },
    ],
    faq: [
      {
        q: "Does a Mississippi site count as Memphis?",
        a: "In freight terms, yes. Include the real town.",
      },
    ],
  },
  "indiana/indianapolis": {
    meta:
      "Cardboard bale pickup and OCC sales in Indianapolis: FedEx hub, I-465 ring warehouses, Plainfield and Whitestown distribution.",
    intro:
      "Indianapolis sits at the centre of a spoked interstate system with an I-465 ring around the city. That makes it a favourite for regional distribution.",
    sections: [
      {
        h: "Plainfield, Whitestown and the ring",
        p: "Massive warehouses line I-70 west toward Plainfield and I-65 north toward Whitestown. FedEx runs a large air hub at the airport.",
      },
      {
        h: "Pharma and motorsports",
        p: "Eli Lilly's headquarters anchors life-science suppliers, and the Speedway area has event-driven flows.",
      },
      {
        h: "Winter",
        p: "Snow and ice slow trucks, so keep spare storage.",
      },
    ],
    faq: [
      {
        q: "Does Carmel or Fishers share the route?",
        a: "Yes, both are in the Indianapolis metro.",
      },
    ],
  },
  "missouri/st.-louis": {
    meta:
      "Cardboard bale pickup and OCC sales in St. Louis: brewery and food supply chains, river terminals and I-70, I-55 and I-44 freight.",
    intro:
      "St. Louis is built around the Mississippi and a ring of rail yards. Brewing, food and manufacturing keep corrugated moving.",
    sections: [
      {
        h: "Beer and food",
        p: "The Anheuser-Busch brewery is a landmark, and the city's food and beverage suppliers use cartons and trays by the million.",
      },
      {
        h: "Across the river",
        p: "Granite City and the Illinois side of the metro have steel and warehouse sites. Yards often serve both states.",
      },
      {
        h: "River flooding",
        p: "Spring floods can close low-lying roads, so confirm pickup plans before a high-water period.",
      },
    ],
    faq: [
      {
        q: "How far is St. Louis from Kansas City?",
        a: "About 250 miles on I-70.",
      },
    ],
  },
  "missouri/kansas-city": {
    meta:
      "Cardboard bale pickup and OCC sales in Kansas City, Missouri: rail hub warehouses, auto plants and I-70, I-35 and I-435 routing.",
    intro:
      "Kansas City is a rail and trucking crossroads. Ford and GM plants in the metro and a deep base of warehouses keep volume steady.",
    sections: [
      {
        h: "Rail and automotive",
        p: "Several Class I railroads meet here. Ford builds the F-150 at Claycomo, north of the river, and GM's Fairfax plant is across the state line in Kansas City, Kansas.",
      },
      {
        h: "Two states, one metro",
        p: "Kansas City, Kansas, and Overland Park lie across the state line. A single route often covers both, though they have their own pages.",
      },
      {
        h: "Weather",
        p: "Hot summers, severe storms in spring, and ice in winter.",
      },
    ],
    faq: [
      {
        q: "Is Kansas City, Kansas the same page?",
        a: "No. It has its own page, and the two share the market.",
      },
    ],
  },
  "maryland/baltimore": {
    meta:
      "Cardboard bale pickup and OCC sales in Baltimore: port terminals, Tradepoint Atlantic warehouses and I-95, I-695 and I-83 routes.",
    intro:
      "Baltimore's cardboard follows its working port and the old steel site at Sparrows Point, now a warehouse district. I-95 links it to Washington and Philadelphia.",
    sections: [
      {
        h: "Port and Sparrows Point",
        p: "Marine terminals at Seagirt and Dundalk handle containers and autos. Tradepoint Atlantic, on the old Sparrows Point steel mill site, now hosts large warehouses.",
      },
      {
        h: "Rowhouse streets",
        p: "City-centre restaurants and shops sit on narrow streets with limited truck access.",
      },
      {
        h: "Washington overlap",
        p: "Washington is about 40 miles south, and yards from both metros reach the corridor between them.",
      },
    ],
    faq: [
      {
        q: "Do you cover Towson and Columbia?",
        a: "Yes, they are part of the Baltimore routes.",
      },
    ],
  },
  "wisconsin/milwaukee": {
    meta:
      "Cardboard bale pickup and OCC sales in Milwaukee: brewing, Harley-Davidson suppliers, the lakefront port and Wisconsin's landfill ban.",
    intro:
      "Milwaukee is a brewing and metalworking city on Lake Michigan. Wisconsin's landfill ban on corrugated means most businesses already recycle it.",
    sections: [
      {
        h: "Beer and manufacturing",
        p: "Breweries, Harley-Davidson's supplier network and heavy-equipment makers dominate the industrial valleys. The Port of Milwaukee moves bulk and general cargo.",
      },
      {
        h: "The ban",
        p: "State law keeps corrugated cardboard out of landfills, so pickup is a compliance question as much as a cost one.",
      },
      {
        h: "Chicago is close",
        p: "Chicago is about 90 miles south, so yards from either city may reach you.",
      },
    ],
    faq: [
      {
        q: "Does Waukesha share routes?",
        a: "Yes, it is about 18 miles west.",
      },
    ],
  },
  "colorado/denver": {
    meta:
      "Cardboard bale pickup and OCC sales in Denver: Commerce City and I-70 distribution, breweries, the airport and mountain-pass logistics.",
    intro:
      "Denver is the distribution centre of the Rocky Mountain West. Warehouses along I-70 and I-25 supply Colorado, Wyoming and Utah.",
    sections: [
      {
        h: "Commerce City and the I-70 corridor",
        p: "Industrial parks in Commerce City and northeast Denver hold distribution and food manufacturing. Denver International Airport adds cargo.",
      },
      {
        h: "Breweries and beef",
        p: "Craft brewers and large beef processors north of the city use many cartons.",
      },
      {
        h: "Snow and the passes",
        p: "Heavy spring snow can stop traffic. Mountain pass closures delay trips west.",
      },
    ],
    faq: [
      {
        q: "Does Aurora share the Denver route?",
        a: "Yes, Aurora adjoins Denver on the east.",
      },
    ],
  },
  "minnesota/minneapolis": {
    meta:
      "Cardboard bale pickup and OCC sales in Minneapolis: corporate headquarters, food manufacturers, I-94 and I-35W distribution and subzero storage.",
    intro:
      "Minneapolis hosts major retailers and food companies. Their suppliers and distribution centres run on corrugated.",
    sections: [
      {
        h: "Corporate neighbours",
        p: "Target, General Mills and other national companies are based in the metro, and their vendors move cartons through the I-94 and I-494 belts.",
      },
      {
        h: "Brewing and food",
        p: "Northeast Minneapolis has a dense cluster of breweries, and food manufacturers sit in the warehouse districts.",
      },
      {
        h: "Winter",
        p: "Cold snaps make straps brittle and snow ruins bales. Store under cover.",
      },
    ],
    faq: [
      {
        q: "Does St. Paul share routes?",
        a: "Yes. The two cities are about 10 miles apart.",
      },
    ],
  },
  "oregon/portland": {
    meta:
      "Cardboard bale pickup and OCC sales in Portland, Oregon: Swan Island and Terminal 6 freight, Hillsboro tech and I-5 and I-84 routing.",
    intro:
      "Portland's cardboard comes from the harbour, tech manufacturing in Hillsboro and a lively food and drink sector.",
    sections: [
      {
        h: "River freight",
        p: "The Port of Portland's terminals and rail yards on the Willamette and Columbia rivers handle autos, grain and containers. Swan Island has industrial tenants.",
      },
      {
        h: "Tech and brewing",
        p: "Intel and its suppliers in Washington County generate steady freight. The city's breweries and food makers ship cases.",
      },
      {
        h: "Rain",
        p: "Winter rain makes covered storage essential.",
      },
    ],
    faq: [
      {
        q: "Does Vancouver, Washington share routes?",
        a: "Across the Columbia, yes, often.",
      },
    ],
  },
  "utah/salt-lake-city": {
    meta:
      "Cardboard bale pickup and OCC sales in Salt Lake City: inland port, I-15 and I-80 warehouses, and winter canyon routes.",
    intro:
      "Salt Lake City is the logistics centre of the Intermountain West. Interstates and rail meet in the valley, and a state inland port authority promotes freight there.",
    sections: [
      {
        h: "The valley's warehouses",
        p: "Northwest of downtown, near the airport and I-80, the Utah Inland Port area has a growing set of distribution centres.",
      },
      {
        h: "Retail and recreation",
        p: "Ski resorts and outdoor-gear companies use cartons seasonally.",
      },
      {
        h: "Inversions and snow",
        p: "Winter inversions and canyon snow disrupt the roads east of the city.",
      },
    ],
    faq: [
      {
        q: "Does Ogden share the route?",
        a: "Ogden is about 35 miles north, so often yes.",
      },
    ],
  },
  "nevada/las-vegas": {
    meta:
      "Cardboard recycling and bale sales in Las Vegas: resort supply chains, convention tear-downs and desert-heat handling.",
    intro:
      "Las Vegas is a city of resorts and conventions. Its cardboard is lumpy: steady from hotels, heavy at the end of a trade show.",
    sections: [
      {
        h: "Resorts and back-of-house",
        p: "Large resorts run their own receiving docks, with compactors and balers in service corridors.",
      },
      {
        h: "Trade-show tear-down",
        p: "Conventions at the Las Vegas Convention Center and other venues produce bursts of crates and cartons as exhibitors pack up.",
      },
      {
        h: "Heat and distance",
        p: "Summer heat is extreme. Reno is about 440 miles north, and Los Angeles 270 southwest.",
      },
    ],
    faq: [
      {
        q: "Can an exhibitor arrange pickup?",
        a: "Yes, with dates, venue and expected volume.",
      },
    ],
  },
  "kentucky/louisville": {
    meta:
      "Cardboard bale pickup and OCC sales in Louisville: UPS Worldport freight, bourbon cases, I-65, I-64 and I-71 and Ohio River logistics.",
    intro:
      "Louisville is a package city. UPS runs its worldwide air hub there, and bourbon distilleries ship cases across the country.",
    sections: [
      {
        h: "The UPS effect",
        p: "UPS Worldport has pulled logistics, fulfilment and parcel-dependent firms into the city. The airport area stays busy at night.",
      },
      {
        h: "Bourbon and industry",
        p: "Distillers and bottlers rely on corrugated cases. Ford's Kentucky Truck Plant supports automotive suppliers.",
      },
      {
        h: "Southern Indiana",
        p: "Jeffersonville, across the Ohio River, belongs to the same metro and the same freight market.",
      },
    ],
    faq: [
      {
        q: "Is Lexington covered from Louisville?",
        a: "Lexington is about 80 miles east, and has separate routes.",
      },
    ],
  },
  "oklahoma/oklahoma-city": {
    meta:
      "Cardboard bale pickup and OCC sales in Oklahoma City: Tinker area, I-35 and I-40 distribution, energy supply and storm handling.",
    intro:
      "Oklahoma City sits at the crossing of I-35 and I-40. It has a large air force depot, energy companies and a warehouse corridor.",
    sections: [
      {
        h: "Aviation and energy",
        p: "Tinker Air Force Base and its contractors drive industrial demand. Oil and gas firms ship supplies in cartons and crates.",
      },
      {
        h: "Distribution",
        p: "Warehouses cluster near I-40 on the west side and along I-35 south toward Norman.",
      },
      {
        h: "Wind and tornadoes",
        p: "Strong spring storms mean loose cardboard has to be secured.",
      },
    ],
    faq: [
      {
        q: "Does Edmond share the route?",
        a: "Yes, Edmond is about 15 miles north.",
      },
    ],
  },
  "louisiana/new-orleans": {
    meta:
      "Cardboard bale pickup and OCC sales in New Orleans: Mississippi River terminals, French Quarter service, humidity and hurricane-season planning.",
    intro:
      "New Orleans is a river port and a tourism city. Cardboard comes from warehouses along the Mississippi and from restaurants and hotels in the old districts.",
    sections: [
      {
        h: "River and port",
        p: "The Port of New Orleans moves coffee, steel, forest products and containers, and warehouses in Jefferson Parish and the Industrial Canal area receive the goods.",
      },
      {
        h: "French Quarter logistics",
        p: "Narrow streets and delivery-hour limits make collection a timing puzzle for restaurants.",
      },
      {
        h: "Moisture and storms",
        p: "Humidity is constant, and hurricane season runs from June to November. Keep spare storage.",
      },
    ],
    faq: [
      {
        q: "Does Baton Rouge share the route?",
        a: "Baton Rouge is about 80 miles west, so often not.",
      },
    ],
  },
  "south-carolina/charleston": {
    meta:
      "Cardboard bale pickup and OCC sales in Charleston, SC: Wando Welch terminal, North Charleston warehouses and coastal humidity.",
    intro:
      "Charleston's cardboard comes from its container terminals, a growing aerospace and auto sector, and a big tourism trade.",
    sections: [
      {
        h: "Port and North Charleston",
        p: "Container terminals at Wando Welch and North Charleston feed warehouses along I-26 and I-526. Boeing assembles 787s in North Charleston.",
      },
      {
        h: "Summerville and Ridgeville",
        p: "Industrial parks inland along I-26 host distribution and manufacturing, including an auto plant at Ridgeville.",
      },
      {
        h: "Salt air and storms",
        p: "Coastal moisture and hurricane season make covered storage a must.",
      },
    ],
    faq: [
      {
        q: "Does the historic downtown have dock space?",
        a: "Rarely. Flattened pickup is typical there.",
      },
    ],
  },
  "alabama/birmingham": {
    meta:
      "Cardboard bale pickup and OCC sales in Birmingham: steel and healthcare suppliers, I-65, I-20 and I-59 junction freight and humid summers.",
    intro:
      "Birmingham grew up on iron and steel and now leans on healthcare, banking and distribution. Three interstates cross in the city.",
    sections: [
      {
        h: "Industry and hospitals",
        p: "UAB's hospital system is a major employer, and the metro's steel, pipe and auto-parts plants ship boxed goods.",
      },
      {
        h: "Interstate junction",
        p: "I-65, I-20 and I-59 let yards reach Montgomery, Huntsville, Atlanta and Tuscaloosa from one point.",
      },
      {
        h: "Humidity",
        p: "Summers are wet, so keep bales covered.",
      },
    ],
    faq: [
      {
        q: "Is Huntsville part of the Birmingham route?",
        a: "Huntsville is about 100 miles north, and often has its own.",
      },
    ],
  },
};
