
export { initMap, loadAndPlotTopLocations, parsePoint};

function initMap() {
    // Initialize the map
    const map = new google.maps.Map(document.getElementById('map_plot'), {
        center: { lat: 41.8781, lng: -87.6298 }, // Center the map over Chicago.
        zoom: 9 // Zoom level
    });

    // Load and plot the top 10 locations with the highest pickups
    loadAndPlotTopLocations(map);
}

// function loadAndPlotTopLocations(map) {
//     // Load the aggregated data CSV file
//     d3.csv('../data/aggregated_data_c.csv', d3.autoType).then(function(data) {
//         // Aggregate data by day and location, summing up the number of pickups
//         const aggregatedData = d3.rollups(data, 
//                                           v => d3.sum(v, d => d['Number of Pickups']), 
//                                           d => `${d.Year}-${d.Month}-${d.Day}`, 
//                                           d => d['Pickup Centroid Location']);

//         // Flatten the aggregated data and sort by the number of pickups in descending order
//         const flatData = aggregatedData.flatMap(([date, locations]) => 
//             Array.from(locations, ([location, count]) => ({
//                 date,
//                 location,
//                 count
//             }))
//         );

//         flatData.sort((a, b) => b.count - a.count);
//         console.log(flatData);

//         // Extract the top 10 locations
//         const topLocations = flatData.slice(0, 10);
//         console.log(topLocations);

//         // Plot each location on the map
//         topLocations.forEach(entry => {
//             const point = parsePoint(entry.location);
//             console.log(point)
//             const marker = new google.maps.Marker({
//                 position: point,
//                 map: map,
//                 title: `Date: ${entry.date}, Pickups: ${entry.count}`
//             });
//         });
//     }).catch(function(error) {
//         console.error('Error loading the CSV data:', error);
//     });
// }
function loadAndPlotTopLocations(map) {
    // Load the aggregated data CSV file
    d3.csv('../data/aggregated_data_c.csv', d3.autoType).then(function(data) {
        // Aggregate data by location across all days, summing up the number of pickups
        const aggregatedData = d3.rollups(data, 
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
            console.log("Parsed point:", point);
            if (point) {  // Check if the point is valid before plotting
                const marker = new google.maps.Marker({
                    position: point,
                    map: map,
                    title: `Pickups: ${count}`
                });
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

// function loadAndPlotTopLocations(map) {
//     // Load the aggregated data CSV file
//     d3.csv('../data/aggregated_data_c.csv', d3.autoType).then(function(data) {
//         // Aggregate data by day and location, summing up the number of pickups
//         const aggregatedData = d3.rollups(data, 
//                                           v => d3.sum(v, d => d['Number of Pickups']), 
//                                           d => `${d.Year}-${d.Month}-${d.Day}`, 
//                                           d => d['Pickup Centroid Location']);

//         // Flatten the aggregated data and sort by the number of pickups in descending order
//         const flatData = aggregatedData.flatMap(([date, locations]) => 
//             Array.from(locations, ([location, count]) => ({
//                 date,
//                 location,
//                 count
//             }))
//         );

//         flatData.sort((a, b) => b.count - a.count);
//         console.log("Aggregated and sorted data:", flatData);

//         // Ensure there are at least 10 locations
//         if (flatData.length < 10) {
//             console.log("Not enough locations with data. Locations found:", flatData.length);
//             return; // Exit if not enough locations
//         }

//         // Extract the top 10 locations
//         const topLocations = flatData.slice(0, 10);
//         console.log("Top locations:", topLocations);

//         // Plot each location on the map
//         topLocations.forEach(entry => {
//             const point = parsePoint(entry.location);
//             console.log(point)
//             if (point) {
//                 console.log(point)
//                 const marker = new google.maps.Marker({
//                     position: point,
//                     map: map,
//                     title: `Date: ${entry.date}, Pickups: ${entry.count}`
//                 });
//             } else {
//                 console.log("Invalid point for location:", entry.location);
//             }
//         });
//     }).catch(function(error) {
//         console.error('Error loading the CSV data:', error);
//     });
// }

// function parsePoint(pointString) {
//     // Extract latitude and longitude from the POINT string
//     const coordinates = pointString.match(/-?\d+\.\d+/g);
//     if (coordinates && coordinates.length === 2) {
//         return {
//             lat: parseFloat(coordinates[1]),
//             lng: parseFloat(coordinates[0])
//         };
//     } else {
//         console.error('Invalid point string:', pointString);
//         return null;
//     }
// }

