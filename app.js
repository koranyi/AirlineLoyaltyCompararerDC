const data = window.FLIGHT_DATA;

const state = {
  program: "aa",
  origins: new Set(["DCA", "IAD"]),
  hideSeasonal: false,
  query: "",
};

const originCoords = Object.fromEntries(
  Object.entries(data.origins).map(([code, airport]) => [
    code,
    [airport.latitude, airport.longitude],
  ]),
);

const map = L.map("map", {
  zoomControl: false,
  worldCopyJump: true,
}).setView([39.8, -55], 4);

L.control.zoom({ position: "bottomleft" }).addTo(map);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 9,
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

const routeLayer = L.layerGroup().addTo(map);
const destinationLayer = L.layerGroup().addTo(map);
const originLayer = L.layerGroup().addTo(map);
let visibleMarkers = new Map();

const programButtons = document.querySelectorAll("[data-program]");
const programSelect = document.getElementById("program-select");
const originInputs = document.querySelectorAll("[data-origin]");
const hideSeasonalInput = document.getElementById("hide-seasonal");
const searchInput = document.getElementById("route-search");
const list = document.getElementById("route-list");
const listCount = document.getElementById("list-count");
const insight = document.getElementById("insight");
const sourceNote = document.getElementById("source-note");
const sourceList = document.getElementById("source-list");
const stats = {
  destinations: document.getElementById("stat-destinations"),
  routes: document.getElementById("stat-routes"),
  carriers: document.getElementById("stat-carriers"),
};

sourceNote.textContent = data.sourceNote;
sourceList.innerHTML = data.sources
  .map((source) => `<li><a href="${source.url}">${source.label}</a></li>`)
  .join("");

function programColor(route) {
  if (state.program === "both" && route.programs.length > 1) return "#2f6f3e";
  if (state.program !== "both") return data.programs[state.program].color;
  return data.programs[route.programs[0]].color;
}

function routeMatchesProgram(route) {
  if (state.program === "both") return true;
  return route.programs.includes(state.program);
}

function routeMatchesSearch(route) {
  const query = state.query.trim().toLowerCase();
  if (!query) return true;
  return [
    route.destLabel,
    route.iata,
    route.airport,
    route.city,
    route.carrier,
    route.origin,
  ]
    .join(" ")
    .toLowerCase()
    .includes(query);
}

function filteredRoutes() {
  return data.routes.filter(
    (route) =>
      routeMatchesProgram(route) &&
      state.origins.has(route.origin) &&
      routeMatchesSearch(route) &&
      (!state.hideSeasonal || route.status.length === 0),
  );
}

function groupedDestinations(routes) {
  const destinations = new Map();
  for (const route of routes) {
    const key = `${route.origin}-${route.iata}`;
    if (!destinations.has(key)) {
      destinations.set(key, {
        origin: route.origin,
        iata: route.iata,
        destLabel: route.destLabel,
        airport: route.airport,
        city: route.city,
        country: route.country,
        lat: route.lat,
        lon: route.lon,
        programs: new Set(),
        carriers: new Set(),
        statuses: new Set(),
      });
    }
    const destination = destinations.get(key);
    route.programs.forEach((program) => destination.programs.add(program));
    destination.carriers.add(route.carrier);
    route.status.forEach((status) => destination.statuses.add(status));
  }
  return [...destinations.values()].sort((a, b) => {
    if (a.origin !== b.origin) return a.origin.localeCompare(b.origin);
    return a.destLabel.localeCompare(b.destLabel);
  });
}

function linePoints(origin, destination) {
  const from = originCoords[origin];
  const to = [destination.lat, destination.lon];
  const points = [];
  const steps = 24;
  const lonSpan = Math.abs(from[1] - to[1]);
  const lift = Math.min(18, Math.max(2.5, lonSpan / 6));

  for (let step = 0; step <= steps; step += 1) {
    const t = step / steps;
    const lat = from[0] + (to[0] - from[0]) * t + Math.sin(Math.PI * t) * lift;
    const lon = from[1] + (to[1] - from[1]) * t;
    points.push([lat, lon]);
  }
  return points;
}

function popupHtml(destination) {
  const carrierText = [...destination.carriers].sort().join(", ");
  const statusText = [...destination.statuses].sort().join(", ");
  const programTags = [...destination.programs]
    .sort()
    .map((program) => `<span class="tag ${program}">${data.programs[program].name}</span>`)
    .join("");
  const statusTag = statusText ? `<span class="tag status">${statusText}</span>` : "";

  return `
    <p class="popup-title">${destination.destLabel} (${destination.iata})</p>
    <div class="popup-meta">${destination.origin} nonstop via ${carrierText}</div>
    <div class="tags">${programTags}${statusTag}</div>
  `;
}

function markerFor(destination) {
  const programs = [...destination.programs];
  const color =
    programs.length > 1 && state.program === "both"
      ? "#2f6f3e"
      : data.programs[programs.includes(state.program) ? state.program : programs[0]].color;

  return L.circleMarker([destination.lat, destination.lon], {
    radius: programs.length > 1 ? 6 : 5,
    color: "#ffffff",
    weight: 2,
    fillColor: color,
    fillOpacity: 0.92,
  }).bindPopup(popupHtml(destination));
}

