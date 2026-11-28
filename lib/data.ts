import { ServiceOffering, FAQItem, ServiceArea } from "@/types";

export const serviceOfferings: ServiceOffering[] = [
  {
    id: "bale-collection",
    title: "Cardboard Bale Pickup",
    description:
      "Scheduled or on-call pickup of baled corrugated cardboard (OCC) from your facility.",
    features: [
      "Scheduled or on-call pickup options",
      "Suits retail, warehouse, manufacturing, and distribution sites",
      "Pickup frequency matched to your volume and storage space",
      "Regional routing across major US commercial markets",
    ],
    benefits: [
      "Frees up dock and storage space",
      "Keeps cardboard out of your trash containers",
      "Streamlined pickup scheduling",
    ],
    icon: "Truck",
  },
  {
    id: "sell-bales",
    title: "Sell Your Cardboard Bales",
    description:
      "Request a buyback quote for clean, dry, well-packed baled cardboard (OCC).",
    features: [
      "Competitive pricing quoted by grade and volume",
      "Rates reflect grade, bale weight, density, and current market",
      "Clear weighing and payment terms",
      "Free, no-obligation quote request",
    ],
    benefits: [
      "Offsets commercial waste disposal costs",
      "Review full pricing and terms before committing",
    ],
    icon: "DollarSign",
  },
  {
    id: "loose-cardboard",
    title: "Loose Cardboard Pickup",
    description:
      "No baler yet? Arrange container or cart pickup for loose or flattened corrugated cardboard.",
    features: [
      "Container or cart collection for commercial sites",
      "Good fit for lower or moderate cardboard volumes",
      "Easy transition to baling as your volume grows",
    ],
    benefits: [
      "No equipment needed to start recycling",
      "Simple way to separate cardboard from trash",
    ],
    icon: "Settings",
  },
  {
    id: "equipment-rental",
    title: "Baler and Compactor Rental",
    description:
      "Rent or lease a vertical baler, horizontal baler, or compactor sized to your monthly volume.",
    features: [
      "Vertical and horizontal baler options",
      "Clear rental terms, installation, and service options",
      "Sized to your monthly cardboard volume",
    ],
    benefits: [
      "Denser bales take less space",
      "Baled cardboard is easier to transport and sell",
    ],
    icon: "Wrench",
  },
];

export const faqItems: FAQItem[] = [
  {
    id: "who-we-are",
    question: "How does requesting a quote work?",
    answer:
      "Submit your monthly cardboard volume, bale format, and location through our quote form. We review your facility details and follow up with pricing, pickup schedules, and equipment options. Quotes and local service may be coordinated with regional recycling providers.",
    category: "general",
  },
  {
    id: "how-pricing-works",
    question: "How is cardboard bale pricing set?",
    answer:
      "Pricing is quoted based on the grade of the cardboard, how clean and dry the bales are, bale weight and density, monthly volume, location, and the current market for recovered paper.",
    category: "pricing",
  },
  {
    id: "pickup-frequency",
    question: "How often can cardboard be picked up?",
    answer:
      "Pickup schedules are tailored to your volume and storage space. Weekly, bi-weekly, monthly, or on-call pickups are common arrangements.",
    category: "process",
  },
  {
    id: "minimum-volume",
    question: "Is there a minimum volume?",
    answer:
      "Minimums depend on load size and location. Full loads of bales typically qualify for the best pricing, while lower volumes are often served by loose cardboard pickup. Share your monthly volume for a tailored quote.",
    category: "general",
  },
  {
    id: "bale-quality",
    question: "What makes a good cardboard bale?",
    answer:
      "Clean, dry corrugated cardboard (OCC) with little plastic film, foam, wood or food waste mixed in. Wet or contaminated bales are harder to sell and may be priced lower or refused. Tightly packed bales of a consistent size are easier to handle.",
    category: "process",
  },
  {
    id: "equipment-needs",
    question: "Do I need my own baler?",
    answer:
      "No. Loose cardboard pickup is available for facilities without a baler, and vertical or horizontal baler rentals can be arranged as your volume grows.",
    category: "general",
  },
  {
    id: "service-areas",
    question: "Which areas do you cover?",
    answer:
      "We serve commercial and industrial facilities across the United States, with regional pickup and equipment availability based on location.",
    category: "general",
  },
];

