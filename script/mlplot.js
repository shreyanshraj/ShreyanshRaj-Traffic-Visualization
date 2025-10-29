
export {initMap,plotTopLocations}

function initMap(date) {
    var container = L.DomUtil.get('map_plot_algo');
    if (container != null) {
        container._leaflet_id = null;
    }
  const map = L.map('map_plot_algo').setView([41.8781, -87.6298], 8.75); // Set the center of the map and zoom level
    // const map = L.map('map').setView([41.8781, -87.6298], 11); // Adjust the center as necessary

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);

    // Assuming you know the date you want to filter for, format "YYYY-MM-DD"
    // plotTopLocations(map, "2024-02-29");
    plotTopLocations(map, date);
    console.log("2911")
}

function plotTopLocations(map, date) {
    // console.log("../data/predicted_pickups_top20.csv")
    d3.csv('../data/predicted_pickups_top20.csv', d3.autoType).then(data => {
        const filteredData = data.filter(d =>
            `${d.year}-${d.month.toString().padStart(2, '0')}-${d.date.toString().padStart(2, '0')}` === date);

        const sortedData = filteredData.sort((a, b) => b['Predicted Number of Pickups'] - a['Predicted Number of Pickups']);
        const topTen = sortedData.slice(0, 10);
        console.log("hello:",topTen)

        topTen.forEach(location => {
            const marker = L.marker([location['Pickup Centroid Latitude'], location['Pickup Centroid Longitude']], {
                title: `Pickups: ${location['Predicted Number of Pickups']}`
            }).addTo(map);

            marker.bindPopup(`<b>Latitude:</b> ${location['Pickup Centroid Latitude']}<br><b>Longitude:</b> ${location['Pickup Centroid Longitude']}<br><b>Pickups:</b> ${location['Predicted Number of Pickups']}<br><b>Date:</b> ${date}`);
        });
    });
}


