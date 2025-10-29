
export { initMap, loadAndPlotTopLocations,parsePoint}

function initMap(startDate, endDate) {
  var container = L.DomUtil.get('map_plot');
    if (container != null) {
        container._leaflet_id = null;
    }
  const map = L.map('map_plot').setView([41.8781, -87.6298], 8.75); // Set the center of the map and zoom level

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors'
  }).addTo(map);

  loadAndPlotTopLocations(map, startDate, endDate);
}
function loadAndPlotTopLocations(map, startDate, endDate) {
  console.log("leaf function called :", startDate,endDate);
  d3.csv('../data/aggregated_data_c.csv', d3.autoType).then(function(data) {
      // Filter data by the specified date range
      const filteredData = data.filter(d => {
          const date = new Date(d.Year, d.Month - 1, d.Day);
          const start = new Date(startDate);
          const end = new Date(endDate);
          return date >= start && date <= end;
      });
      console.log("here:",startDate,endDate)

      console.log(filteredData)

      // Aggregate data by location across the filtered days, summing up the number of pickups
      const aggregatedData = d3.rollups(filteredData, 
                                        v => d3.sum(v, d => d['Number of Pickups']), 
                                        d => d['Pickup Centroid Location']);  // Aggregate just by location

      // Sort by the number of pickups in descending order
      aggregatedData.sort((a, b) => b[1] - a[1]);
      console.log("Aggregated and sorted data by location:", aggregatedData);

      // Extract the top 10 locations
      const topLocations = aggregatedData.slice(0, 10);
      console.log("Top locations:", topLocations);

      // Plot each location on the map
      topLocations.forEach(([location, count]) => {
          const point = parsePoint(location);
          if (point) {
              const marker = L.marker([point.lat, point.lng]).addTo(map);
              marker.bindPopup(`<strong>Pickups:</strong> ${count}`);
          } else {
              console.log("Invalid point for location:", location);
          }
      });
  }).catch(function(error) {
      console.error('Error loading the CSV data:', error);
  });
}
function parsePoint(pointString) {
  // Extract latitude and longitude from the POINT string
  const coordinates = pointString.match(/-?\d+\.\d+/g);
  if (coordinates && coordinates.length === 2) {
      return {
          lat: parseFloat(coordinates[1]),
          lng: parseFloat(coordinates[0])
      };
  } else {
      console.error('Invalid point string:', pointString);
      return null;
  }
}
