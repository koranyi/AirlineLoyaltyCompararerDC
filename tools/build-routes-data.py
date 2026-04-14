#!/usr/bin/env python3
"""Build the static route data bundle for the DC loyalty map.

Inputs are downloaded snapshots:
  /tmp/dca_wiki.html
  /tmp/iad_wiki.html
  /tmp/airports.csv

Regenerate after refreshing those files from:
  https://en.wikipedia.org/wiki/Ronald_Reagan_Washington_National_Airport
  https://en.wikipedia.org/wiki/Dulles_International_Airport
  https://ourairports.com/data/airports.csv
"""

import csv
import json
import re
import urllib.parse
from collections import Counter
from pathlib import Path

from bs4 import BeautifulSoup


ROOT = Path(__file__).resolve().parents[1]
AIRPORTS_CSV = Path("/tmp/airports.csv")
SNAPSHOTS = {
    "DCA": (Path("/tmp/dca_wiki.html"), 6),
    "IAD": (Path("/tmp/iad_wiki.html"), 3),
}

AA_PARTNERS = {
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
    "Royal Jordanian",
}

UA_PARTNERS = {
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
    "EgyptAir",
    "Emirates",
    "Ethiopian Airlines",
    "EVA Air",
    "ITA Airways",
    "JetBlue",
    "Lufthansa",
    "Swiss International Air Lines",
    "TAP Air Portugal",
    "Turkish Airlines",
    "United Airlines",
    "United Express",
}

DL_PARTNERS = {
    "Aeroméxico",
    "Air France",
    "Delta Air Lines",
    "Delta Connection",
    "KLM",
    "Korean Air",
    "Saudia",
    "Scandinavian Airlines",
    "Virgin Atlantic",
    "WestJet",
}

