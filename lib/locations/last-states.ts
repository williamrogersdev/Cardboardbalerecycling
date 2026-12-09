// One more state-specific FAQ per state page, plus an optional closing section.
export const stateLast: Record<
  string,
  { h?: string; p?: string; q: string; a: string }
> = {
  alabama: {
    h: "Cities and corridors with their own pages",
    p: "Birmingham, Montgomery and Mobile have pages of their own. Birmingham sits at the junction of I-65, I-20 and I-59, Montgomery on I-65 and I-85 about 90 miles south, and Mobile on I-10 near the Gulf. Requests from Huntsville, Tuscaloosa, Auburn and Dothan are routed from whichever of these corridors is closest.",
    q: "Which Alabama sites usually qualify for a bale quote?",
    a: "Auto suppliers, food distributors and warehouses that fill at least a trailer every couple of weeks. Smaller sites are usually offered scheduled pickup instead.",
  },
  alaska: {
    q: "Why is Alaska handled differently from the lower 48?",
    a: "There is no mill in the state, and every pound must be shipped out. That is why bale density, container availability and your storage space matter more here than anywhere else.",
  },
  arizona: {
    q: "How do monsoon storms affect pickups?",
    a: "A strong storm can flood a lot or close a road for a few hours. Yards usually reschedule the same week. Keep bales covered between July and September.",
  },
  arkansas: {
    q: "Is Fayetteville served from Bentonville?",
    a: "Yes. The two are about 30 miles apart on I-49 and are typically on the same northwest Arkansas route.",
  },
  california: {
    h: "Where the four California pages fit",
    p: "Los Angeles covers the port and basin warehouses, with Inland Empire sites close behind. San Francisco covers the Peninsula and city businesses, San Diego the border-trade and biotech areas, and Sacramento the Central Valley's food and state-government sites. If your site is elsewhere, request service with your ZIP and the nearest of these will be used.",
    q: "Are Central Valley farm packers served?",
    a: "Yes, in season. Say the months you run and your peak volume.",
  },
  colorado: {
    q: "Is Fort Collins covered from Denver?",
    a: "Usually, yes. Fort Collins is about 65 miles north on I-25 and is often on a Front Range route.",
  },
  connecticut: {
    q: "Which Connecticut city pages are there?",
    a: "Hartford, New Haven and Stamford each have a page. Hartford sits on I-84 and I-91, New Haven on I-95 and I-91, and Stamford on I-95 near the New York line.",
  },
  delaware: {
    q: "What about Newark, Delaware?",
    a: "Newark is near the Maryland and Pennsylvania lines and is often served from the same yards as Wilmington.",
  },
  florida: {
    h: "A state of four route areas",
    p: "South Florida's routes run from Miami through Fort Lauderdale to Palm Beach. Central Florida centres on Orlando and I-4. The Gulf coast pivots on Tampa Bay, and Northeast Florida on Jacksonville. Requests from the Panhandle and the Keys are handled case by case, depending on volume and distance.",
    q: "Do citrus and produce packers qualify?",
    a: "Clean, dry corrugated does. Waxed and wet-strength boxes should be set apart.",
  },
  georgia: {
    q: "Are Macon and Columbus covered?",
    a: "Yes, from the Atlanta side on I-75 and I-185, depending on volume.",
  },
  hawaii: {
    q: "How is Hilo different from Honolulu?",
    a: "Honolulu and Kapolei have the warehouses and the volume. Hilo is smaller and wetter, so loose or flattened pickups are more common there.",
  },
  idaho: {
    q: "Do you cover Meridian and Nampa?",
    a: "Yes, both are in the Treasure Valley and are on the same routes as Boise.",
  },
  illinois: {
    q: "Is Springfield served from Chicago?",
    a: "Springfield is about 200 miles south, so it usually has its own routes.",
  },
  indiana: {
    q: "What about Gary and the northwest?",
    a: "Northwest Indiana is part of the Chicago freight region. Send your town and volume.",
  },
  iowa: {
    q: "Is Davenport part of the Iowa routes?",
    a: "Davenport is in the Quad Cities, which straddle the Mississippi into Illinois, so a yard on either side may serve you.",
  },
  kansas: {
    q: "Does Overland Park share Kansas City's routes?",
    a: "Yes. It is part of the Kansas City metro, though it has its own page.",
  },
  kentucky: {
    q: "Is Bowling Green served from Louisville?",
    a: "Bowling Green is about 110 miles south on I-65 and is also reachable from Nashville.",
  },
  louisiana: {
    h: "Pages for New Orleans, Baton Rouge and Shreveport",
    p: "New Orleans and Baton Rouge are about 80 miles apart on I-10 and share the river-industrial corridor, but each has separate yards for most routes. Shreveport in the northwest is closer to Texas and Arkansas than to either, and often joins East Texas routes. Lafayette and Lake Charles are served along I-10.",
    q: "Do petrochemical plants qualify?",
    a: "Cardboard from chemical sites needs to be clean and free of residue. Describe what you receive.",
  },
  maine: {
    q: "Is Portland the main Maine route?",
    a: "Yes. Portland, Lewiston and Bangor each have a page, and Portland is the largest market.",
  },
  maryland: {
    q: "Do Maryland yards serve Washington's suburbs?",
    a: "Yes. Rockville and Frederick lie on the I-270 corridor and are usually reached from Washington-area yards.",
  },
  massachusetts: {
    q: "Are waxed cartons banned too?",
    a: "Waxed cardboard is not covered by the state's waste ban, but it also does not go in a regular cardboard bale.",
  },
  michigan: {
    h: "Detroit, Grand Rapids and Warren",
    p: "Detroit is the border and automotive centre. Warren lies north of it in Macomb County and shares its supplier base. Grand Rapids, about 155 miles west, is a separate market built on furniture, food and light manufacturing. Lansing, Flint and Ann Arbor are served from whichever side is closer.",
    q: "Do you serve Flint and Lansing?",
    a: "Yes, depending on volume and distance from the Detroit or Grand Rapids routes.",
  },
  minnesota: {
    q: "Is Duluth served?",
    a: "Duluth is about 150 miles north of the Twin Cities. Send a request with your volume.",
  },
  mississippi: {
    q: "Is Gulfport covered?",
    a: "Yes, along the I-10 and I-110 corridor. Gulfport has its own page.",
  },
  missouri: {
    q: "Do Springfield and Joplin have service?",
    a: "Springfield has a page. Joplin is about 70 miles west on I-44 and is reached from Springfield or Tulsa routes.",
  },
  montana: {
    q: "Is Bozeman served?",
    a: "Bozeman is about 140 miles west of Billings on I-90. Send your volume.",
  },
  nebraska: {
    q: "Is Grand Island covered?",
    a: "Yes, on I-80 between Lincoln and Kearney. Beef and ag plants there often have large volumes.",
  },
  nevada: {
    h: "Las Vegas, Henderson and Reno",
    p: "Las Vegas and Henderson share the southern routes. Reno and Sparks are about 440 miles north, so the two areas have different yards. Carson City, Fernley and the industrial center east of Reno fall in the north, while Pahrump and Mesquite are served from Las Vegas.",
    q: "Is Elko covered?",
    a: "Elko is far from both metros, so volume decides.",
  },
  "new-hampshire": {
    q: "Are Manchester and Nashua one route?",
    a: "Often, since they are about 15 miles apart on the Everett Turnpike.",
  },
  "new-jersey": {
    q: "Do New Jersey counties differ on recycling rules?",
    a: "Yes. The state publishes a county-by-county list of designated recyclables, and your municipality may add more.",
  },
  "new-mexico": {
    q: "Is Santa Fe covered?",
    a: "Yes, usually from Albuquerque, about 60 miles southwest.",
  },
  "new-york": {
    h: "City and upstate pages",
    p: "New York City, Albany, Buffalo and Rochester have pages. Albany sits at the meeting of I-87 and I-90 and serves the Capital Region, Buffalo the Niagara Frontier, and Rochester the Genesee valley. Syracuse and Binghamton lie between and are reached from the closest route.",
    q: "Do Long Island businesses count as New York City?",
    a: "Long Island has its own carters and yards. Send your ZIP and we will route accordingly.",
  },
  "north-carolina": {
    q: "How do coastal sites differ from Piedmont sites?",
    a: "Coastal sites contend with humidity and storms, while Piedmont plants usually have more storage room.",
  },
  "north-dakota": {
    q: "Does Fargo get its own route?",
    a: "Fargo and neighbouring Moorhead, Minnesota, are usually served together.",
  },
  ohio: {
    q: "Which Ohio cities have pages?",
    a: "Columbus, Cleveland and Cincinnati. Other cities such as Toledo, Akron and Dayton are served from the nearest.",
  },
  oklahoma: {
    q: "Is Lawton served?",
    a: "Lawton is about 85 miles southwest of Oklahoma City. Send a request with your volume.",
  },
  oregon: {
    q: "Is Bend covered?",
    a: "Bend is across the Cascades, about 160 miles from Portland, so volume decides.",
  },
  pennsylvania: {
    q: "How about Harrisburg and Scranton?",
    a: "They are served from the nearest of the three main routes, depending on distance and volume.",
  },
  "rhode-island": {
    q: "Are Providence, Warwick and Cranston served together?",
    a: "Usually yes, since they adjoin and sit on I-95 and I-295.",
  },
  "south-carolina": {
    q: "Is Columbia served from Charleston?",
    a: "Columbia is about 115 miles from Charleston, so it has its own routes.",
  },
  "south-dakota": {
    q: "Are Pierre and Brookings served?",
    a: "Yes, on volume. Both are a long way from the Sioux Falls and Rapid City yards.",
  },
  tennessee: {
    q: "Is Chattanooga served?",
    a: "Yes, from the Knoxville or Nashville routes, depending on volume.",
  },
  texas: {
    h: "Cities with their own pages",
    p: "Houston, Dallas, Austin and San Antonio have pages. El Paso, the Rio Grande Valley and the Panhandle are far from all four, so those requests are reviewed individually. East Texas towns such as Tyler and Longview are generally reached from Dallas or Shreveport.",
    q: "How far is the Texas border from San Antonio?",
    a: "Laredo is about 150 miles south on I-35.",
  },
  utah: {
    q: "Is St. George covered?",
    a: "St. George is about 300 miles south of Salt Lake City, so volume decides.",
  },
  vermont: {
    q: "Is Montpelier part of the Burlington routes?",
    a: "Often, since it is about 40 miles away on I-89.",
  },
  virginia: {
    q: "Is Roanoke served?",
    a: "Roanoke is on I-81 in the southwest, so it is reached from there, not from Hampton Roads.",
  },
  washington: {
    q: "Do Yakima and the Tri-Cities have service?",
    a: "Yes, as separate eastern routes, depending on volume and season.",
  },
  "west-virginia": {
    q: "Is Wheeling served?",
    a: "Wheeling is on the Ohio River and is usually reached from Pittsburgh or eastern Ohio yards.",
  },
  wisconsin: {
    q: "Is Eau Claire covered?",
    a: "Eau Claire is about 90 miles east of the Twin Cities, so Minnesota yards may serve it.",
  },
  wyoming: {
    q: "Is Jackson served?",
    a: "Jackson is far from the main routes, so volume and season decide.",
  },
};
