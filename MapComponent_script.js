// Centrum Eindhoven kaart
const MAP_CENTER = [51.4416, 5.4697];

//--------------- iconen -----------------
const iconGreen = L.icon({
  iconUrl: "img/marker-green.png",
  iconSize: [20, 28]
});

const iconRed = L.icon({
  iconUrl: "img/marker-red.png",
  iconSize: [20, 28]
});

// ---------------------- Kaart ----------------
const map = L.map("map").setView(MAP_CENTER, 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap"
}).addTo(map);

// Cluster groep
const clusterGroup = L.markerClusterGroup();

// ----------------- JSON data in kaart laden ----------------
fetch("ResultData.json")
  .then(res => res.json())
  .then(data => {
    data.forEach(item => {

      // Kies marker kleur op basis van contract "vergoed" en " niet vergoed"
      const icon =
        item.contract === "vergoed"
          ? iconGreen
          : iconRed;

      // Coördinaten
      const coord = [item.lat, item.lng];

      // Marker toevoegen aan cluster groep
      const marker = L.marker(coord, { icon }).addTo(clusterGroup);

      // Popup information 
      marker.bindPopup(
        `<b>${item.naam}</b><br>${item.adres}<br>Contract: ${item.contract}`
      );

      // Groot label bubble
      const label = L.divIcon({
        className: "label-bubble",
        html: `<div class="label-bubble">${item.naam}</div>`,
        iconSize: [0, 0],
        iconAnchor: [75, -10]
      });

      // Label toevoegen
      L.marker(coord, { icon: label }).addTo(map);
    });

    // Cluster markers op kaart zetten
    map.addLayer(clusterGroup);
  });

