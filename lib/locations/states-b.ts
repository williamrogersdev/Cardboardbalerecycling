import type { LocationContent } from "./types";

// Indiana through New Jersey, keyed by state slug.
export const statesB: Record<string, LocationContent> = {
  indiana: {
    meta:
      "Cardboard bale pickup and OCC buyback in Indiana: Indianapolis logistics, Fort Wayne, Evansville and the Elkhart RV corridor.",
    intro:
      "Indiana calls itself the Crossroads of America, and its interstate map backs that up. Warehouses, auto suppliers and RV builders make it a strong cardboard state.",
    sections: [
      {
        h: "Four interstates through Indianapolis",
        p: "I-65, I-69, I-70 and I-74 all pass through or near Indianapolis, which also hosts a large FedEx hub. Distribution centers in Plainfield, Whitestown and Greenwood handle freight bound for the Midwest and beyond.",
      },
      {
        h: "RVs, trucks and auto parts",
        p: "Elkhart County builds a large share of the country's recreational vehicles, and component suppliers there ship in cartons. Fort Wayne has a large GM truck plant and its own supplier base.",
      },
      {
        h: "Southern Indiana",
        p: "Evansville sits on the Ohio River, close to Kentucky, with manufacturing and plastics employers. It is closer to Nashville and Louisville than to Indianapolis, so routes may cross state lines.",
      },
    ],
    faq: [
      {
        q: "Do you serve northern Indiana?",
        a: "Yes. Elkhart, South Bend and Fort Wayne are commonly reached by regional yards. Include your town.",
      },
      {
        q: "Can a small shop sell cardboard?",
        a: "If you generate enough to bale regularly. Otherwise ask for pickup of loose cardboard.",
      },
    ],
  },
  iowa: {
    meta:
      "Cardboard bale buyers and pickup in Iowa: Des Moines, Cedar Rapids, Davenport and agricultural plants along I-80 and I-35.",
    intro:
      "Iowa's cardboard comes from food and grain processing as much as retail. Pork, eggs, corn and oats all leave the state in boxes and sacks.",
    sections: [
      {
        h: "Farm-state packaging",
        p: "Pork plants, egg operations and corn mills ship large quantities of boxed product. Cedar Rapids is home to major oat and corn processing, and Des Moines has insurance and financial offices plus distribution centers.",
      },
      {
        h: "The I-80 and I-35 grid",
        p: "I-80 crosses the state east to west, and I-35 runs north from Des Moines. Davenport and the Quad Cities on the Mississippi bring in Illinois-side freight.",
      },
      {
        h: "Harvest and winter planning",
        p: "Autumn harvest raises plant activity, and winter weather can delay trucks. Leave extra storage space.",
      },
    ],
    faq: [
      {
        q: "Does packaging from a meat plant qualify?",
        a: "Dry corrugated that has not been contaminated with product does. Waxed or wet cases are handled differently.",
      },
      {
        q: "Do you cover small Iowa towns?",
        a: "Often through a nearby route. Send your town and volume.",
      },
    ],
  },
  kansas: {
    meta:
      "Cardboard bale pickup and OCC sales in Kansas: Wichita, Overland Park and Kansas City, KS, plus meatpacking towns on the plains.",
    intro:
      "Kansas splits into two cardboard markets: the Kansas City side, tied to Missouri's rail and warehouse network, and the western plains, where meatpacking drives volume.",
    sections: [
      {
        h: "The Kansas City side",
        p: "Overland Park and Kansas City, Kansas, share the metro area with Missouri. Rail yards, I-35, I-70 and I-435 make this a distribution centre, so yards often serve both sides of the state line.",
      },
      {
        h: "Wichita's aircraft industry",
        p: "Wichita has long been known as an aircraft manufacturing city, with Textron Aviation and many suppliers. Aerospace parts ship in protective packaging, with corrugated outer cases.",
      },
      {
        h: "Western Kansas beef",
        p: "Beef plants in the south-west, in towns like Garden City and Dodge City, use many cartons. Distances are long, so sites there are quoted on volume.",
      },
    ],
    faq: [
      {
        q: "Is Kansas City, Kansas the same as Kansas City, Missouri?",
        a: "They share a metro, but they are in different states, and we have a separate page for each. A yard may serve both.",
      },
      {
        q: "How far is Wichita from Kansas City?",
        a: "About 200 miles, so they are usually different routes.",
      },
    ],
  },
  kentucky: {
    meta:
      "Sell cardboard bales or book OCC pickup in Kentucky: Louisville's UPS hub, Lexington, Bowling Green, bourbon country and auto plants.",
    intro:
      "Kentucky's cardboard follows its hubs: UPS Worldport in Louisville, Toyota in Georgetown, the Corvette plant in Bowling Green and the bourbon distilleries between them.",
    sections: [
      {
        h: "Louisville's package economy",
        p: "UPS runs a global air hub at Louisville International, and that draws warehouses, fulfilment and parcel-related businesses along I-65, I-64 and I-71. Plenty of corrugated moves through the area.",
      },
      {
        h: "Bourbon and cartons",
        p: "Distilleries in central Kentucky, along with their bottling and packaging suppliers, use corrugated cartons for finished cases.",
      },
      {
        h: "Bowling Green and the Western Kentucky corridor",
        p: "General Motors builds the Corvette at Bowling Green, and the surrounding industrial parks have automotive suppliers. Nashville is about 65 miles south on I-65.",
      },
    ],
    faq: [
      {
        q: "Do you serve eastern Kentucky?",
        a: "Volume and distance decide. Send your request with the town and bales per month.",
      },
      {
        q: "Could a distillery sell bales?",
        a: "Distilleries with regular shipping volume can ask for a quote.",
      },
    ],
  },
  louisiana: {
    meta:
      "Cardboard bale pickup and OCC sales in Louisiana: New Orleans port, Baton Rouge, Shreveport and humid-climate handling.",
    intro:
      "Louisiana runs on the Mississippi River and the Gulf. Ports, petrochemical plants and food processors create a lot of packaging, and humidity makes bale quality a daily concern.",
    sections: [
      {
        h: "River and Gulf freight",
        p: "The Port of New Orleans and the river's industrial reaches up to Baton Rouge handle containers, bulk goods and chemicals. Warehouses along I-10 and I-12 receive and ship palletised goods.",
      },
      {
        h: "Wet bales lose value",
        p: "Heavy rain and steamy summers mean a bale left on a dock can become a soggy block overnight. Use covered storage, and mind hurricane season from June to November.",
      },
      {
        h: "Shreveport and the north",
        p: "Shreveport, in the northwest corner, is closer to Dallas than New Orleans and often joins East Texas routes.",
      },
    ],
    faq: [
      {
        q: "Does hurricane season stop pickups?",
        a: "It can pause them for several days. Keep spare storage.",
      },
      {
        q: "Do sugar and seafood plants qualify?",
        a: "Dry corrugated yes. Wet-lock or waxed seafood boxes usually don't belong in OCC bales.",
      },
    ],
  },
  maine: {
    meta:
      "Cardboard bale pickup and OCC buyback in Maine: Portland, Lewiston, Bangor, paper-mill country and seafood packaging.",
    intro:
      "Maine has a long paper-making tradition, so the state has a culture of fibre recycling. Today's cardboard comes from seafood shippers, retailers and the Portland area's warehouses.",
    sections: [
      {
        h: "Seafood packaging",
        p: "Lobster and fish shippers rely on boxes that often are waxed or treated against moisture. Waxed cartons are not normal OCC and should be kept out of bales, so separate them at the source.",
      },
      {
        h: "I-95 and I-295 corridor",
        p: "Most population and freight sits along I-95 and I-295 from Kittery to Bangor. Lewiston and Auburn lie off I-95 and are close enough to Portland to share routes.",
      },
      {
        h: "Distance, winter and mud season",
        p: "Northern Maine is far from the coastal yards, and spring thaw can limit heavy trucks on rural roads. Plan pickups with that in mind.",
      },
    ],
    faq: [
      {
        q: "Are Maine yards close to a mill?",
        a: "We do not promise specific mill destinations. The yard that responds will tell you where your bales go.",
      },
      {
        q: "Does a small Maine business need a baler?",
        a: "Not necessarily. Many start with loose pickup.",
      },
    ],
  },
  maryland: {
    meta:
      "Cardboard bale pickup and OCC sales in Maryland: Port of Baltimore, Frederick, Rockville and I-95 corridor warehouses.",
    intro:
      "Maryland packs a port, a biotech corridor and the I-95 warehouse belt into a small state. Baltimore is the centre, with Washington's suburbs on one side and Frederick on the other.",
    sections: [
      {
        h: "Baltimore's port and warehouses",
        p: "The Port of Baltimore handles autos, roll-on cargo and containers, and warehouses in Baltimore County and Anne Arundel County sit close to I-95, I-695 and I-97. Shippers there discard heavy volumes of corrugated.",
      },
      {
        h: "Rockville, Frederick and the I-270 corridor",
        p: "Montgomery County hosts government contractors and biotech companies, and Frederick has labs and distribution. I-270 links them toward Washington.",
      },
      {
        h: "Shore and western Maryland",
        p: "Eastern Shore poultry plants and western Maryland's small manufacturers are farther from the metros, so quotes depend on volume.",
      },
    ],
    faq: [
      {
        q: "Do you cover Washington suburbs in Maryland?",
        a: "Yes. Rockville and neighbouring communities are commonly served by Washington-area yards.",
      },
      {
        q: "Is the port a source of cardboard?",
        a: "The port's cargo handlers and nearby warehouses are, yes.",
      },
    ],
  },
  massachusetts: {
    meta:
      "Cardboard bale pickup and OCC sales in Massachusetts: Boston, Worcester and Springfield, with state disposal bans in mind.",
    intro:
      "Massachusetts bans recyclable cardboard from disposal, so businesses must divert it. Boston's biotech and retail, Worcester's manufacturers and Springfield's distribution all generate it.",
    sections: [
      {
        h: "Disposal bans",
        p: "The state's waste bans cover recyclable paper and cardboard. Haulers and disposal facilities may reject loads with significant cardboard, which makes recycling the practical choice.",
      },
      {
        h: "Greater Boston",
        p: "Boston, Cambridge and the Route 128 and I-495 belts hold biotech, hospital, university and retail users. Tight urban docks often call for compactors or small balers.",
      },
      {
        h: "Worcester and the Pioneer Valley",
        p: "Worcester sits on I-90 and I-290 about 40 miles west of Boston. Springfield, on the Connecticut River, links I-91 and I-90 and serves western Massachusetts and northern Connecticut.",
      },
    ],
    faq: [
      {
        q: "Is cardboard really banned from the trash?",
        a: "Massachusetts disposal bans cover recyclable cardboard. Check MassDEP guidance for your facility.",
      },
      {
        q: "Can an urban restaurant bale cardboard?",
        a: "Space is the limit. Flattened cardboard pickup is more common.",
      },
    ],
  },
  michigan: {
    meta:
      "Cardboard bale pickup and OCC sales in Michigan: Detroit auto suppliers, Grand Rapids, Warren and cross-border freight.",
    intro:
      "Michigan's cardboard is shaped by the auto industry. Assembly plants, thousands of suppliers and the Detroit-Windsor border crossing keep parts and boxes moving.",
    sections: [
      {
        h: "Detroit and the border",
        p: "The Ambassador Bridge is one of the busiest trade crossings in North America, and I-75, I-94 and I-96 funnel freight through Metro Detroit. Warren, Sterling Heights and Troy host many supplier and engineering operations.",
      },
      {
        h: "Grand Rapids and West Michigan",
        p: "Grand Rapids has furniture makers, food producers and the headquarters of the Meijer chain. I-96 and US-131 tie it to Lansing and Detroit.",
      },
      {
        h: "Lake effect winters",
        p: "Heavy snow west of the state coast and in the Upper Peninsula can delay pickups. Cover exterior bale storage.",
      },
    ],
    faq: [
      {
        q: "Do auto suppliers qualify to sell bales?",
        a: "Many do. Corrugated that is dry, uniform and free of plastic gets the best quote.",
      },
      {
        q: "Do you serve the Upper Peninsula?",
        a: "Distance is a factor. Send your volume and location for an answer.",
      },
    ],
  },
  minnesota: {
    meta:
      "Cardboard bale pickup and OCC buyback in Minnesota: Minneapolis, St. Paul, Rochester, food and medical manufacturers.",
    intro:
      "The Twin Cities are home to large food, retail and medical-device companies, so Minnesota produces corrugated at scale. Duluth adds a Great Lakes port.",
    sections: [
      {
        h: "Corporate and food packaging",
        p: "Cargill, General Mills, Target and 3M all have roots here, and their suppliers fill I-94, I-35 and I-494 with freight. Food plants and retail distribution centers dominate.",
      },
      {
        h: "Rochester and the south",
        p: "Rochester, home to Mayo Clinic, sits roughly 85 miles south of the Twin Cities. The surrounding region has agriculture and light manufacturing.",
      },
      {
        h: "Cold changes the routine",
        p: "Subzero temperatures make straps brittle, and snow ruins unprotected bales. Store them under cover from November to March.",
      },
    ],
    faq: [
      {
        q: "Do Minneapolis and St. Paul share yards?",
        a: "Largely yes. The cities are about 10 miles apart.",
      },
      {
        q: "Is Duluth served?",
        a: "Duluth is 150 miles north. Send a request and volume.",
      },
    ],
  },
  mississippi: {
    meta:
      "Cardboard bale pickup and OCC sales in Mississippi: Jackson, Gulfport, Southaven near Memphis, and poultry and auto plants.",
    intro:
      "Mississippi's cardboard comes from its poultry industry, an auto assembly plant near Canton, the Gulf port at Gulfport and DeSoto County's warehouses south of Memphis.",
    sections: [
      {
        h: "Southaven and the Memphis overflow",
        p: "Southaven sits in DeSoto County, immediately south of Memphis, and warehouses there serve the same logistics network as Tennessee. A Memphis yard may be the closest buyer.",
      },
      {
        h: "Poultry and manufacturing",
        p: "Central Mississippi towns host large chicken processors, and the Nissan plant at Canton supports a supplier base around Jackson.",
      },
      {
        h: "Gulf Coast humidity",
        p: "Gulfport and Biloxi are humid for most of the year, and hurricanes have repeatedly disrupted the coast. Keep spare storage.",
      },
    ],
    faq: [
      {
        q: "Which yards serve northern Mississippi?",
        a: "Memphis-area yards are common choices. Others serve Jackson.",
      },
      {
        q: "Can poultry plants sell cardboard?",
        a: "If cartons are dry and free of residue.",
      },
    ],
  },
  missouri: {
    meta:
      "Cardboard bale pickup and OCC sales in Missouri: Kansas City, St. Louis, Springfield and I-70 and I-44 distribution.",
    intro:
      "Missouri holds two big cardboard markets at opposite ends of I-70. Kansas City and St. Louis are both rail hubs with major warehouse districts.",
    sections: [
      {
        h: "St. Louis: beer, rail and the river",
        p: "St. Louis has the Anheuser-Busch brewery, rail yards and river terminals on the Mississippi. I-55, I-64, I-70 and I-44 meet near the city.",
      },
      {
        h: "Kansas City: freight crossroads",
        p: "Kansas City sits at the junction of I-70, I-35 and I-29 and has major rail yards. Its suburbs reach into Kansas.",
      },
      {
        h: "Springfield and the Ozarks",
        p: "Springfield is the hub of southwest Missouri, home to Bass Pro Shops' headquarters and several distribution centres. It is roughly 165 miles from Kansas City and 210 from St. Louis.",
      },
    ],
    faq: [
      {
        q: "How far apart are Kansas City and St. Louis?",
        a: "About 250 miles on I-70, so different yards cover each.",
      },
      {
        q: "Do you serve rural Missouri?",
        a: "Send a request with your town. Volume determines whether baling makes sense.",
      },
    ],
  },
  montana: {
    meta:
      "Cardboard bale pickup and OCC sales in Montana: Billings, Missoula and Great Falls, where distance shapes every route.",
    intro:
      "Montana is large and sparsely populated, so cardboard logistics hinge on distance. Billings, Missoula and Great Falls are the main collection points.",
    sections: [
      {
        h: "Three markets far apart",
        p: "Billings sits on I-90 in the southeast, Missoula in the west near I-90 and US-93, and Great Falls on I-15 in the north-centre. Billings to Missoula is about 340 miles.",
      },
      {
        h: "Refineries, ranches and retail",
        p: "Billings has several oil refineries and a busy medical and retail centre. Missoula is a university town with a growing warehouse base. Agriculture around Great Falls adds supply shipments.",
      },
      {
        h: "Winter storage",
        p: "Snow and extreme cold can close roads and delay trucks. Keep bales dry and plan extra capacity.",
      },
    ],
    faq: [
      {
        q: "Is it worth baling in a small Montana town?",
        a: "Often only with a full trailer load. Tell us your volume.",
      },
      {
        q: "Do Montana yards ship out of state?",
        a: "Often. The nearest mills are outside Montana.",
      },
    ],
  },
  nebraska: {
    meta:
      "Cardboard bale pickup and OCC sales in Nebraska: Omaha, Lincoln, Bellevue and beef-processing towns along I-80.",
    intro:
      "Nebraska's cardboard comes from the Omaha-Lincoln corridor on I-80 and from beef packers and ag processors across the state.",
    sections: [
      {
        h: "Omaha and Bellevue",
        p: "Omaha is a corporate and food hub, home to Union Pacific's headquarters and many food companies. Bellevue sits just south and shares routes.",
      },
      {
        h: "Lincoln and I-80",
        p: "Lincoln lies about 55 miles west of Omaha. I-80 runs the width of the state, and Grand Island and Kearney are major stops along it.",
      },
      {
        h: "Beef and grain",
        p: "Meatpacking plants ship boxed beef, and grain handlers ship supplies. Wet, greasy cardboard should be kept separate.",
      },
    ],
    faq: [
      {
        q: "Do you serve western Nebraska?",
        a: "Distance is long, so volume matters. Send a request.",
      },
      {
        q: "Are Omaha yards connected to Iowa?",
        a: "Council Bluffs is across the river, so some yards serve both.",
      },
    ],
  },
  nevada: {
    meta:
      "Cardboard bale pickup and OCC sales in Nevada: Las Vegas hospitality, Henderson, and Reno's warehouse and industrial park.",
    intro:
      "Nevada has two economies. Las Vegas runs on hospitality and retail. Reno and its industrial park serve as a western distribution hub.",
    sections: [
      {
        h: "Las Vegas and Henderson",
        p: "Resorts, casinos, restaurants and convention exhibitors produce cardboard in bursts. Henderson, southeast of the Strip, has warehouses and light manufacturing. Trade-show tear-downs create large short-term volumes.",
      },
      {
        h: "Reno and the industrial park",
        p: "The Tahoe-Reno Industrial Center east of Reno houses distribution centres and a major battery factory. I-80 connects it to Sacramento and the Bay Area.",
      },
      {
        h: "Desert heat and long stretches",
        p: "Las Vegas and Reno are 440 miles apart, so each has its own yards. Summer heat means shaded storage.",
      },
    ],
    faq: [
      {
        q: "Can trade-show waste be picked up?",
        a: "Yes. Describe the event and the dates and we will pass it on.",
      },
      {
        q: "Do you serve Carson City?",
        a: "Often through Reno-area yards.",
      },
    ],
  },
  "new-hampshire": {
    meta:
      "Cardboard bale pickup and OCC sales in New Hampshire: Manchester, Nashua and Concord along I-93 and the Everett Turnpike.",
    intro:
      "New Hampshire's southern tier, running from Nashua through Manchester to Concord, holds most of its businesses. It shares routes with Massachusetts.",
    sections: [
      {
        h: "I-93 and the Everett Turnpike",
        p: "I-93 and the Everett Turnpike link Nashua, Manchester and Concord. Manchester is about 55 miles from Boston, so Massachusetts yards are often the closest.",
      },
      {
        h: "Manufacturing and retail",
        p: "Southern New Hampshire holds precision manufacturers, electronics and regional distribution. Nashua's border with Massachusetts brings cross-state freight.",
      },
      {
        h: "Seacoast and North Country",
        p: "Portsmouth sits on I-95, and the North Country has long distances and cold winters. Volume decides service.",
      },
    ],
    faq: [
      {
        q: "Will a Massachusetts yard collect in New Hampshire?",
        a: "Often, especially in Nashua and Manchester.",
      },
      {
        q: "Is Concord covered?",
        a: "Yes, usually on the I-93 route north from Manchester.",
      },
    ],
  },
  "new-jersey": {
    meta:
      "Cardboard bale pickup and OCC sales in New Jersey: Newark port freight, Jersey City, Paterson and Turnpike warehouses.",
    intro:
      "New Jersey ranks among the densest freight regions in the country. Port Newark-Elizabeth, the Turnpike and a state recycling mandate put corrugated in constant motion.",
    sections: [
      {
        h: "Port Newark and the Turnpike",
        p: "Port Newark-Elizabeth is the East Coast's busiest container port complex, and warehouses crowd the Turnpike, I-78 and I-80. Shippers move boxed consumer goods all day.",
      },
      {
        h: "Mandatory recycling",
        p: "New Jersey's recycling act requires businesses to separate designated recyclables, and corrugated cardboard is one of them. Check your municipality's rules.",
      },
      {
        h: "Jersey City and Paterson",
        p: "Jersey City faces Manhattan across the Hudson. Paterson, in the north, has older industrial buildings with tight docks.",
      },
    ],
    faq: [
      {
        q: "Does NJ require me to recycle cardboard?",
        a: "Yes, designated recyclables include corrugated cardboard, and local rules may add more.",
      },
      {
        q: "Do New York yards serve New Jersey?",
        a: "Some do, particularly northern Hudson County.",
      },
    ],
  },
};
