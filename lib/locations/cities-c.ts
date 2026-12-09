import type { LocationContent } from "./types";

// City pages, keyed "<state slug>/<city slug>". Part C: cities with search impressions.
export const citiesC: Record<string, LocationContent> = {
  "nevada/reno": {
    meta:
      "Cardboard bale pickup and OCC sales in Reno and Sparks: the Tahoe-Reno Industrial Center, I-80 warehouses and high-desert winter handling.",
    intro:
      "Reno is a western distribution town. Warehouses in Washoe and Storey counties supply Northern California, Nevada and Utah, so the cardboard here comes mostly from big docks rather than shops and restaurants.",
    sections: [
      {
        h: "The industrial center east of town",
        p: "The Tahoe-Reno Industrial Center in Storey County, about 15 miles east of Sparks off I-80, is one of the largest industrial parks in the country by area. Distribution centres and a major battery factory operate there, and the supplier trucks arriving every day leave cartons behind. Sparks, Fernley and the Reno-Stead area add more warehouses.",
      },
      {
        h: "I-80, US-395 and the long hauls",
        p: "I-80 links Reno with Sacramento, about 130 miles west over Donner Pass, and with Salt Lake City to the east. US-395 runs north to Susanville and south to Carson City, roughly 30 miles away, and on to Minden and Gardnerville. Because these are the only ways in and out, a Reno yard often serves several small towns on a single day.",
      },
      {
        h: "Winter on the Sierra front",
        p: "Snow, ice and chain controls on I-80 over the Sierra can delay trucks for hours. Reno itself is a high desert at about 4,500 feet, so mornings are cold and afternoons dry. Bales stored outside should be strapped tightly and covered, because wind and sudden snow showers both occur in the same week.",
      },
      {
        h: "Casinos, events and retail",
        p: "Downtown and the south-meadows resorts have their own receiving docks, and big events such as the Hot August Nights car show and the balloon races bring temporary volume. Reno's retail and medical sectors add a steady weekly stream that fits a pickup arrangement better than a baler.",
      },
    ],
    faq: [
      {
        q: "Is Carson City served from Reno?",
        a: "Often, since it is about 30 miles south on US-395.",
      },
      {
        q: "Can the industrial center's tenants sell bales?",
        a: "Sites that fill trailers regularly can ask for a bale quote. Say how many trailers a week and whether you own a baler.",
      },
      {
        q: "Does Lake Tahoe count?",
        a: "Tahoe communities are reached on mountain roads, so volume and season matter. Send a request with your town.",
      },
    ],
  },
  "mississippi/jackson": {
    meta:
      "Cardboard bale pickup and OCC sales in Jackson, MS: Hinds, Madison and Rankin counties, Nissan's supplier base and I-55 and I-20 freight.",
    intro:
      "Jackson is Mississippi's capital and its largest metro, where I-55 and I-20 cross. Government, healthcare, retail distribution and a ring of suburban industrial parks produce its cardboard.",
    sections: [
      {
        h: "Counties and suburbs",
        p: "The metro covers Hinds, Madison and Rankin counties, including Flowood, Pearl, Brandon, Byram, Ridgeland and Clinton. Warehouses cluster along I-20 east and west of the city and on I-55 south toward Byram. State agencies and the medical centre are large but low-volume users compared with those docks.",
      },
      {
        h: "Autos and poultry",
        p: "Nissan builds vehicles at Canton, roughly 25 miles north of downtown, and its suppliers have set up in the corridor. Poultry processors in the central Mississippi towns east of Jackson, such as Forest and Morton, ship boxed chicken and use feed and packaging supplies.",
      },
      {
        h: "Reaching other cities",
        p: "New Orleans is about 185 miles south on I-55, Memphis roughly 210 miles north, and Birmingham around 240 east on I-20. Jackson is far enough from each that it usually has its own yards.",
      },
      {
        h: "Heat and humidity",
        p: "Summers are hot and sticky, and rain falls heavily in spring. Storing bales on pallets under a roof keeps them sellable, and tropical storms from the Gulf occasionally reach this far inland.",
      },
    ],
    faq: [
      {
        q: "Do you serve Vicksburg and Meridian?",
        a: "Vicksburg is about 45 miles west and Meridian about 90 miles east, both on I-20. Send a request with your volume.",
      },
      {
        q: "Can a state office sell cardboard?",
        a: "Volume is usually too low. Pickup of flattened boxes is normal.",
      },
      {
        q: "What helps a quote?",
        a: "Your ZIP code, dock details and the number of bales or boxes you fill in a week.",
      },
    ],
  },
  "arizona/tucson": {
    meta:
      "Cardboard bale pickup and OCC sales in Tucson: Pima County, aerospace and defence suppliers, I-10 and I-19 and Nogales produce freight.",
    intro:
      "Tucson sits in the Sonoran Desert about 115 miles southeast of Phoenix and 65 miles from the border at Nogales. Aerospace, the university, healthcare and cross-border trade shape its cardboard.",
    sections: [
      {
        h: "Aerospace and the university",
        p: "Raytheon's missile operations near the airport and Davis-Monthan Air Force Base support a chain of defence suppliers that ship parts in cartons. The University of Arizona and its hospital system add steady institutional flows from loading docks on campus and in the medical district.",
      },
      {
        h: "I-19 and the border",
        p: "I-19 runs south through Green Valley to Nogales. Warehouses in Nogales repack produce and general freight, and some of that cardboard travels north to Tucson yards. I-10 links the city with Phoenix, and with Las Cruces and El Paso to the east.",
      },
      {
        h: "Monsoon and dust",
        p: "From July to September, afternoon storms can drop an inch of rain in an hour, while spring winds lift dust and loose boxes. Keep bales strapped and under cover, and keep drainage clear around the dock.",
      },
      {
        h: "Sizing the service",
        p: "Downtown and Fourth Avenue restaurants, shops on Broadway and the shopping centres on the north side produce flattened cardboard best collected on a route. Industrial parks along the airport and in Marana are better suited to bale quotes.",
      },
    ],
    faq: [
      {
        q: "Do you serve Oro Valley and Marana?",
        a: "Yes, they are part of the Tucson area routes.",
      },
      {
        q: "Does produce cardboard qualify?",
        a: "Clean dry corrugated does. Waxed produce boxes should be kept separate.",
      },
      {
        q: "Is Phoenix a better fit for large sites?",
        a: "Sites near Marana or the airport can be reached from Tucson; others may route from Phoenix. Include your ZIP.",
      },
    ],
  },
  "tennessee/knoxville": {
    meta:
      "Cardboard bale pickup and OCC sales in Knoxville: Knox County, Oak Ridge suppliers, I-40 and I-75 distribution and Smokies tourism supply.",
    intro:
      "Knoxville sits where I-40 and I-75 meet in East Tennessee, between the Cumberland Plateau and the Great Smoky Mountains. Distribution, the university, national-lab suppliers and tourism feed its cardboard.",
    sections: [
      {
        h: "Oak Ridge and the university",
        p: "Oak Ridge lies about 25 miles northwest, with national-laboratory and nuclear-industry suppliers that ship equipment and components. The University of Tennessee and its medical centre are large users inside the city. The Tennessee Valley Authority is headquartered downtown, and Pilot Flying J is a major local company.",
      },
      {
        h: "Alcoa, Maryville and Sevierville",
        p: "Aluminium plants in Alcoa and manufacturers in Maryville use boxed supplies, while Sevierville, Pigeon Forge and Gatlinburg, 30 to 40 miles southeast, host hotels, restaurants and attractions whose volume rises in summer and October. Those towns reach Knoxville on US-441 and I-40.",
      },
      {
        h: "Interstate position",
        p: "I-40 runs east to Asheville and west to Nashville, about 180 miles away, and I-75 links Knoxville with Chattanooga and Lexington. The I-640 and I-140 bypasses carry through traffic around downtown.",
      },
      {
        h: "Mountain weather",
        p: "Fog in the valleys, ice on mountain passes and heavy summer thunderstorms are all common. Cover outdoor stacks and expect occasional delays on the roads toward the Smokies.",
      },
    ],
    faq: [
      {
        q: "Is Chattanooga part of the Knoxville routes?",
        a: "Chattanooga is about 110 miles southwest and is usually separate.",
      },
      {
        q: "Do tourist towns get seasonal service?",
        a: "Ask about it when you send your request. Seasonal schedules are common there.",
      },
      {
        q: "Can an Oak Ridge supplier arrange pickup?",
        a: "Yes. Mention any site-access rules for drivers.",
      },
    ],
  },
  "arkansas/little-rock": {
    meta:
      "Cardboard bale pickup and OCC sales in Little Rock: Pulaski County, the Port of Little Rock, North Little Rock rail and I-30, I-40 and I-430 freight.",
    intro:
      "Little Rock is the centre of Arkansas, where I-30 and I-40 meet along the Arkansas River. Distribution, rail, an air-cargo and aircraft-completion presence, and state government shape its cardboard.",
    sections: [
      {
        h: "River, rail and the airport",
        p: "The Port of Little Rock on the Arkansas River handles barge cargo and hosts industrial tenants. Union Pacific has a major yard across the river in North Little Rock. At the airport, an aircraft-completion centre run by Dassault Falcon Jet fits out business jets, and its parts arrive in protective packaging.",
      },
      {
        h: "Retail and government",
        p: "Dillard's department stores have their headquarters here, and the state capital supports a large public-sector workforce. Retail distribution and healthcare employers around I-430 and I-630 generate weekly cardboard.",
      },
      {
        h: "Surrounding towns",
        p: "North Little Rock, Jacksonville, Sherwood, Maumelle, Conway and Benton are all within about 30 miles. Jacksonville is home to Little Rock Air Force Base, and Conway adds manufacturing and a university.",
      },
      {
        h: "Heat and storms",
        p: "Summers are hot and humid, and spring brings severe storms with straight-line winds. Keep bales on pallets and covered, and strap them well.",
      },
    ],
    faq: [
      {
        q: "How far is Fort Smith?",
        a: "About 160 miles west on I-40, so it is usually served separately.",
      },
      {
        q: "Is Pine Bluff included?",
        a: "Pine Bluff is about 45 miles southeast, and may be reached from Little Rock routes.",
      },
      {
        q: "Can a small shop sell cardboard?",
        a: "Usually only through pickup. A baler needs steady volume.",
      },
    ],
  },
  "michigan/grand-rapids": {
    meta:
      "Cardboard bale pickup and OCC sales in Grand Rapids: Kent and Ottawa counties, furniture and food makers, Fruit Ridge growers and I-96 and US-131 freight.",
    intro:
      "Grand Rapids is West Michigan's manufacturing and distribution city. Furniture, vehicle stamping, plastics and food companies, plus a large grocery wholesaler, give the metro unusual steadiness.",
    sections: [
      {
        h: "Counties and employers",
        p: "The metro covers Kent, Ottawa, Montcalm, Ionia and Barry counties, with Muskegon and Allegan nearby. Manufacturing is about a fifth of regional output, and motor-vehicle stamping, plastic products and office furniture are its three most common industries. Gordon Food Service, based in Wyoming, is the largest employer in that suburb, and Meijer is headquartered in the area.",
      },
      {
        h: "Small manufacturers",
        p: "About four out of five manufacturers in the region have fewer than 250 employees. These plants fill a trailer every week or two, which suits scheduled pickup, or a baler shared between neighbouring tenants in an industrial park.",
      },
      {
        h: "Orchards and the Fruit Ridge",
        p: "North of the city, the Fruit Ridge around Sparta covers about 158 square miles and accounts for most of Michigan's apple production. Packers there use cartons and bins from late summer through fall.",
      },
      {
        h: "Lake effect and routes",
        p: "I-96 runs east to Lansing and Detroit and west to Muskegon, I-196 serves Holland and Benton Harbor, and US-131 heads north to Cadillac and south to Kalamazoo. Lake-effect snow is common between November and March, so winter pickups need slack.",
      },
    ],
    faq: [
      {
        q: "Is Holland part of the Grand Rapids routes?",
        a: "Yes, Holland is about 25 miles west on I-196.",
      },
      {
        q: "Do Detroit yards serve here?",
        a: "Detroit is about 155 miles east, so West Michigan usually has its own.",
      },
      {
        q: "What about furniture cartons?",
        a: "Corrugated is fine. Foam, plastic wrap and corner protectors should be removed before baling.",
      },
    ],
  },
  "oklahoma/tulsa": {
    meta:
      "Cardboard bale pickup and OCC sales in Tulsa: Tulsa County, the Port of Catoosa, aerospace maintenance and I-44 and Creek Turnpike freight.",
    intro:
      "Tulsa is Oklahoma's second metro, 105 miles northeast of Oklahoma City on the Turner Turnpike. Energy firms, aerospace maintenance and an inland river port set its freight pattern.",
    sections: [
      {
        h: "The Port of Catoosa",
        p: "The Tulsa Port of Catoosa, northeast of the city, is an inland river port on the Arkansas River navigation system with barge access to the Gulf. Its industrial park has tenants that move bulk goods, steel, fertiliser and packaged freight, and the surrounding warehouses on I-44 are common sources of cardboard.",
      },
      {
        h: "Aerospace and energy",
        p: "Aircraft maintenance is a large employer, and American Airlines runs a major maintenance base at Tulsa International. Energy companies such as Williams and ONEOK are based in the city, and oilfield suppliers fill industrial yards on the west side.",
      },
      {
        h: "Suburbs and nearby towns",
        p: "Broken Arrow, Owasso, Sand Springs, Jenks, Bixby and Sapulpa all form part of the metro, linked by the Creek and Cherokee turnpikes, US-75 and I-44. Muskogee and Claremore lie within a short drive.",
      },
      {
        h: "Storms and wind",
        p: "Spring brings severe weather. Strap stacked bales and keep outdoor containers closed. Ice storms in winter can close roads for a day or two.",
      },
    ],
    faq: [
      {
        q: "Does Oklahoma City share routes?",
        a: "Usually not. The two metros are about 105 miles apart.",
      },
      {
        q: "Can the port's tenants ask about bales?",
        a: "Yes, if you fill trailers weekly. Include your dock details.",
      },
      {
        q: "Is Bartlesville served?",
        a: "It is about 45 miles north, so volume decides.",
      },
    ],
  },
  "connecticut/hartford": {
    meta:
      "Cardboard bale pickup and OCC sales in Hartford: Hartford County, aerospace suppliers, insurance offices and I-84 and I-91 routes, under Connecticut's recycling mandate.",
    intro:
      "Hartford is the capital of Connecticut and a centre for insurance and aerospace. Connecticut's mandatory recycling rules include corrugated cardboard, so businesses here need a dependable collector.",
    sections: [
      {
        h: "Aerospace and precision manufacturing",
        p: "Pratt & Whitney's engine operations in East Hartford and Middletown support machine shops and parts makers in surrounding towns. These plants receive supplies in boxes and ship finished parts in rugged packaging, and they cluster along I-91 and the Route 9 corridor.",
      },
      {
        h: "Insurance, hospitals and offices",
        p: "Downtown Hartford's insurers and the region's hospital systems are large but flat-box users, with tight loading docks and limited truck access. The state's mandatory recycling list applies to them as it does to a plant.",
      },
      {
        h: "Where the roads go",
        p: "I-84 runs east to Boston by way of Sturbridge and west to Waterbury and Danbury, while I-91 heads north to Springfield, about 25 miles away, and south to New Haven. Bradley International Airport in Windsor Locks has freight operations north of the city.",
      },
      {
        h: "Towns in range",
        p: "West Hartford, Manchester, New Britain, Bloomfield, Windsor and Wethersfield are all in range. New Britain is the home of Stanley Black & Decker, and the area has a deep supplier base for hand tools and hardware.",
      },
    ],
    faq: [
      {
        q: "Is cardboard mandatory to recycle in Connecticut?",
        a: "State regulations list corrugated cardboard among mandatory recyclables. Check your town's rules too.",
      },
      {
        q: "Do Massachusetts yards serve Hartford?",
        a: "Sometimes, since Springfield is close.",
      },
      {
        q: "What about small offices?",
        a: "Flattened pickup is the usual arrangement.",
      },
    ],
  },
  "wisconsin/green-bay": {
    meta:
      "Cardboard bale pickup and OCC sales in Green Bay: Brown County, Fox River paper country, meat and dairy plants, and Wisconsin's landfill ban on corrugated.",
    intro:
      "Green Bay anchors the Fox Valley, a historic papermaking region. Wisconsin bans corrugated cardboard from landfills, and a deep fibre industry nearby makes recycling the default.",
    sections: [
      {
        h: "Paper, packaging and food",
        p: "Mills and converting plants line the Fox River from Green Bay up to Appleton, about 30 miles southwest. Meat packers and dairy and cheese plants in Brown County and the surrounding farm country use corrugated cases, and the Port of Green Bay handles bulk freight on Lake Michigan.",
      },
      {
        h: "What the law means for a business",
        p: "State law keeps corrugated cardboard out of landfills and incinerators, and the rule covers businesses as well as households. Waxed cardboard is not covered by the ban, so it is treated differently from regular corrugated.",
      },
      {
        h: "Game-day volume",
        p: "Lambeau Field and the hotels and restaurants around it generate a surge of cartons on home-game weekends. Hospitality businesses should plan an extra pickup for those days.",
      },
      {
        h: "Roads and distances",
        p: "I-41 and US-41 link Green Bay with Appleton and Oshkosh, WI-29 runs west toward Wausau, and Milwaukee is about 120 miles south. Winter lake-effect snow along the shore can delay trucks.",
      },
    ],
    faq: [
      {
        q: "Do you serve De Pere and Ashwaubenon?",
        a: "Yes, they are part of the Green Bay routes.",
      },
      {
        q: "Is Appleton a separate route?",
        a: "Often it is shared, since the two are about 30 miles apart.",
      },
      {
        q: "Does cheese packaging qualify?",
        a: "Plain corrugated cases do. Wax-lined cartons should be separated.",
      },
    ],
  },
  "washington/tacoma": {
    meta:
      "Cardboard bale pickup and OCC sales in Tacoma: Pierce County, the Port of Tacoma, Fife and Puyallup warehouses and I-5 freight.",
    intro:
      "Tacoma is Seattle's port-city neighbour, about 35 miles south on I-5. The Port of Tacoma, part of the Northwest Seaport Alliance, and the warehouses around it set its cardboard pattern.",
    sections: [
      {
        h: "Port and tideflats",
        p: "The tideflats along Commencement Bay hold container terminals, cold storage and industrial yards. Fife and Puyallup, just inland, are crowded with distribution centres that unload boxed imports from the port.",
      },
      {
        h: "Military and regional employers",
        p: "Joint Base Lewis-McChord, south of the city, is one of the biggest military installations in the country, and its contractors and commissary supply chains generate regular loads. Pierce County also has food makers and metal fabricators.",
      },
      {
        h: "Roads and neighbours",
        p: "I-5, SR-16 toward Gig Harbor and Bremerton, SR-167 toward Sumner and Auburn, and SR-512 serve the county. Olympia is about 30 miles south. Seattle is close enough that the same yards often serve both cities.",
      },
      {
        h: "Wet conditions",
        p: "Rain is constant from fall to spring. Keep bales under a roof or in a closed trailer, and keep pallets off wet ground.",
      },
    ],
    faq: [
      {
        q: "Does Tacoma share routes with Seattle?",
        a: "Often. Send your ZIP and volume.",
      },
      {
        q: "Is Olympia covered?",
        a: "Yes, as a southern extension of the Tacoma routes.",
      },
      {
        q: "Can small shops arrange pickup?",
        a: "Yes, with flattened cardboard collected on a regular route.",
      },
    ],
  },
  "kansas/wichita": {
    meta:
      "Cardboard bale pickup and OCC sales in Wichita: Sedgwick County, aircraft manufacturers, Koch and Cargill headquarters, and I-35 and I-135 freight.",
    intro:
      "Wichita is Kansas's largest city and long known as the Air Capital. Aircraft makers, food companies and a few very large private firms generate its cardboard.",
    sections: [
      {
        h: "Aircraft and suppliers",
        p: "Textron Aviation and Spirit AeroSystems anchor a supply chain of machine shops and parts makers around the airport and on the south and east sides. Aerospace parts ship in protective cartons with heavy corrugated outer cases.",
      },
      {
        h: "Food and headquarters",
        p: "Koch Industries and Cargill's meat-solutions business are both headquartered in Wichita, and meat and grain companies generate boxed product and supply shipments. Hospitals and retail centres on the east side add steady weekly flows.",
      },
      {
        h: "Routes and distances",
        p: "I-35, the Kansas Turnpike, I-135 and I-235 serve the metro. Kansas City is about 200 miles northeast, Oklahoma City about 160 miles south, so Wichita yards work independently of both.",
      },
      {
        h: "Wind and storms",
        p: "The plains are windy and tornado season runs from spring to early summer. Strap stacked bales, keep containers closed, and keep a few days of storage space in reserve.",
      },
    ],
    faq: [
      {
        q: "Do you serve Derby and Newton?",
        a: "Yes, Derby is part of the metro and Newton is about 25 miles north.",
      },
      {
        q: "Can an aircraft supplier sell cardboard?",
        a: "If volume is steady, yes. Separate foam and plastic from the boxes.",
      },
      {
        q: "What about western Kansas?",
        a: "Meatpacking towns like Dodge City are far away, so volume decides.",
      },
    ],
  },
  "georgia/augusta": {
    meta:
      "Cardboard bale pickup and OCC sales in Augusta, GA: Richmond County, Fort Gordon, Masters-week hospitality and I-20 and I-520 freight.",
    intro:
      "Augusta sits on the Savannah River on the South Carolina border, about 150 miles east of Atlanta. The Army, hospitals, manufacturers and one famous golf tournament produce its cardboard.",
    sections: [
      {
        h: "Military and healthcare",
        p: "Fort Gordon, the large Army installation west of the city, has a cyber and signals mission and its contractors send supplies through local docks. Augusta University's medical centre and other hospitals are among the city's biggest institutions.",
      },
      {
        h: "Masters week",
        p: "Each April the Masters golf tournament fills the city with visitors, hotels, caterers and temporary retail. Volume surges for about two weeks, and businesses that plan an extra pickup avoid overflowing bins.",
      },
      {
        h: "Across the river",
        p: "North Augusta and Aiken in South Carolina are part of the same market, and the Savannah River Site lies about 20 miles south of the city. Columbia, South Carolina is about 70 miles east, so yards from either side may reach you.",
      },
      {
        h: "Roads",
        p: "I-20 runs east to Columbia and west to Atlanta, and I-520 loops around the city. Georgia's humid summers make covered bale storage worthwhile.",
      },
    ],
    faq: [
      {
        q: "Can I arrange cardboard collection only for Masters week?",
        a: "Yes. Send the dates, venue and volume.",
      },
      {
        q: "Does Atlanta serve Augusta?",
        a: "Atlanta is 150 miles away, so Augusta usually has its own routes.",
      },
      {
        q: "Is Evans part of the same route?",
        a: "Yes, it is just northwest of Augusta in Columbia County.",
      },
    ],
  },
  "vermont/burlington": {
    meta:
      "Cardboard bale pickup and OCC sales in Burlington, VT: Chittenden County, Essex Junction manufacturing, breweries and Vermont's Universal Recycling Law.",
    intro:
      "Burlington is Vermont's largest city, on Lake Champlain, with a compact mix of university, hospital, brewery and manufacturing users. State law bans recyclables, including cardboard, from the trash.",
    sections: [
      {
        h: "Under the Universal Recycling Law",
        p: "Vermont requires haulers to offer recycling, and corrugated cardboard is a mandatory recyclable that cannot be put in landfill. Businesses in Burlington therefore already separate it, and the question is who collects it and how often.",
      },
      {
        h: "Employers",
        p: "The University of Vermont and its medical centre are the biggest institutions. A large semiconductor plant at Essex Junction and a cluster of food and beverage makers, including brewers and Ben & Jerry's in South Burlington, use many cartons. Retail around Williston and Colchester adds the rest.",
      },
      {
        h: "Roads and borders",
        p: "I-89 links Burlington with Montpelier, about 40 miles southeast, and with the Canadian border to the north. Montreal is roughly 95 miles away, and some freight crosses at the border stations on I-89.",
      },
      {
        h: "Winter",
        p: "Lake-effect snow and long cold spells are routine. Keep bales covered and docks clear. Many Vermont sites are small, so a shared compactor or baler is often the practical option.",
      },
    ],
    faq: [
      {
        q: "Do I need a separate hauler for cardboard?",
        a: "Your trash hauler must offer recycling. A buyer is relevant when you make steady bales.",
      },
      {
        q: "Is Montpelier served from Burlington?",
        a: "Often, as it is about 40 miles away.",
      },
      {
        q: "Does Rutland share the route?",
        a: "Rutland is about 70 miles south, so sometimes.",
      },
    ],
  },
  "new-york/rochester": {
    meta:
      "Cardboard bale pickup and OCC sales in Rochester, NY: Monroe County, imaging and food companies, Thruway freight and lake-effect winter handling.",
    intro:
      "Rochester sits on Lake Ontario, between Buffalo and Syracuse on the Thruway. Imaging and optics firms, food companies and universities generate a steady supply of cardboard.",
    sections: [
      {
        h: "Employers",
        p: "Eastman Kodak, Xerox and Bausch & Lomb built the city's reputation in imaging and optics, and Wegmans is headquartered here. Their suppliers and warehouses, along with the University of Rochester's medical centre, are the larger users.",
      },
      {
        h: "Farms and food",
        p: "Monroe and neighbouring Wayne, Ontario and Genesee counties have fruit and vegetable processors, dairy and wineries from the Finger Lakes. Cartons peak in harvest season.",
      },
      {
        h: "Routes",
        p: "I-90 (the Thruway), I-490, I-390 and the Outer Loop serve the region. Buffalo is about 75 miles west and Syracuse about 85 miles east, so Rochester has its own yards for most requests.",
      },
      {
        h: "Lake-effect snow",
        p: "Snow off Lake Ontario can bury a dock for days. Keep bales covered, clear the approach and keep spare storage in winter.",
      },
    ],
    faq: [
      {
        q: "Do you serve Henrietta and Greece?",
        a: "Yes, they are part of the Rochester routes.",
      },
      {
        q: "Can a winery sell cardboard?",
        a: "Volume is usually small. Pickup is more common.",
      },
      {
        q: "Does the Port of Rochester matter?",
        a: "It handles limited freight. Most volume comes from warehouses and plants.",
      },
    ],
  },
  "alabama/mobile": {
    meta:
      "Cardboard bale pickup and OCC sales in Mobile: Mobile County, the Alabama State Port, Airbus and shipbuilding suppliers, and Gulf humidity.",
    intro:
      "Mobile is Alabama's port city on the Gulf. Shipping, shipbuilding and aircraft assembly drive its cardboard, and the humidity makes dry storage a constant concern.",
    sections: [
      {
        h: "Port and shipbuilding",
        p: "The Alabama State Port Authority runs container, bulk and steel terminals on Mobile Bay, and a large shipyard builds vessels for the Navy and Coast Guard. Warehouses along I-10, I-65 and I-165 handle imports and exports.",
      },
      {
        h: "Aircraft assembly",
        p: "Airbus assembles A320-family aircraft at the Mobile Aeroplex at Brookley, and a network of suppliers has grown around it. Parts arrive in corrugated cartons and crates.",
      },
      {
        h: "Gulf weather",
        p: "Hurricane season runs from June to November. Bales left outdoors in summer rain soak quickly. Store them under cover and on pallets, and expect the yard to reschedule when a storm approaches.",
      },
      {
        h: "Neighbours",
        p: "Pensacola is about 60 miles east, Gulfport about 65 miles west and New Orleans about 145 miles west on I-10. Baldwin County's Daphne and Fairhope, across the bay, are part of the same market.",
      },
    ],
    faq: [
      {
        q: "Does Birmingham serve Mobile?",
        a: "Birmingham is about 260 miles north, so Mobile usually has its own routes.",
      },
      {
        q: "Can the port's tenants ask about bales?",
        a: "Yes, with steady volume.",
      },
      {
        q: "Is Baldwin County included?",
        a: "Yes, send your ZIP and volume.",
      },
    ],
  },
  "north-dakota/bismarck": {
    meta:
      "Cardboard bale pickup and OCC sales in Bismarck: Burleigh and Morton counties, the capital's offices, Mandan industry and I-94 freight.",
    intro:
      "Bismarck is North Dakota's capital, on the Missouri River beside Mandan. It serves as a regional hub for central and western North Dakota, with state government, healthcare, retail and energy supply.",
    sections: [
      {
        h: "A regional supply town",
        p: "Retail and wholesale distributors in Bismarck and Mandan supply farms, towns and oil-field communities across the western half of the state. A refinery operates at Mandan, and the BNSF line runs through the area.",
      },
      {
        h: "Government and healthcare",
        p: "State offices and hospital systems are among the largest local employers, producing steady but modest volumes of flat cardboard.",
      },
      {
        h: "Roads and distances",
        p: "I-94 links Bismarck with Fargo, about 195 miles east, and with Billings, about 400 miles west. I-194 and US-83 serve the city, and the Bakken oil region lies a few hours northwest. Distances are long, so loads are built carefully.",
      },
      {
        h: "Cold winters",
        p: "Winter can bring weeks of subzero weather and blowing snow. Straps get brittle and hydraulics stiffen, so keep balers indoors and plan pickups around forecasts.",
      },
    ],
    faq: [
      {
        q: "Is Minot served from Bismarck?",
        a: "Minot is about 110 miles north, so it depends on volume.",
      },
      {
        q: "What does Mandan count as?",
        a: "It is across the river and part of the Bismarck routes.",
      },
      {
        q: "Can a small shop sell bales?",
        a: "Usually pickup is more realistic. Include your volume.",
      },
    ],
  },
  "oregon/eugene": {
    meta:
      "Cardboard bale pickup and OCC sales in Eugene: Lane County, Springfield, the University of Oregon, wood-products and brewing, and I-5 freight.",
    intro:
      "Eugene is the southern anchor of the Willamette Valley, about 110 miles south of Portland on I-5. Its university, breweries, wood-products plants and nearby farms produce a mix of cardboard.",
    sections: [
      {
        h: "Eugene and Springfield",
        p: "Eugene and Springfield together make up the Lane County metro. The University of Oregon and healthcare employers are among the biggest institutions, and the downtown, the Whiteaker neighbourhood and the 5th Street Market area have restaurants and breweries that discard flattened cartons daily.",
      },
      {
        h: "Wood, food and farms",
        p: "Lane County has long been a wood-products region, with lumber and panel plants in and around Springfield. The Willamette Valley's grass-seed, berry and nursery growers ship from packing sheds, and craft brewers and food makers add case cartons.",
      },
      {
        h: "Roads and ports",
        p: "I-5 runs through Eugene, OR-126 leads west to Florence and east over the Cascades, and US-101 on the coast serves Coos Bay, about 110 miles west, where a deep-water port handles bulk freight. Union Pacific runs the valley rail line.",
      },
      {
        h: "Rain and smoke",
        p: "Winters are wet and summers dry, with late-summer wildfire smoke some years. Keep bales covered from October to May and plan flexible summer pickups.",
      },
    ],
    faq: [
      {
        q: "Does Portland serve Eugene?",
        a: "Portland is about 110 miles north, so Eugene usually has its own yards.",
      },
      {
        q: "Is Corvallis included?",
        a: "It is about 45 miles north, so sometimes.",
      },
      {
        q: "Can a brewery sell cardboard?",
        a: "Volume is usually small, so pickup is common.",
      },
    ],
  },
};