MANUAL_CODES = {
    "Abu Dhabi": "AUH",
    "Accra": "ACC",
    "Akron/Canton": "CAK",
    "Albany (NY)": "ALB",
    "Amman-Queen Alia": "AMM",
    "Amman–Queen Alia": "AMM",
    "Amsterdam": "AMS",
    "Aruba": "AUA",
    "Bangor": "BGR",
    "Barcelona": "BCN",
    "Baton Rouge": "BTR",
    "Beijing-Capital": "PEK",
    "Beijing–Capital": "PEK",
    "Belize City": "BZE",
    "Birmingham (AL)": "BHM",
    "Boston": "BOS",
    "Bridgetown": "BGI",
    "Buffalo": "BUF",
    "Burlington (VT)": "BTV",
    "Cairo": "CAI",
    "Calgary": "YYC",
    "Cancun": "CUN",
    "Cancún": "CUN",
    "Casablanca": "CMN",
    "Cedar Rapids/Iowa City": "CID",
    "Charleston (SC)": "CHS",
    "Charleston (WV)": "CRW",
    "Charlotte": "CLT",
    "Charlottesville (VA)": "CHO",
    "Chattanooga": "CHA",
    "Chicago-O'Hare": "ORD",
    "Chicago–O'Hare": "ORD",
    "Cincinnati": "CVG",
    "Clarksburg (WV)": "CKB",
    "Cleveland": "CLE",
    "Columbia (SC)": "CAE",
    "Columbus-Glenn": "CMH",
    "Columbus–Glenn": "CMH",
    "Comayagua": "XPL",
    "Dallas/Fort Worth": "DFW",
    "Dayton": "DAY",
    "Des Moines": "DSM",
    "Destin/Fort Walton Beach": "VPS",
    "Detroit": "DTW",
    "Doha": "DOH",
    "Dublin": "DUB",
    "Dubai-International": "DXB",
    "Dubai–International": "DXB",
    "Fayetteville/Bentonville": "XNA",
    "Fort Lauderdale": "FLL",
    "Fort Myers": "RSW",
    "Frankfurt": "FRA",
    "Grand Rapids": "GRR",
    "Greensboro": "GSO",
    "Greenville/Spartanburg": "GSP",
    "Guatemala City": "GUA",
    "Halifax": "YHZ",
    "Hartford": "BDL",
    "Hilton Head": "HHH",
    "Houston-Intercontinental": "IAH",
    "Houston–Intercontinental": "IAH",
    "Huntsville": "HSV",
    "Hyannis": "HYA",
    "Indianapolis": "IND",
    "Istanbul": "IST",
    "Ithaca": "ITH",
    "Jackson (MS)": "JAN",
    "Jacksonville (FL)": "JAX",
    "Jeddah": "JED",
    "Johnstown (PA)": "JST",
    "Kansas City": "MCI",
    "Key West": "EYW",
    "Knoxville": "TYS",
    "Lansing": "LAN",
    "Las Vegas": "LAS",
    "Liberia (CR)": "LIR",
    "Lisbon": "LIS",
    "Little Rock": "LIT",
    "London-Heathrow": "LHR",
    "London–Heathrow": "LHR",
    "Los Angeles": "LAX",
    "Los Cabos": "SJD",
    "Louisville": "SDF",
    "Madison": "MSN",
    "Manchester (NH)": "MHT",
    "Martha's Vineyard": "MVY",
    "Madrid": "MAD",
    "Memphis": "MEM",
    "Mexico City-Benito Juárez": "MEX",
    "Mexico City–Benito Juárez": "MEX",
    "Miami": "MIA",
    "Milwaukee": "MKE",
    "Minneapolis/St. Paul": "MSP",
    "Montego Bay": "MBJ",
    "Montgomery": "MGM",
    "Montréal-Trudeau": "YUL",
    "Montréal–Trudeau": "YUL",
    "Munich": "MUC",
    "Myrtle Beach": "MYR",
    "Nantucket": "ACK",
    "Nashville": "BNA",
    "Nassau": "NAS",
    "New Orleans": "MSY",
    "New York-JFK": "JFK",
    "New York-LaGuardia": "LGA",
    "New York–JFK": "JFK",
    "New York–LaGuardia": "LGA",
    "Nice": "NCE",
    "Norfolk": "ORF",
    "Oklahoma City": "OKC",
    "Orlando": "MCO",
    "Ottawa": "YOW",
    "Panama City (FL)": "ECP",
    "Panama City-Tocumen": "PTY",
    "Panama City–Tocumen": "PTY",
    "Pensacola": "PNS",
    "Philadelphia": "PHL",
    "Phoenix-Sky Harbor": "PHX",
    "Phoenix–Sky Harbor": "PHX",
    "Pittsburgh": "PIT",
    "Portland (ME)": "PWM",
    "Portland (OR)": "PDX",
    "Providence": "PVD",
    "Punta Cana": "PUJ",
    "Québec City": "YQB",
    "Raleigh/Durham": "RDU",
    "Riyadh": "RUH",
    "Roatán": "RTB",
    "Rochester (NY)": "ROC",
    "Rome-Fiumicino": "FCO",
    "Rome–Fiumicino": "FCO",
    "San Antonio": "SAT",
    "San Diego": "SAN",
    "San Francisco": "SFO",
    "San José (CR)": "SJO",
    "San José del Cabo": "SJD",
    "San Juan": "SJU",
    "San Pedro Sula": "SAP",
    "San Salvador": "SAL",
    "Santiago de los Caballeros": "STI",
    "São Paulo-Guarulhos": "GRU",
    "São Paulo–Guarulhos": "GRU",
    "Sarasota": "SRQ",
    "Savannah": "SAV",
    "Seattle/Tacoma": "SEA",
    "Seoul-Incheon": "ICN",
    "Seoul–Incheon": "ICN",
    "St. Louis": "STL",
    "State College": "SCE",
    "Syracuse": "SYR",
    "Taipei-Taoyuan": "TPE",
    "Taipei–Taoyuan": "TPE",
    "Tallahassee": "TLH",
    "Tampa": "TPA",
    "Tegucigalpa/Comayagua": "XPL",
    "Tel Aviv": "TLV",
    "Tokyo-Haneda": "HND",
    "Tokyo–Haneda": "HND",
    "Toronto-Billy Bishop": "YTZ",
    "Toronto-Pearson": "YYZ",
    "Toronto–Billy Bishop": "YTZ",
    "Toronto–Pearson": "YYZ",
    "Traverse City": "TVC",
    "Tulsa": "TUL",
    "Vancouver": "YVR",
    "West Palm Beach": "PBI",
    "White Plains": "HPN",
    "Wichita": "ICT",
    "Wilmington (NC)": "ILM",
    "Zürich": "ZRH",
    "Zurich": "ZRH",
}