export const serviceAreas: ServiceArea[] = [
  {
    state: "California",
    cities: ["Los Angeles", "San Francisco", "San Diego", "Sacramento"],
    active: true,
  },
  {
    state: "Texas",
    cities: ["Houston", "Dallas", "Austin", "San Antonio"],
    active: true,
  },
  {
    state: "Florida",
    cities: ["Miami", "Orlando", "Tampa", "Jacksonville"],
    active: true,
  },
  {
    state: "New York",
    cities: ["New York City", "Albany", "Buffalo", "Rochester"],
    active: true,
  },
  {
    state: "Illinois",
    cities: ["Chicago", "Rockford", "Peoria", "Springfield"],
    active: true,
  },
  {
    state: "Pennsylvania",
    cities: ["Philadelphia", "Pittsburgh", "Allentown"],
    active: true,
  },
  {
    state: "Ohio",
    cities: ["Columbus", "Cleveland", "Cincinnati"],
    active: true,
  },
  {
    state: "Georgia",
    cities: ["Atlanta", "Augusta", "Savannah"],
    active: true,
  },
  {
    state: "North Carolina",
    cities: ["Charlotte", "Raleigh", "Greensboro"],
    active: true,
  },
  {
    state: "Michigan",
    cities: ["Detroit", "Grand Rapids", "Warren"],
    active: true,
  },
  {
    state: "New Jersey",
    cities: ["Newark", "Jersey City", "Paterson"],
    active: true,
  },
  {
    state: "Virginia",
    cities: ["Virginia Beach", "Norfolk", "Richmond"],
    active: true,
  },
  {
    state: "Washington",
    cities: ["Seattle", "Spokane", "Tacoma"],
    active: true,
  },
  {
    state: "Arizona",
    cities: ["Phoenix", "Tucson", "Mesa"],
    active: true,
  },
  {
    state: "Massachusetts",
    cities: ["Boston", "Worcester", "Springfield"],
    active: true,
  },
  {
    state: "Tennessee",
    cities: ["Nashville", "Memphis", "Knoxville"],
    active: true,
  },
  {
    state: "Indiana",
    cities: ["Indianapolis", "Fort Wayne", "Evansville"],
    active: true,
  },
  {
    state: "Missouri",
    cities: ["Kansas City", "St. Louis", "Springfield"],
    active: true,
  },
  {
    state: "Maryland",
    cities: ["Baltimore", "Frederick", "Rockville"],
    active: true,
  },
  {
    state: "Wisconsin",
    cities: ["Milwaukee", "Madison", "Green Bay"],
    active: true,
  },
  {
    state: "Colorado",
    cities: ["Denver", "Colorado Springs", "Aurora"],
    active: true,
  },
  {
    state: "Minnesota",
    cities: ["Minneapolis", "St. Paul", "Rochester"],
    active: true,
  },
  {
    state: "South Carolina",
    cities: ["Charleston", "Columbia", "Greenville"],
    active: true,
  },
  {
    state: "Alabama",
    cities: ["Birmingham", "Montgomery", "Mobile"],
    active: true,
  },
  {
    state: "Louisiana",
    cities: ["New Orleans", "Baton Rouge", "Shreveport"],
    active: true,
  },
  {
    state: "Kentucky",
    cities: ["Louisville", "Lexington", "Bowling Green"],
    active: true,
  },
  {
    state: "Oregon",
    cities: ["Portland", "Eugene", "Salem"],
    active: true,
  },
  {
    state: "Oklahoma",
    cities: ["Oklahoma City", "Tulsa", "Norman"],
    active: true,
  },
  {
    state: "Connecticut",
    cities: ["Hartford", "New Haven", "Stamford"],
    active: true,
  },
  {
    state: "Utah",
    cities: ["Salt Lake City", "West Valley City", "Provo"],
    active: true,
  },
  {
    state: "Iowa",
    cities: ["Des Moines", "Cedar Rapids", "Davenport"],
    active: true,
  },
  {
    state: "Nevada",
    cities: ["Las Vegas", "Henderson", "Reno"],
    active: true,
  },
  {
    state: "Arkansas",
    cities: ["Little Rock", "Fort Smith", "Fayetteville"],
    active: true,
  },
  {
    state: "Mississippi",
    cities: ["Jackson", "Gulfport", "Southaven"],
    active: true,
  },
  {
    state: "Kansas",
    cities: ["Wichita", "Overland Park", "Kansas City"],
    active: true,
  },
  {
    state: "New Mexico",
    cities: ["Albuquerque", "Las Cruces", "Rio Rancho"],
    active: true,
  },
  {
    state: "Nebraska",
    cities: ["Omaha", "Lincoln", "Bellevue"],
    active: true,
  },
  {
    state: "West Virginia",
    cities: ["Charleston", "Huntington", "Morgantown"],
    active: true,
  },
  {
    state: "Idaho",
    cities: ["Boise", "Meridian", "Nampa"],
    active: true,
  },
  {
    state: "Hawaii",
    cities: ["Honolulu", "Pearl City", "Hilo"],
    active: true,
  },
  {
    state: "New Hampshire",
    cities: ["Manchester", "Nashua", "Concord"],
    active: true,
  },
  {
    state: "Maine",
    cities: ["Portland", "Lewiston", "Bangor"],
    active: true,
  },
  {
    state: "Montana",
    cities: ["Billings", "Missoula", "Great Falls"],
    active: true,
  },
  {
    state: "Rhode Island",
    cities: ["Providence", "Warwick", "Cranston"],
    active: true,
  },
  {
    state: "Delaware",
    cities: ["Wilmington", "Dover", "Newark"],
    active: true,
  },
  {
    state: "South Dakota",
    cities: ["Sioux Falls", "Rapid City", "Aberdeen"],
    active: true,
  },
  {
    state: "North Dakota",
    cities: ["Fargo", "Bismarck", "Grand Forks"],
    active: true,
  },
  {
    state: "Alaska",
    cities: ["Anchorage", "Fairbanks", "Juneau"],
    active: true,
  },
  {
    state: "Vermont",
    cities: ["Burlington", "South Burlington", "Rutland"],
    active: true,
  },
  {
    state: "Wyoming",
    cities: ["Cheyenne", "Casper", "Laramie"],
    active: true,
  },
];
