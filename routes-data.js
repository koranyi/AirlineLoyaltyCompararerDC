window.FLIGHT_DATA = {
  "generated": "2026-04-14",
  "sourceNote": "Route snapshots are from Wikipedia airport destination tables; airport coordinates are from OurAirports. Partner inclusion is loyalty-program oriented, not a guarantee that every partner-operated flight earns miles under every fare or marketing carrier.",
  "sources": [
    {
      "label": "DCA airport destination table",
      "url": "https://en.wikipedia.org/wiki/Ronald_Reagan_Washington_National_Airport"
    },
    {
      "label": "IAD airport destination table",
      "url": "https://en.wikipedia.org/wiki/Dulles_International_Airport"
    },
    {
      "label": "OurAirports airport coordinates",
      "url": "https://ourairports.com/data/"
    },
    {
      "label": "American AAdvantage partner airlines",
      "url": "https://www.aa.com/i18n/aadvantage-program/miles/partners/partner-airlines.jsp?pubDate=20250328"
    },
    {
      "label": "United MileagePlus travel partners",
      "url": "https://www.united.com/en/us/fly/mileageplus/partners/travel-partners.html"
    },
    {
      "label": "Delta SkyMiles airline partners",
      "url": "https://www.delta.com/us/en/skymiles/how-to-earn-miles/airline-partners"
    },
    {
      "label": "United and JetBlue Blue Sky loyalty launch",
      "url": "https://news.jetblue.com/latest-news/press-release-details/2025/Blue-Sky-Takes-Flight-JetBlue-and-United-Loyalty-Members-Can-Now-Earn-and-Redeem-Across-Both-Airlines/default.aspx"
    },
    {
      "label": "Star Alliance member-airline snapshot",
      "url": "https://www.aircanada.com/ca/en/aco/home/book/routes-and-partners/star-alliance-and-other-airline-partners/star-alliance.html"
    }
  ],
  "programs": {
    "aa": {
      "name": "American + partners",
      "color": "#c7312d",
      "partners": [
        "Aer Lingus",
        "Alaska Airlines",
        "American Airlines",
        "American Eagle",
        "British Airways",
        "Etihad Airways",
        "Iberia",
        "Porter Airlines",
        "Qatar Airways",
        "Royal Air Maroc",
        "Royal Jordanian"
      ]
    },
    "ua": {
      "name": "United + partners",
      "color": "#007a7a",
      "partners": [
        "Aer Lingus",
        "Air Canada",
        "Air Canada Express",
        "Air China",
        "All Nippon Airways",
        "Austrian Airlines",
        "Avianca",
        "Avianca Costa Rica",
        "Avianca El Salvador",
        "Brussels Airlines",
        "Copa Airlines",
        "EVA Air",
        "EgyptAir",
        "Emirates",
        "Ethiopian Airlines",
        "ITA Airways",
        "JetBlue",
        "Lufthansa",
        "Swiss International Air Lines",
        "TAP Air Portugal",
        "Turkish Airlines",
        "United Airlines",
        "United Express"
      ]
    },
    "dl": {
      "name": "Delta + partners",
      "color": "#245fcf",
      "partners": [
        "Aeroméxico",
        "Air France",
        "Delta Air Lines",
        "Delta Connection",
        "KLM",
        "Korean Air",
        "Saudia",
        "Scandinavian Airlines",
        "Virgin Atlantic",
        "WestJet"
      ]
    }
  },
  "origins": {
    "DCA": {
      "name": "Ronald Reagan Washington National Airport",
      "latitude": 38.8521,
      "longitude": -77.037697,
      "iata": "DCA",
      "municipality": "Washington",
      "country": "US"
    },
    "IAD": {
      "name": "Washington Dulles International Airport",
      "latitude": 38.9445,
      "longitude": -77.455803,
      "iata": "IAD",
      "municipality": "Dulles",
      "country": "US"
    }
  },
  "routes": [
    {
      "origin": "DCA",
      "carrier": "Air Canada Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Ottawa",
      "iata": "YOW",
      "airport": "Ottawa Macdonald-Cartier International Airport",
      "city": "Ottawa",
      "country": "CA",
      "lat": 45.322498,
      "lon": -75.669197,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Air Canada Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Montréal–Trudeau",
      "iata": "YUL",
      "airport": "Montreal / Pierre Elliott Trudeau International Airport",
      "city": "Montréal",
      "country": "CA",
      "lat": 45.467837,
      "lon": -73.742294,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Air Canada Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Toronto–Pearson",
      "iata": "YYZ",
      "airport": "Toronto Pearson International Airport",
      "city": "Toronto",
      "country": "CA",
      "lat": 43.675935,
      "lon": -79.629421,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Alaska Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Los Angeles",
      "iata": "LAX",
      "airport": "Los Angeles International Airport",
      "city": "Los Angeles",
      "country": "US",
      "lat": 33.942501,
      "lon": -118.407997,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Alaska Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Portland (OR)",
      "iata": "PDX",
      "airport": "Portland International Airport",
      "city": "Portland",
      "country": "US",
      "lat": 45.588699,
      "lon": -122.598,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Alaska Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "San Diego",
      "iata": "SAN",
      "airport": "San Diego International Airport",
      "city": "San Diego",
      "country": "US",
      "lat": 32.733601,
      "lon": -117.190002,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Alaska Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Seattle/Tacoma",
      "iata": "SEA",
      "airport": "Seattle–Tacoma International Airport",
      "city": "Seattle",
      "country": "US",
      "lat": 47.447943,
      "lon": -122.310276,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Alaska Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "San Francisco",
      "iata": "SFO",
      "airport": "San Francisco International Airport",
      "city": "San Francisco",
      "country": "US",
      "lat": 37.619806,
      "lon": -122.374821,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Atlanta",
      "iata": "ATL",
      "airport": "Hartsfield Jackson Atlanta International Airport",
      "city": "Atlanta",
      "country": "US",
      "lat": 33.6367,
      "lon": -84.428101,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Hartford",
      "iata": "BDL",
      "airport": "Bradley International Airport",
      "city": "Hartford",
      "country": "US",
      "lat": 41.938555,
      "lon": -72.688016,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Bangor",
      "iata": "BGR",
      "airport": "Bangor International Airport",
      "city": "Bangor",
      "country": "US",
      "lat": 44.806364,
      "lon": -68.826668,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Nashville",
      "iata": "BNA",
      "airport": "Nashville International Airport",
      "city": "Nashville",
      "country": "US",
      "lat": 36.1245,
      "lon": -86.6782,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Boston",
      "iata": "BOS",
      "airport": "Boston Logan International Airport",
      "city": "Boston",
      "country": "US",
      "lat": 42.36197,
      "lon": -71.0079,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Burlington (VT)",
      "iata": "BTV",
      "airport": "Patrick Leahy Burlington International Airport",
      "city": "Burlington",
      "country": "US",
      "lat": 44.471901,
      "lon": -73.153297,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Charleston (SC)",
      "iata": "CHS",
      "airport": "Charleston International Airport",
      "city": "Charleston",
      "country": "US",
      "lat": 32.896159,
      "lon": -80.038151,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Charlotte",
      "iata": "CLT",
      "airport": "Charlotte Douglas International Airport",
      "city": "Charlotte",
      "country": "US",
      "lat": 35.2140007019043,
      "lon": -80.94309997558594,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Dallas/Fort Worth",
      "iata": "DFW",
      "airport": "Dallas Fort Worth International Airport",
      "city": "Dallas-Fort Worth",
      "country": "US",
      "lat": 32.896801,
      "lon": -97.038002,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Fort Lauderdale",
      "iata": "FLL",
      "airport": "Fort Lauderdale Hollywood International Airport",
      "city": "Fort Lauderdale",
      "country": "US",
      "lat": 26.072599,
      "lon": -80.152702,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Indianapolis",
      "iata": "IND",
      "airport": "Indianapolis International Airport",
      "city": "Indianapolis",
      "country": "US",
      "lat": 39.7173,
      "lon": -86.294403,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Jacksonville (FL)",
      "iata": "JAX",
      "airport": "Jacksonville International Airport",
      "city": "Jacksonville",
      "country": "US",
      "lat": 30.492469,
      "lon": -81.687813,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Las Vegas",
      "iata": "LAS",
      "airport": "Harry Reid International Airport",
      "city": "Las Vegas",
      "country": "US",
      "lat": 36.083361,
      "lon": -115.151817,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Los Angeles",
      "iata": "LAX",
      "airport": "Los Angeles International Airport",
      "city": "Los Angeles",
      "country": "US",
      "lat": 33.942501,
      "lon": -118.407997,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "New York–LaGuardia",
      "iata": "LGA",
      "airport": "LaGuardia Airport",
      "city": "New York",
      "country": "US",
      "lat": 40.777199,
      "lon": -73.872597,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Kansas City",
      "iata": "MCI",
      "airport": "Kansas City International Airport",
      "city": "Kansas City",
      "country": "US",
      "lat": 39.301699,
      "lon": -94.713893,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Orlando",
      "iata": "MCO",
      "airport": "Orlando International Airport",
      "city": "Orlando",
      "country": "US",
      "lat": 28.429399490356445,
      "lon": -81.30899810791016,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Miami",
      "iata": "MIA",
      "airport": "Miami International Airport",
      "city": "Miami",
      "country": "US",
      "lat": 25.796011,
      "lon": -80.289751,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "New Orleans",
      "iata": "MSY",
      "airport": "Louis Armstrong New Orleans International Airport",
      "city": "New Orleans",
      "country": "US",
      "lat": 29.993401,
      "lon": -90.264673,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Nassau",
      "iata": "NAS",
      "airport": "Lynden Pindling International Airport",
      "city": "Nassau",
      "country": "BS",
      "lat": 25.039,
      "lon": -77.466202,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Chicago–O'Hare",
      "iata": "ORD",
      "airport": "Chicago O'Hare International Airport",
      "city": "Chicago",
      "country": "US",
      "lat": 41.9786,
      "lon": -87.9048,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "West Palm Beach",
      "iata": "PBI",
      "airport": "Palm Beach International Airport",
      "city": "West Palm Beach",
      "country": "US",
      "lat": 26.683201,
      "lon": -80.095596,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Phoenix–Sky Harbor",
      "iata": "PHX",
      "airport": "Phoenix Sky Harbor International Airport",
      "city": "Phoenix",
      "country": "US",
      "lat": 33.435302,
      "lon": -112.005905,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Pittsburgh",
      "iata": "PIT",
      "airport": "Pittsburgh International Airport",
      "city": "Pittsburgh",
      "country": "US",
      "lat": 40.491501,
      "lon": -80.232903,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Providence",
      "iata": "PVD",
      "airport": "Rhode Island T. F. Green International Airport",
      "city": "Providence/Warwick",
      "country": "US",
      "lat": 41.725038,
      "lon": -71.425668,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Portland (ME)",
      "iata": "PWM",
      "airport": "Portland International Jetport",
      "city": "Portland",
      "country": "US",
      "lat": 43.646198,
      "lon": -70.309303,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Raleigh/Durham",
      "iata": "RDU",
      "airport": "Raleigh-Durham International Airport",
      "city": "Raleigh/Durham",
      "country": "US",
      "lat": 35.878659,
      "lon": -78.7873,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Fort Myers",
      "iata": "RSW",
      "airport": "Southwest Florida International Airport",
      "city": "Fort Myers",
      "country": "US",
      "lat": 26.534685,
      "lon": -81.752816,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "San Antonio",
      "iata": "SAT",
      "airport": "San Antonio International Airport",
      "city": "San Antonio",
      "country": "US",
      "lat": 29.533701,
      "lon": -98.469803,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Sarasota",
      "iata": "SRQ",
      "airport": "Sarasota Bradenton International Airport",
      "city": "Sarasota/Bradenton",
      "country": "US",
      "lat": 27.394631,
      "lon": -82.554359,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "St. Louis",
      "iata": "STL",
      "airport": "St. Louis Lambert International Airport",
      "city": "St Louis",
      "country": "US",
      "lat": 38.748697,
      "lon": -90.370003,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Syracuse",
      "iata": "SYR",
      "airport": "Syracuse Hancock International Airport",
      "city": "Syracuse",
      "country": "US",
      "lat": 43.11119842529297,
      "lon": -76.1063003540039,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Tampa",
      "iata": "TPA",
      "airport": "Tampa International Airport",
      "city": "Tampa",
      "country": "US",
      "lat": 27.9755,
      "lon": -82.533203,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Destin/Fort Walton Beach",
      "iata": "VPS",
      "airport": "Destin-Fort Walton Beach Airport",
      "city": "Valparaiso",
      "country": "US",
      "lat": 30.481315,
      "lon": -86.515839,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Nantucket",
      "iata": "ACK",
      "airport": "Nantucket Memorial Airport",
      "city": "Nantucket",
      "country": "US",
      "lat": 41.25310135,
      "lon": -70.06020355,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Augusta (GA)",
      "iata": "AGS",
      "airport": "Augusta Regional At Bush Field",
      "city": "Augusta",
      "country": "US",
      "lat": 33.3699,
      "lon": -81.9645,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Albany (NY)",
      "iata": "ALB",
      "airport": "Albany International Airport",
      "city": "Albany",
      "country": "US",
      "lat": 42.748299,
      "lon": -73.801697,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Atlanta",
      "iata": "ATL",
      "airport": "Hartsfield Jackson Atlanta International Airport",
      "city": "Atlanta",
      "country": "US",
      "lat": 33.6367,
      "lon": -84.428101,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Asheville",
      "iata": "AVL",
      "airport": "Asheville Regional Airport",
      "city": "Asheville",
      "country": "US",
      "lat": 35.435488,
      "lon": -82.541853,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Hartford",
      "iata": "BDL",
      "airport": "Bradley International Airport",
      "city": "Hartford",
      "country": "US",
      "lat": 41.938555,
      "lon": -72.688016,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Bangor",
      "iata": "BGR",
      "airport": "Bangor International Airport",
      "city": "Bangor",
      "country": "US",
      "lat": 44.806364,
      "lon": -68.826668,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Birmingham (AL)",
      "iata": "BHM",
      "airport": "Birmingham-Shuttlesworth International Airport",
      "city": "Birmingham",
      "country": "US",
      "lat": 33.562877,
      "lon": -86.750712,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Nashville",
      "iata": "BNA",
      "airport": "Nashville International Airport",
      "city": "Nashville",
      "country": "US",
      "lat": 36.1245,
      "lon": -86.6782,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Boston",
      "iata": "BOS",
      "airport": "Boston Logan International Airport",
      "city": "Boston",
      "country": "US",
      "lat": 42.36197,
      "lon": -71.0079,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Baton Rouge",
      "iata": "BTR",
      "airport": "Baton Rouge Metropolitan Airport",
      "city": "Baton Rouge",
      "country": "US",
      "lat": 30.533199,
      "lon": -91.149597,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Burlington (VT)",
      "iata": "BTV",
      "airport": "Patrick Leahy Burlington International Airport",
      "city": "Burlington",
      "country": "US",
      "lat": 44.471901,
      "lon": -73.153297,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Buffalo",
      "iata": "BUF",
      "airport": "Buffalo Niagara International Airport",
      "city": "Buffalo",
      "country": "US",
      "lat": 42.940498,
      "lon": -78.732201,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Columbia (SC)",
      "iata": "CAE",
      "airport": "Columbia Metropolitan Airport",
      "city": "Columbia",
      "country": "US",
      "lat": 33.938172,
      "lon": -81.123022,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Akron/Canton",
      "iata": "CAK",
      "airport": "Akron Canton Regional Airport",
      "city": "Akron",
      "country": "US",
      "lat": 40.916099548339844,
      "lon": -81.44219970703125,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Chattanooga",
      "iata": "CHA",
      "airport": "Chattanooga Metropolitan Airport (Lovell Field)",
      "city": "Chattanooga",
      "country": "US",
      "lat": 35.035301,
      "lon": -85.203796,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Charleston (SC)",
      "iata": "CHS",
      "airport": "Charleston International Airport",
      "city": "Charleston",
      "country": "US",
      "lat": 32.896159,
      "lon": -80.038151,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Cedar Rapids/Iowa City",
      "iata": "CID",
      "airport": "The Eastern Iowa Airport",
      "city": "Cedar Rapids",
      "country": "US",
      "lat": 41.884701,
      "lon": -91.7108,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Cleveland",
      "iata": "CLE",
      "airport": "Cleveland Hopkins International Airport",
      "city": "Cleveland",
      "country": "US",
      "lat": 41.411701,
      "lon": -81.8498,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Charlotte",
      "iata": "CLT",
      "airport": "Charlotte Douglas International Airport",
      "city": "Charlotte",
      "country": "US",
      "lat": 35.2140007019043,
      "lon": -80.94309997558594,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Columbus–Glenn",
      "iata": "CMH",
      "airport": "John Glenn Columbus International Airport",
      "city": "Columbus",
      "country": "US",
      "lat": 39.998001,
      "lon": -82.891899,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Charleston (WV)",
      "iata": "CRW",
      "airport": "Yeager Airport",
      "city": "Charleston",
      "country": "US",
      "lat": 38.3731,
      "lon": -81.593201,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Cincinnati",
      "iata": "CVG",
      "airport": "Cincinnati Northern Kentucky International Airport",
      "city": "Cincinnati / Covington",
      "country": "US",
      "lat": 39.048801,
      "lon": -84.667801,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Dayton",
      "iata": "DAY",
      "airport": "James M. Cox Dayton International Airport",
      "city": "Dayton",
      "country": "US",
      "lat": 39.902401,
      "lon": -84.219398,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Des Moines",
      "iata": "DSM",
      "airport": "Des Moines International Airport",
      "city": "Des Moines",
      "country": "US",
      "lat": 41.534027,
      "lon": -93.656719,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Detroit",
      "iata": "DTW",
      "airport": "Detroit Metropolitan Wayne County Airport",
      "city": "Detroit",
      "country": "US",
      "lat": 42.21377,
      "lon": -83.353786,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Panama City (FL)",
      "iata": "ECP",
      "airport": "Northwest Florida Beaches International Airport",
      "city": "Panama City Beach",
      "country": "US",
      "lat": 30.357106,
      "lon": -85.795414,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Key West",
      "iata": "EYW",
      "airport": "Key West International Airport",
      "city": "Key West",
      "country": "US",
      "lat": 24.556119,
      "lon": -81.759579,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Grand Rapids",
      "iata": "GRR",
      "airport": "Gerald R. Ford International Airport",
      "city": "Grand Rapids",
      "country": "US",
      "lat": 42.880798,
      "lon": -85.522797,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Greensboro",
      "iata": "GSO",
      "airport": "Piedmont Triad International Airport",
      "city": "Greensboro",
      "country": "US",
      "lat": 36.09937,
      "lon": -79.937262,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Greenville/Spartanburg",
      "iata": "GSP",
      "airport": "Greenville-Spartanburg International Airport",
      "city": "Greenville/Greer/Spartanburg",
      "country": "US",
      "lat": 34.895699,
      "lon": -82.218903,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Hilton Head",
      "iata": "HHH",
      "airport": "Hilton Head Airport",
      "city": "Hilton Head Island",
      "country": "US",
      "lat": 32.2244,
      "lon": -80.697502,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "White Plains",
      "iata": "HPN",
      "airport": "Westchester County Airport",
      "city": "White Plains",
      "country": "US",
      "lat": 41.06700134277344,
      "lon": -73.70760345458984,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Huntsville",
      "iata": "HSV",
      "airport": "Huntsville International Airport",
      "city": "Huntsville",
      "country": "US",
      "lat": 34.636244,
      "lon": -86.774378,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Hyannis",
      "iata": "HYA",
      "airport": "Cape Cod Gateway Airport",
      "city": "Hyannis",
      "country": "US",
      "lat": 41.6693,
      "lon": -70.280403,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Houston–Intercontinental",
      "iata": "IAH",
      "airport": "George Bush Intercontinental Airport",
      "city": "Houston",
      "country": "US",
      "lat": 29.9844,
      "lon": -95.3414,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Wichita",
      "iata": "ICT",
      "airport": "Wichita Dwight D. Eisenhower National Airport",
      "city": "Wichita",
      "country": "US",
      "lat": 37.650314,
      "lon": -97.428583,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Wilmington (NC)",
      "iata": "ILM",
      "airport": "Wilmington International Airport",
      "city": "Wilmington",
      "country": "US",
      "lat": 34.272345,
      "lon": -77.905117,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Indianapolis",
      "iata": "IND",
      "airport": "Indianapolis International Airport",
      "city": "Indianapolis",
      "country": "US",
      "lat": 39.7173,
      "lon": -86.294403,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Jackson (MS)",
      "iata": "JAN",
      "airport": "Jackson-Medgar Wiley Evers International Airport",
      "city": "Jackson",
      "country": "US",
      "lat": 32.311199,
      "lon": -90.075897,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Jacksonville (FL)",
      "iata": "JAX",
      "airport": "Jacksonville International Airport",
      "city": "Jacksonville",
      "country": "US",
      "lat": 30.492469,
      "lon": -81.687813,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "New York–JFK",
      "iata": "JFK",
      "airport": "John F. Kennedy International Airport",
      "city": "New York",
      "country": "US",
      "lat": 40.639447,
      "lon": -73.779317,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Lansing",
      "iata": "LAN",
      "airport": "Capital Region International Airport",
      "city": "Lansing",
      "country": "US",
      "lat": 42.777582,
      "lon": -84.585721,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "New York–LaGuardia",
      "iata": "LGA",
      "airport": "LaGuardia Airport",
      "city": "New York",
      "country": "US",
      "lat": 40.777199,
      "lon": -73.872597,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Little Rock",
      "iata": "LIT",
      "airport": "Bill & Hillary Clinton National Airport/Adams Field",
      "city": "Little Rock",
      "country": "US",
      "lat": 34.729222,
      "lon": -92.223591,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Kansas City",
      "iata": "MCI",
      "airport": "Kansas City International Airport",
      "city": "Kansas City",
      "country": "US",
      "lat": 39.301699,
      "lon": -94.713893,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Memphis",
      "iata": "MEM",
      "airport": "Memphis International Airport",
      "city": "Memphis",
      "country": "US",
      "lat": 35.043845,
      "lon": -89.97634,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Montgomery",
      "iata": "MGM",
      "airport": "Montgomery Regional (Dannelly Field) Airport",
      "city": "Montgomery",
      "country": "US",
      "lat": 32.300598,
      "lon": -86.393997,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Manchester (NH)",
      "iata": "MHT",
      "airport": "Manchester-Boston Regional Airport",
      "city": "Manchester",
      "country": "US",
      "lat": 42.932598,
      "lon": -71.435699,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Milwaukee",
      "iata": "MKE",
      "airport": "General Mitchell International Airport",
      "city": "Milwaukee",
      "country": "US",
      "lat": 42.947201,
      "lon": -87.896599,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Madison",
      "iata": "MSN",
      "airport": "Dane County Regional Truax Field",
      "city": "Madison",
      "country": "US",
      "lat": 43.1399,
      "lon": -89.337502,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Minneapolis/St. Paul",
      "iata": "MSP",
      "airport": "Minneapolis–Saint Paul International Airport / Wold–Chamberlain Field",
      "city": "Minneapolis",
      "country": "US",
      "lat": 44.880081,
      "lon": -93.221741,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "New Orleans",
      "iata": "MSY",
      "airport": "Louis Armstrong New Orleans International Airport",
      "city": "New Orleans",
      "country": "US",
      "lat": 29.993401,
      "lon": -90.264673,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Martha's Vineyard",
      "iata": "MVY",
      "airport": "Martha's Vineyard Airport",
      "city": "Martha's Vineyard",
      "country": "US",
      "lat": 41.3931007385,
      "lon": -70.6143035889,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Myrtle Beach",
      "iata": "MYR",
      "airport": "Myrtle Beach International Airport",
      "city": "Myrtle Beach",
      "country": "US",
      "lat": 33.679699,
      "lon": -78.928299,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Nassau",
      "iata": "NAS",
      "airport": "Lynden Pindling International Airport",
      "city": "Nassau",
      "country": "BS",
      "lat": 25.039,
      "lon": -77.466202,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Oklahoma City",
      "iata": "OKC",
      "airport": "OKC Will Rogers World Airport",
      "city": "Oklahoma City",
      "country": "US",
      "lat": 35.393388,
      "lon": -97.598248,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Chicago–O'Hare",
      "iata": "ORD",
      "airport": "Chicago O'Hare International Airport",
      "city": "Chicago",
      "country": "US",
      "lat": 41.9786,
      "lon": -87.9048,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Norfolk",
      "iata": "ORF",
      "airport": "Norfolk International Airport",
      "city": "Norfolk",
      "country": "US",
      "lat": 36.895341,
      "lon": -76.201,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Philadelphia",
      "iata": "PHL",
      "airport": "Philadelphia International Airport",
      "city": "Philadelphia",
      "country": "US",
      "lat": 39.871899,
      "lon": -75.241096,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Pittsburgh",
      "iata": "PIT",
      "airport": "Pittsburgh International Airport",
      "city": "Pittsburgh",
      "country": "US",
      "lat": 40.491501,
      "lon": -80.232903,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Pensacola",
      "iata": "PNS",
      "airport": "Pensacola International Airport",
      "city": "Pensacola",
      "country": "US",
      "lat": 30.472718,
      "lon": -87.186639,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Providence",
      "iata": "PVD",
      "airport": "Rhode Island T. F. Green International Airport",
      "city": "Providence/Warwick",
      "country": "US",
      "lat": 41.725038,
      "lon": -71.425668,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Portland (ME)",
      "iata": "PWM",
      "airport": "Portland International Jetport",
      "city": "Portland",
      "country": "US",
      "lat": 43.646198,
      "lon": -70.309303,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Raleigh/Durham",
      "iata": "RDU",
      "airport": "Raleigh-Durham International Airport",
      "city": "Raleigh/Durham",
      "country": "US",
      "lat": 35.878659,
      "lon": -78.7873,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Rochester (NY)",
      "iata": "ROC",
      "airport": "Frederick Douglass Greater Rochester International Airport",
      "city": "Rochester",
      "country": "US",
      "lat": 43.1189,
      "lon": -77.672401,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Savannah",
      "iata": "SAV",
      "airport": "Savannah Hilton Head International Airport",
      "city": "Savannah",
      "country": "US",
      "lat": 32.126591,
      "lon": -81.19998,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Louisville",
      "iata": "SDF",
      "airport": "Louisville Muhammad Ali International Airport",
      "city": "Louisville",
      "country": "US",
      "lat": 38.1706,
      "lon": -85.735076,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "St. Louis",
      "iata": "STL",
      "airport": "St. Louis Lambert International Airport",
      "city": "St Louis",
      "country": "US",
      "lat": 38.748697,
      "lon": -90.370003,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Syracuse",
      "iata": "SYR",
      "airport": "Syracuse Hancock International Airport",
      "city": "Syracuse",
      "country": "US",
      "lat": 43.11119842529297,
      "lon": -76.1063003540039,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Tallahassee",
      "iata": "TLH",
      "airport": "Tallahassee International Airport",
      "city": "Tallahassee",
      "country": "US",
      "lat": 30.401209,
      "lon": -84.35433,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Tulsa",
      "iata": "TUL",
      "airport": "Tulsa International Airport",
      "city": "Tulsa",
      "country": "US",
      "lat": 36.197084,
      "lon": -95.886225,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Traverse City",
      "iata": "TVC",
      "airport": "Cherry Capital Airport",
      "city": "Traverse City",
      "country": "US",
      "lat": 44.741402,
      "lon": -85.582199,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Knoxville",
      "iata": "TYS",
      "airport": "McGhee Tyson Airport",
      "city": "Knoxville/Maryville",
      "country": "US",
      "lat": 35.811001,
      "lon": -83.994003,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Destin/Fort Walton Beach",
      "iata": "VPS",
      "airport": "Destin-Fort Walton Beach Airport",
      "city": "Valparaiso",
      "country": "US",
      "lat": 30.481315,
      "lon": -86.515839,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Fayetteville/Bentonville",
      "iata": "XNA",
      "airport": "Northwest Arkansas National Airport",
      "city": "Fayetteville/Springdale/Rogers",
      "country": "US",
      "lat": 36.281898,
      "lon": -94.306801,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Halifax",
      "iata": "YHZ",
      "airport": "Halifax / Stanfield International Airport",
      "city": "Halifax",
      "country": "CA",
      "lat": 44.8807983398,
      "lon": -63.5085983276,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Toronto–Pearson",
      "iata": "YYZ",
      "airport": "Toronto Pearson International Airport",
      "city": "Toronto",
      "country": "CA",
      "lat": 43.675935,
      "lon": -79.629421,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Delta Air Lines",
      "programs": [
        "dl"
      ],
      "destLabel": "Atlanta",
      "iata": "ATL",
      "airport": "Hartsfield Jackson Atlanta International Airport",
      "city": "Atlanta",
      "country": "US",
      "lat": 33.6367,
      "lon": -84.428101,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Delta Air Lines",
      "programs": [
        "dl"
      ],
      "destLabel": "Detroit",
      "iata": "DTW",
      "airport": "Detroit Metropolitan Wayne County Airport",
      "city": "Detroit",
      "country": "US",
      "lat": 42.21377,
      "lon": -83.353786,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Delta Air Lines",
      "programs": [
        "dl"
      ],
      "destLabel": "Los Angeles",
      "iata": "LAX",
      "airport": "Los Angeles International Airport",
      "city": "Los Angeles",
      "country": "US",
      "lat": 33.942501,
      "lon": -118.407997,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Delta Air Lines",
      "programs": [
        "dl"
      ],
      "destLabel": "Orlando",
      "iata": "MCO",
      "airport": "Orlando International Airport",
      "city": "Orlando",
      "country": "US",
      "lat": 28.429399490356445,
      "lon": -81.30899810791016,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Delta Air Lines",
      "programs": [
        "dl"
      ],
      "destLabel": "Miami",
      "iata": "MIA",
      "airport": "Miami International Airport",
      "city": "Miami",
      "country": "US",
      "lat": 25.796011,
      "lon": -80.289751,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Delta Air Lines",
      "programs": [
        "dl"
      ],
      "destLabel": "Minneapolis/St. Paul",
      "iata": "MSP",
      "airport": "Minneapolis–Saint Paul International Airport / Wold–Chamberlain Field",
      "city": "Minneapolis",
      "country": "US",
      "lat": 44.880081,
      "lon": -93.221741,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Delta Air Lines",
      "programs": [
        "dl"
      ],
      "destLabel": "Seattle/Tacoma",
      "iata": "SEA",
      "airport": "Seattle–Tacoma International Airport",
      "city": "Seattle",
      "country": "US",
      "lat": 47.447943,
      "lon": -122.310276,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Delta Air Lines",
      "programs": [
        "dl"
      ],
      "destLabel": "Salt Lake City",
      "iata": "SLC",
      "airport": "Salt Lake City International Airport",
      "city": "Salt Lake City",
      "country": "US",
      "lat": 40.78886,
      "lon": -111.979866,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Delta Connection",
      "programs": [
        "dl"
      ],
      "destLabel": "Nashville",
      "iata": "BNA",
      "airport": "Nashville International Airport",
      "city": "Nashville",
      "country": "US",
      "lat": 36.1245,
      "lon": -86.6782,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Delta Connection",
      "programs": [
        "dl"
      ],
      "destLabel": "Boston",
      "iata": "BOS",
      "airport": "Boston Logan International Airport",
      "city": "Boston",
      "country": "US",
      "lat": 42.36197,
      "lon": -71.0079,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Delta Connection",
      "programs": [
        "dl"
      ],
      "destLabel": "Cincinnati",
      "iata": "CVG",
      "airport": "Cincinnati Northern Kentucky International Airport",
      "city": "Cincinnati / Covington",
      "country": "US",
      "lat": 39.048801,
      "lon": -84.667801,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Delta Connection",
      "programs": [
        "dl"
      ],
      "destLabel": "New York–JFK",
      "iata": "JFK",
      "airport": "John F. Kennedy International Airport",
      "city": "New York",
      "country": "US",
      "lat": 40.639447,
      "lon": -73.779317,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Delta Connection",
      "programs": [
        "dl"
      ],
      "destLabel": "Lexington",
      "iata": "LEX",
      "airport": "Blue Grass Airport",
      "city": "Lexington",
      "country": "US",
      "lat": 38.035066,
      "lon": -84.606738,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Delta Connection",
      "programs": [
        "dl"
      ],
      "destLabel": "New York–LaGuardia",
      "iata": "LGA",
      "airport": "LaGuardia Airport",
      "city": "New York",
      "country": "US",
      "lat": 40.777199,
      "lon": -73.872597,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Delta Connection",
      "programs": [
        "dl"
      ],
      "destLabel": "Madison",
      "iata": "MSN",
      "airport": "Dane County Regional Truax Field",
      "city": "Madison",
      "country": "US",
      "lat": 43.1399,
      "lon": -89.337502,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Delta Connection",
      "programs": [
        "dl"
      ],
      "destLabel": "Omaha",
      "iata": "OMA",
      "airport": "Eppley Airfield",
      "city": "Omaha",
      "country": "US",
      "lat": 41.3032,
      "lon": -95.894096,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "Delta Connection",
      "programs": [
        "dl"
      ],
      "destLabel": "Raleigh/Durham",
      "iata": "RDU",
      "airport": "Raleigh-Durham International Airport",
      "city": "Raleigh/Durham",
      "country": "US",
      "lat": 35.878659,
      "lon": -78.7873,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "JetBlue",
      "programs": [
        "ua"
      ],
      "destLabel": "Nantucket",
      "iata": "ACK",
      "airport": "Nantucket Memorial Airport",
      "city": "Nantucket",
      "country": "US",
      "lat": 41.25310135,
      "lon": -70.06020355,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "JetBlue",
      "programs": [
        "ua"
      ],
      "destLabel": "Boston",
      "iata": "BOS",
      "airport": "Boston Logan International Airport",
      "city": "Boston",
      "country": "US",
      "lat": 42.36197,
      "lon": -71.0079,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "JetBlue",
      "programs": [
        "ua"
      ],
      "destLabel": "Fort Lauderdale",
      "iata": "FLL",
      "airport": "Fort Lauderdale Hollywood International Airport",
      "city": "Fort Lauderdale",
      "country": "US",
      "lat": 26.072599,
      "lon": -80.152702,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "JetBlue",
      "programs": [
        "ua"
      ],
      "destLabel": "New York–JFK",
      "iata": "JFK",
      "airport": "John F. Kennedy International Airport",
      "city": "New York",
      "country": "US",
      "lat": 40.639447,
      "lon": -73.779317,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "JetBlue",
      "programs": [
        "ua"
      ],
      "destLabel": "Orlando",
      "iata": "MCO",
      "airport": "Orlando International Airport",
      "city": "Orlando",
      "country": "US",
      "lat": 28.429399490356445,
      "lon": -81.30899810791016,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "JetBlue",
      "programs": [
        "ua"
      ],
      "destLabel": "Martha's Vineyard",
      "iata": "MVY",
      "airport": "Martha's Vineyard Airport",
      "city": "Martha's Vineyard",
      "country": "US",
      "lat": 41.3931007385,
      "lon": -70.6143035889,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "DCA",
      "carrier": "JetBlue",
      "programs": [
        "ua"
      ],
      "destLabel": "West Palm Beach",
      "iata": "PBI",
      "airport": "Palm Beach International Airport",
      "city": "West Palm Beach",
      "country": "US",
      "lat": 26.683201,
      "lon": -80.095596,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "JetBlue",
      "programs": [
        "ua"
      ],
      "destLabel": "San Juan",
      "iata": "SJU",
      "airport": "Luis Munoz Marin International Airport",
      "city": "San Juan",
      "country": "PR",
      "lat": 18.4394,
      "lon": -66.001801,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Denver",
      "iata": "DEN",
      "airport": "Denver International Airport",
      "city": "Denver",
      "country": "US",
      "lat": 39.860027,
      "lon": -104.673792,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Houston–Intercontinental",
      "iata": "IAH",
      "airport": "George Bush Intercontinental Airport",
      "city": "Houston",
      "country": "US",
      "lat": 29.9844,
      "lon": -95.3414,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Chicago–O'Hare",
      "iata": "ORD",
      "airport": "Chicago O'Hare International Airport",
      "city": "Chicago",
      "country": "US",
      "lat": 41.9786,
      "lon": -87.9048,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "San Francisco",
      "iata": "SFO",
      "airport": "San Francisco International Airport",
      "city": "San Francisco",
      "country": "US",
      "lat": 37.619806,
      "lon": -122.374821,
      "status": []
    },
    {
      "origin": "DCA",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Newark",
      "iata": "EWR",
      "airport": "Newark Liberty International Airport",
      "city": "Newark",
      "country": "US",
      "lat": 40.6894,
      "lon": -74.170545,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Aer Lingus",
      "programs": [
        "aa",
        "ua"
      ],
      "destLabel": "Dublin",
      "iata": "DUB",
      "airport": "Dublin Airport",
      "city": "Dublin",
      "country": "IE",
      "lat": 53.428713,
      "lon": -6.262121,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Aeroméxico",
      "programs": [
        "dl"
      ],
      "destLabel": "Mexico City–Benito Juárez",
      "iata": "MEX",
      "airport": "Mexico City Benito Juárez International Airport",
      "city": "Mexico City",
      "country": "MX",
      "lat": 19.435822,
      "lon": -99.07033,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Air Canada",
      "programs": [
        "ua"
      ],
      "destLabel": "Toronto–Pearson",
      "iata": "YYZ",
      "airport": "Toronto Pearson International Airport",
      "city": "Toronto",
      "country": "CA",
      "lat": 43.675935,
      "lon": -79.629421,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "Air Canada Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Toronto–Billy Bishop",
      "iata": "YTZ",
      "airport": "Billy Bishop Toronto City Airport",
      "city": "Toronto",
      "country": "CA",
      "lat": 43.627852,
      "lon": -79.39553,
      "status": [
        "begins June 1, 2026"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "Air Canada Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Montréal–Trudeau",
      "iata": "YUL",
      "airport": "Montreal / Pierre Elliott Trudeau International Airport",
      "city": "Montréal",
      "country": "CA",
      "lat": 45.467837,
      "lon": -73.742294,
      "status": [
        "begins June 1, 2026"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "Air Canada Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Toronto–Pearson",
      "iata": "YYZ",
      "airport": "Toronto Pearson International Airport",
      "city": "Toronto",
      "country": "CA",
      "lat": 43.675935,
      "lon": -79.629421,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Air China",
      "programs": [
        "ua"
      ],
      "destLabel": "Beijing–Capital",
      "iata": "PEK",
      "airport": "Beijing Capital International Airport",
      "city": "Beijing",
      "country": "CN",
      "lat": 40.077349,
      "lon": 116.596702,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Air France",
      "programs": [
        "dl"
      ],
      "destLabel": "Paris–Charles de Gaulle",
      "iata": "CDG",
      "airport": "Charles de Gaulle International Airport",
      "city": "Paris (Roissy-en-France, Val-d'Oise)",
      "country": "FR",
      "lat": 49.00896,
      "lon": 2.554117,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Alaska Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "San Diego",
      "iata": "SAN",
      "airport": "San Diego International Airport",
      "city": "San Diego",
      "country": "US",
      "lat": 32.733601,
      "lon": -117.190002,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Alaska Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Seattle/Tacoma",
      "iata": "SEA",
      "airport": "Seattle–Tacoma International Airport",
      "city": "Seattle",
      "country": "US",
      "lat": 47.447943,
      "lon": -122.310276,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "All Nippon Airways",
      "programs": [
        "ua"
      ],
      "destLabel": "Tokyo–Haneda",
      "iata": "HND",
      "airport": "Tokyo Haneda International Airport",
      "city": "Tokyo",
      "country": "JP",
      "lat": 35.549678,
      "lon": 139.786958,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Charlotte",
      "iata": "CLT",
      "airport": "Charlotte Douglas International Airport",
      "city": "Charlotte",
      "country": "US",
      "lat": 35.2140007019043,
      "lon": -80.94309997558594,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Dallas/Fort Worth",
      "iata": "DFW",
      "airport": "Dallas Fort Worth International Airport",
      "city": "Dallas-Fort Worth",
      "country": "US",
      "lat": 32.896801,
      "lon": -97.038002,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "American Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Los Angeles",
      "iata": "LAX",
      "airport": "Los Angeles International Airport",
      "city": "Los Angeles",
      "country": "US",
      "lat": 33.942501,
      "lon": -118.407997,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "American Eagle",
      "programs": [
        "aa"
      ],
      "destLabel": "Charlotte",
      "iata": "CLT",
      "airport": "Charlotte Douglas International Airport",
      "city": "Charlotte",
      "country": "US",
      "lat": 35.2140007019043,
      "lon": -80.94309997558594,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Austrian Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Vienna",
      "iata": "VIE",
      "airport": "Vienna International Airport",
      "city": "Vienna",
      "country": "AT",
      "lat": 48.110298,
      "lon": 16.5697,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Avianca",
      "programs": [
        "ua"
      ],
      "destLabel": "Bogotá",
      "iata": "BOG",
      "airport": "El Dorado International Airport",
      "city": "Bogota",
      "country": "CO",
      "lat": 4.70159,
      "lon": -74.1469,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Avianca Costa Rica",
      "programs": [
        "ua"
      ],
      "destLabel": "Guatemala City",
      "iata": "GUA",
      "airport": "La Aurora International Airport",
      "city": "Guatemala City",
      "country": "GT",
      "lat": 14.582896,
      "lon": -90.527515,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Avianca Costa Rica",
      "programs": [
        "ua"
      ],
      "destLabel": "San José (CR)",
      "iata": "SJO",
      "airport": "Juan Santamaría International Airport",
      "city": "San José (Alajuela)",
      "country": "CR",
      "lat": 9.99386,
      "lon": -84.208801,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "Avianca El Salvador",
      "programs": [
        "ua"
      ],
      "destLabel": "San Salvador",
      "iata": "SAL",
      "airport": "El Salvador International Airport Saint Óscar Arnulfo Romero y Galdámez",
      "city": "San Salvador (San Luis Talpa)",
      "country": "SV",
      "lat": 13.44447,
      "lon": -89.055784,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "British Airways",
      "programs": [
        "aa"
      ],
      "destLabel": "London–Heathrow",
      "iata": "LHR",
      "airport": "London Heathrow Airport",
      "city": "London",
      "country": "GB",
      "lat": 51.470748,
      "lon": -0.459909,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Brussels Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Brussels",
      "iata": "BRU",
      "airport": "Brussels Airport",
      "city": "Zaventem",
      "country": "BE",
      "lat": 50.901402,
      "lon": 4.48444,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "Copa Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Panama City–Tocumen",
      "iata": "PTY",
      "airport": "Tocumen International Airport",
      "city": "Tocumen",
      "country": "PA",
      "lat": 9.07136,
      "lon": -79.383499,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Delta Air Lines",
      "programs": [
        "dl"
      ],
      "destLabel": "Atlanta",
      "iata": "ATL",
      "airport": "Hartsfield Jackson Atlanta International Airport",
      "city": "Atlanta",
      "country": "US",
      "lat": 33.6367,
      "lon": -84.428101,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Delta Air Lines",
      "programs": [
        "dl"
      ],
      "destLabel": "Detroit",
      "iata": "DTW",
      "airport": "Detroit Metropolitan Wayne County Airport",
      "city": "Detroit",
      "country": "US",
      "lat": 42.21377,
      "lon": -83.353786,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "Delta Air Lines",
      "programs": [
        "dl"
      ],
      "destLabel": "Seattle/Tacoma",
      "iata": "SEA",
      "airport": "Seattle–Tacoma International Airport",
      "city": "Seattle",
      "country": "US",
      "lat": 47.447943,
      "lon": -122.310276,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Delta Air Lines",
      "programs": [
        "dl"
      ],
      "destLabel": "Salt Lake City",
      "iata": "SLC",
      "airport": "Salt Lake City International Airport",
      "city": "Salt Lake City",
      "country": "US",
      "lat": 40.78886,
      "lon": -111.979866,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Delta Connection",
      "programs": [
        "dl"
      ],
      "destLabel": "Detroit",
      "iata": "DTW",
      "airport": "Detroit Metropolitan Wayne County Airport",
      "city": "Detroit",
      "country": "US",
      "lat": 42.21377,
      "lon": -83.353786,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Delta Connection",
      "programs": [
        "dl"
      ],
      "destLabel": "New York–JFK",
      "iata": "JFK",
      "airport": "John F. Kennedy International Airport",
      "city": "New York",
      "country": "US",
      "lat": 40.639447,
      "lon": -73.779317,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Delta Connection",
      "programs": [
        "dl"
      ],
      "destLabel": "Minneapolis/St. Paul",
      "iata": "MSP",
      "airport": "Minneapolis–Saint Paul International Airport / Wold–Chamberlain Field",
      "city": "Minneapolis",
      "country": "US",
      "lat": 44.880081,
      "lon": -93.221741,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "EVA Air",
      "programs": [
        "ua"
      ],
      "destLabel": "Taipei–Taoyuan",
      "iata": "TPE",
      "airport": "Taiwan Taoyuan International Airport",
      "city": "Taoyuan",
      "country": "TW",
      "lat": 25.0777,
      "lon": 121.233002,
      "status": [
        "begins July 7, 2026"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "EgyptAir",
      "programs": [
        "ua"
      ],
      "destLabel": "Cairo",
      "iata": "CAI",
      "airport": "Cairo International Airport",
      "city": "Cairo",
      "country": "EG",
      "lat": 30.111534,
      "lon": 31.396694,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Emirates",
      "programs": [
        "ua"
      ],
      "destLabel": "Dubai–International",
      "iata": "DXB",
      "airport": "Dubai International Airport",
      "city": "Dubai",
      "country": "AE",
      "lat": 25.24979,
      "lon": 55.370992,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Ethiopian Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Addis Ababa",
      "iata": "ADD",
      "airport": "Addis Ababa Bole International Airport",
      "city": "Addis Ababa",
      "country": "ET",
      "lat": 8.97789,
      "lon": 38.799301,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Ethiopian Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Lomé",
      "iata": "LFW",
      "airport": "Lomé–Tokoin International Airport",
      "city": "Lomé",
      "country": "TG",
      "lat": 6.16561,
      "lon": 1.25451,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Etihad Airways",
      "programs": [
        "aa"
      ],
      "destLabel": "Abu Dhabi",
      "iata": "AUH",
      "airport": "Zayed International Airport",
      "city": "Abu Dhabi",
      "country": "AE",
      "lat": 24.440966,
      "lon": 54.649237,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "ITA Airways",
      "programs": [
        "ua"
      ],
      "destLabel": "Rome–Fiumicino",
      "iata": "FCO",
      "airport": "Rome–Fiumicino Leonardo da Vinci International Airport",
      "city": "Rome",
      "country": "IT",
      "lat": 41.804532,
      "lon": 12.251998,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "Iberia",
      "programs": [
        "aa"
      ],
      "destLabel": "Madrid",
      "iata": "MAD",
      "airport": "Adolfo Suárez Madrid–Barajas Airport",
      "city": "Madrid",
      "country": "ES",
      "lat": 40.493407,
      "lon": -3.572249,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "KLM",
      "programs": [
        "dl"
      ],
      "destLabel": "Amsterdam",
      "iata": "AMS",
      "airport": "Amsterdam Airport Schiphol",
      "city": "Amsterdam",
      "country": "NL",
      "lat": 52.308601,
      "lon": 4.76389,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Korean Air",
      "programs": [
        "dl"
      ],
      "destLabel": "Seoul–Incheon",
      "iata": "ICN",
      "airport": "Incheon International Airport",
      "city": "Seoul",
      "country": "KR",
      "lat": 37.469101,
      "lon": 126.450996,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Lufthansa",
      "programs": [
        "ua"
      ],
      "destLabel": "Frankfurt",
      "iata": "FRA",
      "airport": "Frankfurt Main Airport",
      "city": "Frankfurt am Main",
      "country": "DE",
      "lat": 50.026706,
      "lon": 8.55835,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Lufthansa",
      "programs": [
        "ua"
      ],
      "destLabel": "Munich",
      "iata": "MUC",
      "airport": "Munich Airport",
      "city": "Munich",
      "country": "DE",
      "lat": 48.353802,
      "lon": 11.7861,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Porter Airlines",
      "programs": [
        "aa"
      ],
      "destLabel": "Toronto–Billy Bishop",
      "iata": "YTZ",
      "airport": "Billy Bishop Toronto City Airport",
      "city": "Toronto",
      "country": "CA",
      "lat": 43.627852,
      "lon": -79.39553,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Qatar Airways",
      "programs": [
        "aa"
      ],
      "destLabel": "Doha",
      "iata": "DOH",
      "airport": "Hamad International Airport",
      "city": "Doha",
      "country": "QA",
      "lat": 25.273056,
      "lon": 51.608056,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Royal Air Maroc",
      "programs": [
        "aa"
      ],
      "destLabel": "Casablanca",
      "iata": "CMN",
      "airport": "Mohammed V International Airport",
      "city": "Casablanca",
      "country": "MA",
      "lat": 33.3675,
      "lon": -7.58997,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Royal Jordanian",
      "programs": [
        "aa"
      ],
      "destLabel": "Amman–Queen Alia",
      "iata": "AMM",
      "airport": "Queen Alia International Airport",
      "city": "Amman",
      "country": "JO",
      "lat": 31.7226009369,
      "lon": 35.9931983948,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Saudia",
      "programs": [
        "dl"
      ],
      "destLabel": "Jeddah",
      "iata": "JED",
      "airport": "King Abdulaziz International Airport",
      "city": "Jeddah",
      "country": "SA",
      "lat": 21.680241,
      "lon": 39.157436,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Saudia",
      "programs": [
        "dl"
      ],
      "destLabel": "Riyadh",
      "iata": "RUH",
      "airport": "King Khalid International Airport",
      "city": "Riyadh",
      "country": "SA",
      "lat": 24.9576,
      "lon": 46.698799,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Scandinavian Airlines",
      "programs": [
        "dl"
      ],
      "destLabel": "Copenhagen",
      "iata": "CPH",
      "airport": "Copenhagen Kastrup Airport",
      "city": "Copenhagen",
      "country": "DK",
      "lat": 55.617900848389,
      "lon": 12.656000137329,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Swiss International Air Lines",
      "programs": [
        "ua"
      ],
      "destLabel": "Zurich",
      "iata": "ZRH",
      "airport": "Zürich Airport",
      "city": "Zurich",
      "country": "CH",
      "lat": 47.458056,
      "lon": 8.548056,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "TAP Air Portugal",
      "programs": [
        "ua"
      ],
      "destLabel": "Lisbon",
      "iata": "LIS",
      "airport": "Lisbon Humberto Delgado Airport",
      "city": "Lisbon",
      "country": "PT",
      "lat": 38.7813,
      "lon": -9.13592,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Turkish Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Istanbul",
      "iata": "IST",
      "airport": "İstanbul Airport",
      "city": "Istanbul",
      "country": "TR",
      "lat": 41.274874,
      "lon": 28.732136,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Albuquerque",
      "iata": "ABQ",
      "airport": "Albuquerque International Sunport",
      "city": "Albuquerque",
      "country": "US",
      "lat": 35.039976,
      "lon": -106.608925,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Accra",
      "iata": "ACC",
      "airport": "Kotoka International Airport",
      "city": "Accra",
      "country": "GH",
      "lat": 5.605189800262451,
      "lon": -0.16678600013256073,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Amsterdam",
      "iata": "AMS",
      "airport": "Amsterdam Airport Schiphol",
      "city": "Amsterdam",
      "country": "NL",
      "lat": 52.308601,
      "lon": 4.76389,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Anchorage",
      "iata": "ANC",
      "airport": "Ted Stevens Anchorage International Airport",
      "city": "Anchorage",
      "country": "US",
      "lat": 61.179004,
      "lon": -149.992561,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Austin",
      "iata": "ASQ",
      "airport": "Austin Airport",
      "city": "Austin",
      "country": "US",
      "lat": 39.467708,
      "lon": -117.197576,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Athens",
      "iata": "ATH",
      "airport": "Athens Eleftherios Venizelos International Airport",
      "city": "Spata-Artemida",
      "country": "GR",
      "lat": 37.936401,
      "lon": 23.9445,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Atlanta",
      "iata": "ATL",
      "airport": "Hartsfield Jackson Atlanta International Airport",
      "city": "Atlanta",
      "country": "US",
      "lat": 33.6367,
      "lon": -84.428101,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Aruba",
      "iata": "AUA",
      "airport": "Queen Beatrix International Airport",
      "city": "Oranjestad",
      "country": "AW",
      "lat": 12.501056,
      "lon": -70.014281,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Barcelona",
      "iata": "BCN",
      "airport": "Josep Tarradellas Barcelona-El Prat Airport",
      "city": "Barcelona",
      "country": "ES",
      "lat": 41.2971,
      "lon": 2.07846,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Hartford",
      "iata": "BDL",
      "airport": "Bradley International Airport",
      "city": "Hartford",
      "country": "US",
      "lat": 41.938555,
      "lon": -72.688016,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Barbados",
      "iata": "BGI",
      "airport": "Grantley Adams International Airport",
      "city": "Bridgetown",
      "country": "BB",
      "lat": 13.074667,
      "lon": -59.491034,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Nashville",
      "iata": "BNA",
      "airport": "Nashville International Airport",
      "city": "Nashville",
      "country": "US",
      "lat": 36.1245,
      "lon": -86.6782,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Boston",
      "iata": "BOS",
      "airport": "Boston Logan International Airport",
      "city": "Boston",
      "country": "US",
      "lat": 42.36197,
      "lon": -71.0079,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Brussels",
      "iata": "BRU",
      "airport": "Brussels Airport",
      "city": "Zaventem",
      "country": "BE",
      "lat": 50.901402,
      "lon": 4.48444,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Bozeman",
      "iata": "BZN",
      "airport": "Bozeman Yellowstone International Airport",
      "city": "Bozeman",
      "country": "US",
      "lat": 45.778853,
      "lon": -111.153711,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Paris–Charles de Gaulle",
      "iata": "CDG",
      "airport": "Charles de Gaulle International Airport",
      "city": "Paris (Roissy-en-France, Val-d'Oise)",
      "country": "FR",
      "lat": 49.00896,
      "lon": 2.554117,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Charleston (SC)",
      "iata": "CHS",
      "airport": "Charleston International Airport",
      "city": "Charleston",
      "country": "US",
      "lat": 32.896159,
      "lon": -80.038151,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Cleveland",
      "iata": "CLE",
      "airport": "Cleveland Hopkins International Airport",
      "city": "Cleveland",
      "country": "US",
      "lat": 41.411701,
      "lon": -81.8498,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Charlotte",
      "iata": "CLT",
      "airport": "Charlotte Douglas International Airport",
      "city": "Charlotte",
      "country": "US",
      "lat": 35.2140007019043,
      "lon": -80.94309997558594,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Columbus–Glenn",
      "iata": "CMH",
      "airport": "John Glenn Columbus International Airport",
      "city": "Columbus",
      "country": "US",
      "lat": 39.998001,
      "lon": -82.891899,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Cape Town",
      "iata": "CPT",
      "airport": "Cape Town International Airport",
      "city": "Cape Town",
      "country": "ZA",
      "lat": -33.97403,
      "lon": 18.604333,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Cancún",
      "iata": "CUN",
      "airport": "Cancún International Airport",
      "city": "Cancún",
      "country": "MX",
      "lat": 21.040817,
      "lon": -86.87347,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Denver",
      "iata": "DEN",
      "airport": "Denver International Airport",
      "city": "Denver",
      "country": "US",
      "lat": 39.860027,
      "lon": -104.673792,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Dallas/Fort Worth",
      "iata": "DFW",
      "airport": "Dallas Fort Worth International Airport",
      "city": "Dallas-Fort Worth",
      "country": "US",
      "lat": 32.896801,
      "lon": -97.038002,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Dublin",
      "iata": "DUB",
      "airport": "Dublin Airport",
      "city": "Dublin",
      "country": "IE",
      "lat": 53.428713,
      "lon": -6.262121,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Edinburgh",
      "iata": "EDI",
      "airport": "Edinburgh Airport",
      "city": "Edinburgh",
      "country": "GB",
      "lat": 55.950145,
      "lon": -3.372288,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Eagle/Vail",
      "iata": "EGE",
      "airport": "Eagle County Regional Airport",
      "city": "Eagle",
      "country": "US",
      "lat": 39.64260101,
      "lon": -106.9179993,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Newark",
      "iata": "EWR",
      "airport": "Newark Liberty International Airport",
      "city": "Newark",
      "country": "US",
      "lat": 40.6894,
      "lon": -74.170545,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Rome–Fiumicino",
      "iata": "FCO",
      "airport": "Rome–Fiumicino Leonardo da Vinci International Airport",
      "city": "Rome",
      "country": "IT",
      "lat": 41.804532,
      "lon": 12.251998,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Fort Lauderdale",
      "iata": "FLL",
      "airport": "Fort Lauderdale Hollywood International Airport",
      "city": "Fort Lauderdale",
      "country": "US",
      "lat": 26.072599,
      "lon": -80.152702,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Frankfurt",
      "iata": "FRA",
      "airport": "Frankfurt Main Airport",
      "city": "Frankfurt am Main",
      "country": "DE",
      "lat": 50.026706,
      "lon": 8.55835,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Grand Cayman",
      "iata": "GCM",
      "airport": "Owen Roberts International Airport",
      "city": "George Town",
      "country": "KY",
      "lat": 19.292801,
      "lon": -81.357697,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "São Paulo–Guarulhos",
      "iata": "GRU",
      "airport": "São Paulo/Guarulhos–Governor André Franco Montoro International Airport",
      "city": "São Paulo",
      "country": "BR",
      "lat": -23.431274,
      "lon": -46.469954,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Guatemala City",
      "iata": "GUA",
      "airport": "La Aurora International Airport",
      "city": "Guatemala City",
      "country": "GT",
      "lat": 14.582896,
      "lon": -90.527515,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Geneva",
      "iata": "GVA",
      "airport": "Geneva International Airport",
      "city": "Geneva",
      "country": "CH",
      "lat": 46.238098,
      "lon": 6.10895,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Hayden/Steamboat Springs",
      "iata": "HDN",
      "airport": "Yampa Valley Airport",
      "city": "Hayden",
      "country": "US",
      "lat": 40.481201,
      "lon": -107.218002,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Tokyo–Haneda",
      "iata": "HND",
      "airport": "Tokyo Haneda International Airport",
      "city": "Tokyo",
      "country": "JP",
      "lat": 35.549678,
      "lon": 139.786958,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Honolulu",
      "iata": "HNL",
      "airport": "Daniel K. Inouye International Airport",
      "city": "Honolulu, Oahu",
      "country": "US",
      "lat": 21.318387,
      "lon": -157.92567,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Houston–Intercontinental",
      "iata": "IAH",
      "airport": "George Bush Intercontinental Airport",
      "city": "Houston",
      "country": "US",
      "lat": 29.9844,
      "lon": -95.3414,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Indianapolis",
      "iata": "IND",
      "airport": "Indianapolis International Airport",
      "city": "Indianapolis",
      "country": "US",
      "lat": 39.7173,
      "lon": -86.294403,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Jackson Hole",
      "iata": "JAC",
      "airport": "Jackson Hole Airport",
      "city": "Jackson",
      "country": "US",
      "lat": 43.6073,
      "lon": -110.737999,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Jacksonville (FL)",
      "iata": "JAX",
      "airport": "Jacksonville International Airport",
      "city": "Jacksonville",
      "country": "US",
      "lat": 30.492469,
      "lon": -81.687813,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Reykjavík–Keflavík",
      "iata": "KEF",
      "airport": "Keflavik International Airport",
      "city": "Reykjavík",
      "country": "IS",
      "lat": 63.985001,
      "lon": -22.6056,
      "status": [
        "seasonal",
        "begins May 21, 2026"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Las Vegas",
      "iata": "LAS",
      "airport": "Harry Reid International Airport",
      "city": "Las Vegas",
      "country": "US",
      "lat": 36.083361,
      "lon": -115.151817,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Los Angeles",
      "iata": "LAX",
      "airport": "Los Angeles International Airport",
      "city": "Los Angeles",
      "country": "US",
      "lat": 33.942501,
      "lon": -118.407997,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "London–Heathrow",
      "iata": "LHR",
      "airport": "London Heathrow Airport",
      "city": "London",
      "country": "GB",
      "lat": 51.470748,
      "lon": -0.459909,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Lisbon",
      "iata": "LIS",
      "airport": "Lisbon Humberto Delgado Airport",
      "city": "Lisbon",
      "country": "PT",
      "lat": 38.7813,
      "lon": -9.13592,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Lagos",
      "iata": "LOS",
      "airport": "Murtala Muhammed International Airport",
      "city": "Lagos",
      "country": "NG",
      "lat": 6.57737,
      "lon": 3.32116,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Madrid",
      "iata": "MAD",
      "airport": "Adolfo Suárez Madrid–Barajas Airport",
      "city": "Madrid",
      "country": "ES",
      "lat": 40.493407,
      "lon": -3.572249,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Montego Bay",
      "iata": "MBJ",
      "airport": "Sangster International Airport",
      "city": "Montego Bay",
      "country": "JM",
      "lat": 18.50342,
      "lon": -77.91323,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Orlando",
      "iata": "MCO",
      "airport": "Orlando International Airport",
      "city": "Orlando",
      "country": "US",
      "lat": 28.429399490356445,
      "lon": -81.30899810791016,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Mexico City–Benito Juárez",
      "iata": "MEX",
      "airport": "Mexico City Benito Juárez International Airport",
      "city": "Mexico City",
      "country": "MX",
      "lat": 19.435822,
      "lon": -99.07033,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Miami",
      "iata": "MIA",
      "airport": "Miami International Airport",
      "city": "Miami",
      "country": "US",
      "lat": 25.796011,
      "lon": -80.289751,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "New Orleans",
      "iata": "MSY",
      "airport": "Louis Armstrong New Orleans International Airport",
      "city": "New Orleans",
      "country": "US",
      "lat": 29.993401,
      "lon": -90.264673,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Munich",
      "iata": "MUC",
      "airport": "Munich Airport",
      "city": "Munich",
      "country": "DE",
      "lat": 48.353802,
      "lon": 11.7861,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Nice",
      "iata": "NCE",
      "airport": "Nice-Côte d'Azur Airport",
      "city": "Nice, Alpes-Maritimes",
      "country": "FR",
      "lat": 43.658401,
      "lon": 7.21587,
      "status": [
        "seasonal",
        "begins May 21, 2026"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Chicago–O'Hare",
      "iata": "ORD",
      "airport": "Chicago O'Hare International Airport",
      "city": "Chicago",
      "country": "US",
      "lat": 41.9786,
      "lon": -87.9048,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Norfolk",
      "iata": "ORF",
      "airport": "Norfolk International Airport",
      "city": "Norfolk",
      "country": "US",
      "lat": 36.895341,
      "lon": -76.201,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "West Palm Beach",
      "iata": "PBI",
      "airport": "Palm Beach International Airport",
      "city": "West Palm Beach",
      "country": "US",
      "lat": 26.683201,
      "lon": -80.095596,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Portland (OR)",
      "iata": "PDX",
      "airport": "Portland International Airport",
      "city": "Portland",
      "country": "US",
      "lat": 45.588699,
      "lon": -122.598,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Phoenix–Sky Harbor",
      "iata": "PHX",
      "airport": "Phoenix Sky Harbor International Airport",
      "city": "Phoenix",
      "country": "US",
      "lat": 33.435302,
      "lon": -112.005905,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Pittsburgh",
      "iata": "PIT",
      "airport": "Pittsburgh International Airport",
      "city": "Pittsburgh",
      "country": "US",
      "lat": 40.491501,
      "lon": -80.232903,
      "status": [
        "seasonal",
        "begins May 21, 2026"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Providenciales",
      "iata": "PLS",
      "airport": "Providenciales International Airport",
      "city": "Providenciales",
      "country": "TC",
      "lat": 21.773697,
      "lon": -72.268321,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Palm Springs",
      "iata": "PSP",
      "airport": "Palm Springs International Airport",
      "city": "Palm Springs",
      "country": "US",
      "lat": 33.8297,
      "lon": -116.507004,
      "status": [
        "seasonal",
        "begins May 21, 2026"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Punta Cana",
      "iata": "PUJ",
      "airport": "Punta Cana International Airport",
      "city": "Punta Cana",
      "country": "DO",
      "lat": 18.567093,
      "lon": -68.364558,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Raleigh/Durham",
      "iata": "RDU",
      "airport": "Raleigh-Durham International Airport",
      "city": "Raleigh/Durham",
      "country": "US",
      "lat": 35.878659,
      "lon": -78.7873,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Fort Myers",
      "iata": "RSW",
      "airport": "Southwest Florida International Airport",
      "city": "Fort Myers",
      "country": "US",
      "lat": 26.534685,
      "lon": -81.752816,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "San Salvador",
      "iata": "SAL",
      "airport": "El Salvador International Airport Saint Óscar Arnulfo Romero y Galdámez",
      "city": "San Salvador (San Luis Talpa)",
      "country": "SV",
      "lat": 13.44447,
      "lon": -89.055784,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "San Diego",
      "iata": "SAN",
      "airport": "San Diego International Airport",
      "city": "San Diego",
      "country": "US",
      "lat": 32.733601,
      "lon": -117.190002,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "San Antonio",
      "iata": "SAT",
      "airport": "San Antonio International Airport",
      "city": "San Antonio",
      "country": "US",
      "lat": 29.533701,
      "lon": -98.469803,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Seattle/Tacoma",
      "iata": "SEA",
      "airport": "Seattle–Tacoma International Airport",
      "city": "Seattle",
      "country": "US",
      "lat": 47.447943,
      "lon": -122.310276,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "San Francisco",
      "iata": "SFO",
      "airport": "San Francisco International Airport",
      "city": "San Francisco",
      "country": "US",
      "lat": 37.619806,
      "lon": -122.374821,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "San José (CR)",
      "iata": "SJO",
      "airport": "Juan Santamaría International Airport",
      "city": "San José (Alajuela)",
      "country": "CR",
      "lat": 9.99386,
      "lon": -84.208801,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "San Juan",
      "iata": "SJU",
      "airport": "Luis Munoz Marin International Airport",
      "city": "San Juan",
      "country": "PR",
      "lat": 18.4394,
      "lon": -66.001801,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Salt Lake City",
      "iata": "SLC",
      "airport": "Salt Lake City International Airport",
      "city": "Salt Lake City",
      "country": "US",
      "lat": 40.78886,
      "lon": -111.979866,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Sacramento",
      "iata": "SMF",
      "airport": "Sacramento International Airport",
      "city": "Sacramento",
      "country": "US",
      "lat": 38.6954,
      "lon": -121.591003,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "St. Thomas",
      "iata": "STT",
      "airport": "Cyril E. King Airport",
      "city": "Charlotte Amalie",
      "country": "VI",
      "lat": 18.337091,
      "lon": -64.977251,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Sint Maarten",
      "iata": "SXM",
      "airport": "Princess Juliana International Airport",
      "city": "Sint Maarten",
      "country": "SX",
      "lat": 18.041,
      "lon": -63.108898,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Tel Aviv",
      "iata": "TLV",
      "airport": "Ben Gurion International Airport",
      "city": "Tel Aviv",
      "country": "IL",
      "lat": 32.011398,
      "lon": 34.8867,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Tampa",
      "iata": "TPA",
      "airport": "Tampa International Airport",
      "city": "Tampa",
      "country": "US",
      "lat": 27.9755,
      "lon": -82.533203,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Venice",
      "iata": "VCE",
      "airport": "Venice Marco Polo Airport",
      "city": "Venezia (VE)",
      "country": "IT",
      "lat": 45.505299,
      "lon": 12.3519,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Vancouver",
      "iata": "YVR",
      "airport": "Vancouver International Airport",
      "city": "Vancouver",
      "country": "CA",
      "lat": 49.193901,
      "lon": -123.183998,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Calgary",
      "iata": "YYC",
      "airport": "Calgary International Airport",
      "city": "Calgary",
      "country": "CA",
      "lat": 51.118822,
      "lon": -114.009933,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Airlines",
      "programs": [
        "ua"
      ],
      "destLabel": "Zurich",
      "iata": "ZRH",
      "airport": "Zürich Airport",
      "city": "Zurich",
      "country": "CH",
      "lat": 47.458056,
      "lon": 8.548056,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Albany",
      "iata": "ALB",
      "airport": "Albany International Airport",
      "city": "Albany",
      "country": "US",
      "lat": 42.748299,
      "lon": -73.801697,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Atlanta",
      "iata": "ATL",
      "airport": "Hartsfield Jackson Atlanta International Airport",
      "city": "Atlanta",
      "country": "US",
      "lat": 33.6367,
      "lon": -84.428101,
      "status": [
        "seasonal",
        "begins May 23, 2026"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Wilkes-Barre/Scranton",
      "iata": "AVP",
      "airport": "Wilkes-Barre/Scranton International Airport",
      "city": "Wilkes-Barre/Scranton",
      "country": "US",
      "lat": 41.337064,
      "lon": -75.724232,
      "status": [
        "begins May 23, 2026"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Hartford",
      "iata": "BDL",
      "airport": "Bradley International Airport",
      "city": "Hartford",
      "country": "US",
      "lat": 41.938555,
      "lon": -72.688016,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Nashville",
      "iata": "BNA",
      "airport": "Nashville International Airport",
      "city": "Nashville",
      "country": "US",
      "lat": 36.1245,
      "lon": -86.6782,
      "status": [
        "seasonal",
        "begins May 23, 2026"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Burlington (VT)",
      "iata": "BTV",
      "airport": "Patrick Leahy Burlington International Airport",
      "city": "Burlington",
      "country": "US",
      "lat": 44.471901,
      "lon": -73.153297,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Buffalo",
      "iata": "BUF",
      "airport": "Buffalo Niagara International Airport",
      "city": "Buffalo",
      "country": "US",
      "lat": 42.940498,
      "lon": -78.732201,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Columbia (SC)",
      "iata": "CAE",
      "airport": "Columbia Metropolitan Airport",
      "city": "Columbia",
      "country": "US",
      "lat": 33.938172,
      "lon": -81.123022,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Charlottesville (VA)",
      "iata": "CHO",
      "airport": "Charlottesville Albemarle Airport",
      "city": "Charlottesville",
      "country": "US",
      "lat": 38.13859939575195,
      "lon": -78.4529037475586,
      "status": [
        "begins April 14, 2026"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Charleston (SC)",
      "iata": "CHS",
      "airport": "Charleston International Airport",
      "city": "Charleston",
      "country": "US",
      "lat": 32.896159,
      "lon": -80.038151,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Clarksburg (WV)",
      "iata": "CKB",
      "airport": "North Central West Virginia Airport",
      "city": "Bridgeport",
      "country": "US",
      "lat": 39.2966,
      "lon": -80.228104,
      "status": [
        "begins April 14, 2026"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Cleveland",
      "iata": "CLE",
      "airport": "Cleveland Hopkins International Airport",
      "city": "Cleveland",
      "country": "US",
      "lat": 41.411701,
      "lon": -81.8498,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Charlotte",
      "iata": "CLT",
      "airport": "Charlotte Douglas International Airport",
      "city": "Charlotte",
      "country": "US",
      "lat": 35.2140007019043,
      "lon": -80.94309997558594,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Columbus–Glenn",
      "iata": "CMH",
      "airport": "John Glenn Columbus International Airport",
      "city": "Columbus",
      "country": "US",
      "lat": 39.998001,
      "lon": -82.891899,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Cincinnati",
      "iata": "CVG",
      "airport": "Cincinnati Northern Kentucky International Airport",
      "city": "Cincinnati / Covington",
      "country": "US",
      "lat": 39.048801,
      "lon": -84.667801,
      "status": [
        "begins April 14, 2026"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Dayton",
      "iata": "DAY",
      "airport": "James M. Cox Dayton International Airport",
      "city": "Dayton",
      "country": "US",
      "lat": 39.902401,
      "lon": -84.219398,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Detroit",
      "iata": "DTW",
      "airport": "Detroit Metropolitan Wayne County Airport",
      "city": "Detroit",
      "country": "US",
      "lat": 42.21377,
      "lon": -83.353786,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Newark",
      "iata": "EWR",
      "airport": "Newark Liberty International Airport",
      "city": "Newark",
      "country": "US",
      "lat": 40.6894,
      "lon": -74.170545,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Key West",
      "iata": "EYW",
      "airport": "Key West International Airport",
      "city": "Key West",
      "country": "US",
      "lat": 24.556119,
      "lon": -81.759579,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Greensboro",
      "iata": "GSO",
      "airport": "Piedmont Triad International Airport",
      "city": "Greensboro",
      "country": "US",
      "lat": 36.09937,
      "lon": -79.937262,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Greenville/Spartanburg",
      "iata": "GSP",
      "airport": "Greenville-Spartanburg International Airport",
      "city": "Greenville/Greer/Spartanburg",
      "country": "US",
      "lat": 34.895699,
      "lon": -82.218903,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Huntsville",
      "iata": "HSV",
      "airport": "Huntsville International Airport",
      "city": "Huntsville",
      "country": "US",
      "lat": 34.636244,
      "lon": -86.774378,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Indianapolis",
      "iata": "IND",
      "airport": "Indianapolis International Airport",
      "city": "Indianapolis",
      "country": "US",
      "lat": 39.7173,
      "lon": -86.294403,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Ithaca",
      "iata": "ITH",
      "airport": "Ithaca Tompkins Regional Airport",
      "city": "Ithaca",
      "country": "US",
      "lat": 42.49100112915039,
      "lon": -76.4583969116211,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Jacksonville (FL)",
      "iata": "JAX",
      "airport": "Jacksonville International Airport",
      "city": "Jacksonville",
      "country": "US",
      "lat": 30.492469,
      "lon": -81.687813,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Johnstown (PA)",
      "iata": "JST",
      "airport": "John Murtha Johnstown Cambria County Airport",
      "city": "Johnstown",
      "country": "US",
      "lat": 40.31610107421875,
      "lon": -78.83390045166016,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "New York–LaGuardia",
      "iata": "LGA",
      "airport": "LaGuardia Airport",
      "city": "New York",
      "country": "US",
      "lat": 40.777199,
      "lon": -73.872597,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Lynchburg",
      "iata": "LYH",
      "airport": "Lynchburg Regional Airport - Preston Glenn Field",
      "city": "Lynchburg",
      "country": "US",
      "lat": 37.326698,
      "lon": -79.200401,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Kansas City",
      "iata": "MCI",
      "airport": "Kansas City International Airport",
      "city": "Kansas City",
      "country": "US",
      "lat": 39.301699,
      "lon": -94.713893,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Harrisburg",
      "iata": "MDT",
      "airport": "Harrisburg International Airport",
      "city": "Harrisburg",
      "country": "US",
      "lat": 40.192838,
      "lon": -76.762333,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Morgantown (WV)",
      "iata": "MGW",
      "airport": "Morgantown Municipal Airport Walter L. (Bill) Hart Field",
      "city": "Morgantown",
      "country": "US",
      "lat": 39.643305,
      "lon": -79.917598,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Manchester (NH)",
      "iata": "MHT",
      "airport": "Manchester-Boston Regional Airport",
      "city": "Manchester",
      "country": "US",
      "lat": 42.932598,
      "lon": -71.435699,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Mobile–Regional",
      "iata": "MOB",
      "airport": "Mobile Regional Airport",
      "city": "Mobile",
      "country": "US",
      "lat": 30.6912,
      "lon": -88.242798,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Minneapolis/St. Paul",
      "iata": "MSP",
      "airport": "Minneapolis–Saint Paul International Airport / Wold–Chamberlain Field",
      "city": "Minneapolis",
      "country": "US",
      "lat": 44.880081,
      "lon": -93.221741,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Myrtle Beach",
      "iata": "MYR",
      "airport": "Myrtle Beach International Airport",
      "city": "Myrtle Beach",
      "country": "US",
      "lat": 33.679699,
      "lon": -78.928299,
      "status": [
        "seasonal",
        "begins May 23, 2026"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Nassau",
      "iata": "NAS",
      "airport": "Lynden Pindling International Airport",
      "city": "Nassau",
      "country": "BS",
      "lat": 25.039,
      "lon": -77.466202,
      "status": [
        "seasonal",
        "begins May 23, 2026"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Norfolk",
      "iata": "ORF",
      "airport": "Norfolk International Airport",
      "city": "Norfolk",
      "country": "US",
      "lat": 36.895341,
      "lon": -76.201,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Philadelphia",
      "iata": "PHL",
      "airport": "Philadelphia International Airport",
      "city": "Philadelphia",
      "country": "US",
      "lat": 39.871899,
      "lon": -75.241096,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Pittsburgh",
      "iata": "PIT",
      "airport": "Pittsburgh International Airport",
      "city": "Pittsburgh",
      "country": "US",
      "lat": 40.491501,
      "lon": -80.232903,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Providence",
      "iata": "PVD",
      "airport": "Rhode Island T. F. Green International Airport",
      "city": "Providence/Warwick",
      "country": "US",
      "lat": 41.725038,
      "lon": -71.425668,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Portland (ME)",
      "iata": "PWM",
      "airport": "Portland International Jetport",
      "city": "Portland",
      "country": "US",
      "lat": 43.646198,
      "lon": -70.309303,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Raleigh/Durham",
      "iata": "RDU",
      "airport": "Raleigh-Durham International Airport",
      "city": "Raleigh/Durham",
      "country": "US",
      "lat": 35.878659,
      "lon": -78.7873,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Richmond",
      "iata": "RIC",
      "airport": "Richmond International Airport",
      "city": "Richmond",
      "country": "US",
      "lat": 37.505199,
      "lon": -77.319702,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Roanoke",
      "iata": "ROA",
      "airport": "Roanoke–Blacksburg Regional Airport",
      "city": "Roanoke",
      "country": "US",
      "lat": 37.3255,
      "lon": -79.975403,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Rochester (NY)",
      "iata": "ROC",
      "airport": "Frederick Douglass Greater Rochester International Airport",
      "city": "Rochester",
      "country": "US",
      "lat": 43.1189,
      "lon": -77.672401,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Savannah",
      "iata": "SAV",
      "airport": "Savannah Hilton Head International Airport",
      "city": "Savannah",
      "country": "US",
      "lat": 32.126591,
      "lon": -81.19998,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "South Bend",
      "iata": "SBN",
      "airport": "South Bend International Airport",
      "city": "South Bend",
      "country": "US",
      "lat": 41.708304,
      "lon": -86.316922,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "State College",
      "iata": "SCE",
      "airport": "State College Regional Airport",
      "city": "State College",
      "country": "US",
      "lat": 40.849374,
      "lon": -77.84852,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Louisville",
      "iata": "SDF",
      "airport": "Louisville Muhammad Ali International Airport",
      "city": "Louisville",
      "country": "US",
      "lat": 38.1706,
      "lon": -85.735076,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "St. Louis",
      "iata": "STL",
      "airport": "St. Louis Lambert International Airport",
      "city": "St Louis",
      "country": "US",
      "lat": 38.748697,
      "lon": -90.370003,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Syracuse",
      "iata": "SYR",
      "airport": "Syracuse Hancock International Airport",
      "city": "Syracuse",
      "country": "US",
      "lat": 43.11119842529297,
      "lon": -76.1063003540039,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Traverse City",
      "iata": "TVC",
      "airport": "Cherry Capital Airport",
      "city": "Traverse City",
      "country": "US",
      "lat": 44.741402,
      "lon": -85.582199,
      "status": [
        "seasonal"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Knoxville",
      "iata": "TYS",
      "airport": "McGhee Tyson Airport",
      "city": "Knoxville/Maryville",
      "country": "US",
      "lat": 35.811001,
      "lon": -83.994003,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Halifax",
      "iata": "YHZ",
      "airport": "Halifax / Stanfield International Airport",
      "city": "Halifax",
      "country": "CA",
      "lat": 44.8807983398,
      "lon": -63.5085983276,
      "status": [
        "seasonal",
        "begins May 23, 2026"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Ottawa",
      "iata": "YOW",
      "airport": "Ottawa Macdonald-Cartier International Airport",
      "city": "Ottawa",
      "country": "CA",
      "lat": 45.322498,
      "lon": -75.669197,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Québec City",
      "iata": "YQB",
      "airport": "Quebec Jean Lesage International Airport",
      "city": "Quebec",
      "country": "CA",
      "lat": 46.7911,
      "lon": -71.393303,
      "status": [
        "seasonal",
        "begins May 23, 2026"
      ]
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Montréal–Trudeau",
      "iata": "YUL",
      "airport": "Montreal / Pierre Elliott Trudeau International Airport",
      "city": "Montréal",
      "country": "CA",
      "lat": 45.467837,
      "lon": -73.742294,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "United Express",
      "programs": [
        "ua"
      ],
      "destLabel": "Toronto–Pearson",
      "iata": "YYZ",
      "airport": "Toronto Pearson International Airport",
      "city": "Toronto",
      "country": "CA",
      "lat": 43.675935,
      "lon": -79.629421,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "Virgin Atlantic",
      "programs": [
        "dl"
      ],
      "destLabel": "London–Heathrow",
      "iata": "LHR",
      "airport": "London Heathrow Airport",
      "city": "London",
      "country": "GB",
      "lat": 51.470748,
      "lon": -0.459909,
      "status": []
    },
    {
      "origin": "IAD",
      "carrier": "WestJet",
      "programs": [
        "dl"
      ],
      "destLabel": "Calgary",
      "iata": "YYC",
      "airport": "Calgary International Airport",
      "city": "Calgary",
      "country": "CA",
      "lat": 51.118822,
      "lon": -114.009933,
      "status": [
        "seasonal"
      ]
    }
  ],
  "totals": {
    "routeRows": 346,
    "programRows": {
      "ua": 183,
      "aa": 131,
      "dl": 33
    },
    "uniqueByProgram": {
      "aa": 107,
      "ua": 156,
      "dl": 32
    }
  }
};