def normalize_wiki(url):
    if not url:
        return ""
    if url.startswith("/wiki/"):
        url = "https://en.wikipedia.org" + url
    parsed = urllib.parse.urlparse(url)
    return urllib.parse.unquote(parsed.path).replace("_", " ").lower()


def airport_indexes():
    by_wiki = {}
    by_iata = {}
    by_name = {}
    with AIRPORTS_CSV.open(newline="") as stream:
        for row in csv.DictReader(stream):
            iata = row.get("iata_code")
            if not iata:
                continue
            item = {
                "name": row["name"],
                "latitude": float(row["latitude_deg"]),
                "longitude": float(row["longitude_deg"]),
                "iata": iata,
                "municipality": row["municipality"],
                "country": row["iso_country"],
            }
            by_iata[iata] = item
            by_name[row["name"].lower()] = item
            if row.get("wikipedia_link"):
                by_wiki[normalize_wiki(row["wikipedia_link"])] = item
    return by_iata, by_name, by_wiki


def find_airport(label, href, by_iata, by_name, by_wiki):
    code = MANUAL_CODES.get(label)
    if code:
        return by_iata[code]

    wiki_match = by_wiki.get(normalize_wiki(href))
    if wiki_match:
        return wiki_match

    compact = re.sub(r"\s*\([^)]*\)", "", label).strip()
    for guess in (
        label,
        compact,
        f"{label} Airport",
        f"{compact} Airport",
        f"{label} International Airport",
        f"{compact} International Airport",
    ):
        match = by_name.get(guess.lower())
        if match:
            return match

    return None


def status_for(full_text, label):
    statuses = []
    pos = full_text.find(label)
    if pos >= 0 and "Seasonal:" in full_text[:pos]:
        statuses.append("seasonal")
    snippet = full_text[pos : pos + 100] if pos >= 0 else ""
    begins = re.search(r"\(begins ([^)]+)\)", snippet)
    if begins:
        statuses.append(f"begins {begins.group(1)}")
    return statuses


def scrape_routes():
    by_iata, by_name, by_wiki = airport_indexes()
    routes = []
    unmatched = []

    for origin, (path, table_index) in SNAPSHOTS.items():
        soup = BeautifulSoup(path.read_text(), "html.parser")
        table = soup.find_all("table")[table_index]
        for row in table.find_all("tr")[1:]:
            cells = row.find_all(["td", "th"])
            if len(cells) < 2:
                continue

            carrier = cells[0].get_text(" ", strip=True)
            programs = []
            if carrier in AA_PARTNERS:
                programs.append("aa")
            if carrier in UA_PARTNERS:
                programs.append("ua")
            if carrier in DL_PARTNERS:
                programs.append("dl")
            if not programs:
                continue

            destination_cell = cells[1]
            full_text = destination_cell.get_text(" ", strip=True)
            for link in destination_cell.find_all("a"):
                href = link.get("href", "")
                label = link.get_text(" ", strip=True)
                if not href.startswith("/wiki/") or label.startswith("["):
                    continue

                airport = find_airport(label, href, by_iata, by_name, by_wiki)
                if airport is None:
                    unmatched.append((origin, carrier, label, href))
                    continue

                routes.append(
                    {
                        "origin": origin,
                        "carrier": carrier,
                        "programs": programs,
                        "destLabel": label,
                        "iata": airport["iata"],
                        "airport": airport["name"],
                        "city": airport["municipality"],
                        "country": airport["country"],
                        "lat": airport["latitude"],
                        "lon": airport["longitude"],
                        "status": status_for(full_text, label),
                    }
                )

    if unmatched:
        formatted = "\n".join(f"{row!r}" for row in unmatched)
        raise RuntimeError(f"Unmatched airports:\n{formatted}")

    return routes, by_iata