function renderMap(destinations) {
  routeLayer.clearLayers();
  destinationLayer.clearLayers();
  originLayer.clearLayers();
  visibleMarkers = new Map();

  for (const origin of state.origins) {
    L.circleMarker(originCoords[origin], {
      radius: 8,
      color: "#171717",
      weight: 2,
      fillColor: "#fbfbf8",
      fillOpacity: 1,
    })
      .bindPopup(`<strong>${origin}</strong><br>${data.origins[origin].name}`)
      .addTo(originLayer);
  }

  const bounds = [];
  for (const destination of destinations) {
    const matchingRoute = data.routes.find(
      (route) =>
        route.origin === destination.origin &&
        route.iata === destination.iata &&
        routeMatchesProgram(route),
    );
    L.polyline(linePoints(destination.origin, destination), {
      color: programColor(matchingRoute),
      weight: 1.5,
      opacity: 0.36,
    }).addTo(routeLayer);

    const marker = markerFor(destination).addTo(destinationLayer);
    visibleMarkers.set(`${destination.origin}-${destination.iata}`, marker);
    bounds.push([destination.lat, destination.lon]);
  }

  for (const origin of state.origins) bounds.push(originCoords[origin]);
  if (bounds.length) {
    map.fitBounds(bounds, { padding: [42, 42], maxZoom: 5 });
  }
}

function renderList(destinations) {
  const visible = destinations.slice(0, 80);
  list.innerHTML = visible
    .map((destination, index) => {
      const carrierText = [...destination.carriers].sort().join(", ");
      const statusTags = [...destination.statuses]
        .sort()
        .map((status) => `<span class="tag status">${status}</span>`)
        .join("");
      const programTags = [...destination.programs]
        .sort()
        .map((program) => `<span class="tag ${program}">${data.programs[program].name}</span>`)
        .join("");
      return `
        <li>
          <button type="button" data-index="${index}">
            <span class="iata">${destination.iata}</span>
            <span>
              <span class="dest-name">${destination.destLabel}</span>
              <span class="route-meta">${destination.origin} via ${carrierText}</span>
              <span class="tags">${programTags}${statusTags}</span>
            </span>
          </button>
        </li>
      `;
    })
    .join("");

  listCount.textContent =
    destinations.length > visible.length ? `${visible.length} of ${destinations.length}` : `${destinations.length}`;

  list.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      const destination = visible[Number(button.dataset.index)];
      map.setView([destination.lat, destination.lon], 6);
      visibleMarkers.get(`${destination.origin}-${destination.iata}`)?.openPopup();
    });
  });
}

function renderStats(routes, destinations) {
  stats.destinations.textContent = destinations.length;
  stats.routes.textContent = routes.length;
  stats.carriers.textContent = new Set(routes.map((route) => route.carrier)).size;

  const dca = destinations.filter((destination) => destination.origin === "DCA").length;
  const iad = destinations.filter((destination) => destination.origin === "IAD").length;
  const carriers = [...new Set(routes.map((route) => route.carrier))].sort();

  if (state.program === "aa") {
    insight.textContent = `American is strongest at DCA here: ${dca} DCA destinations versus ${iad} IAD destinations, with ${carriers.length} eligible carriers in the current filter.`;
  } else if (state.program === "ua") {
    insight.textContent = `United is strongest at IAD here: ${iad} IAD destinations versus ${dca} DCA destinations, with ${carriers.length} eligible carriers in the current filter.`;
  } else if (state.program === "dl") {
    insight.textContent = `Delta is more balanced but smaller here: ${dca} DCA destinations and ${iad} IAD destinations, with ${carriers.length} eligible carriers in the current filter.`;
  } else {
    insight.textContent = `All three programs touch this filter through ${carriers.length} eligible carriers. Shared partners can count for more than one loyalty view.`;
  }
}

function render() {
  const routes = filteredRoutes();
  const destinations = groupedDestinations(routes);
  renderMap(destinations);
  renderList(destinations);
  renderStats(routes, destinations);
}

programButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.program = button.dataset.program;
    programSelect.value = state.program;
    programButtons.forEach((item) => item.classList.toggle("is-active", item === button));
    render();
  });
});

programSelect.addEventListener("change", () => {
  state.program = programSelect.value;
  programButtons.forEach((item) => item.classList.toggle("is-active", item.dataset.program === state.program));
  render();
});

originInputs.forEach((input) => {
  input.addEventListener("change", () => {
    if (input.checked) {
      state.origins.add(input.dataset.origin);
    } else {
      state.origins.delete(input.dataset.origin);
    }
    if (state.origins.size === 0) {
      state.origins.add(input.dataset.origin);
      input.checked = true;
    }
    render();
  });
});

hideSeasonalInput.addEventListener("change", () => {
  state.hideSeasonal = hideSeasonalInput.checked;
  render();
});

searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  render();
});

render();