def main():
    routes, by_iata = scrape_routes()
    totals = {
        "routeRows": len(routes),
        "programRows": Counter(program for route in routes for program in route["programs"]),
        "uniqueByProgram": {},
    }
    for program in ("aa", "ua", "dl"):
        totals["uniqueByProgram"][program] = len(
            {(route["origin"], route["iata"]) for route in routes if program in route["programs"]}
        )
    payload = {
        "generated": "2026-04-14",
        "sourceNote": "Route snapshots are from Wikipedia airport destination tables; airport coordinates are from OurAirports. Partner inclusion is loyalty-program oriented, not a guarantee that every partner-operated flight earns miles under every fare or marketing carrier.",
        "sources": [
            {
                "label": "DCA airport destination table",
                "url": "https://en.wikipedia.org/wiki/Ronald_Reagan_Washington_National_Airport",
            },
            {
                "label": "IAD airport destination table",
                "url": "https://en.wikipedia.org/wiki/Dulles_International_Airport",
            },
            {"label": "OurAirports airport coordinates", "url": "https://ourairports.com/data/"},
            {
                "label": "American AAdvantage partner airlines",
                "url": "https://www.aa.com/i18n/aadvantage-program/miles/partners/partner-airlines.jsp?pubDate=20250328",
            },
            {
                "label": "United MileagePlus travel partners",
                "url": "https://www.united.com/en/us/fly/mileageplus/partners/travel-partners.html",
            },
            {
                "label": "Delta SkyMiles airline partners",
                "url": "https://www.delta.com/us/en/skymiles/how-to-earn-miles/airline-partners",
            },
            {
                "label": "United and JetBlue Blue Sky loyalty launch",
                "url": "https://news.jetblue.com/latest-news/press-release-details/2025/Blue-Sky-Takes-Flight-JetBlue-and-United-Loyalty-Members-Can-Now-Earn-and-Redeem-Across-Both-Airlines/default.aspx",
            },
            {
                "label": "Star Alliance member-airline snapshot",
                "url": "https://www.aircanada.com/ca/en/aco/home/book/routes-and-partners/star-alliance-and-other-airline-partners/star-alliance.html",
            },
        ],
        "programs": {
            "aa": {
                "name": "American + partners",
                "color": "#c7312d",
                "partners": sorted(AA_PARTNERS),
            },
            "ua": {
                "name": "United + partners",
                "color": "#007a7a",
                "partners": sorted(UA_PARTNERS),
            },
            "dl": {
                "name": "Delta + partners",
                "color": "#245fcf",
                "partners": sorted(DL_PARTNERS),
            },
        },
        "origins": {
            "DCA": by_iata["DCA"],
            "IAD": by_iata["IAD"],
        },
        "routes": sorted(routes, key=lambda route: (route["origin"], route["carrier"], route["iata"])),
        "totals": totals,
    }

    output = "window.FLIGHT_DATA = "
    output += json.dumps(payload, ensure_ascii=False, indent=2)
    output += ";\n"
    (ROOT / "routes-data.js").write_text(output)
    print(json.dumps(totals, indent=2))


if __name__ == "__main__":
    main()
