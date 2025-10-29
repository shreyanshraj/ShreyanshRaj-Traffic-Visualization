export { initMap, loadAndPlotRoutes };
let map;
let bounds;

function initMap() {
    map = new google.maps.Map(document.getElementById('map'), {
        center: {lat: 41.8781, lng: -87.6298}, // Center the map over Chicago.
        zoom: 8
    });
    bounds = new google.maps.LatLngBounds();
    // Call the function to load and plot routes here
    loadAndPlotRoutes();
}

function computeAndDisplayRoute(directionsService, directionsRenderer, origin, destination) {

    if (!origin || !destination || isNaN(origin.lat) || isNaN(origin.lng) || isNaN(destination.lat) || isNaN(destination.lng)) {
        console.error('Invalid origin or destination coordinates', origin, destination);
        return; // Do not make a request if the coordinates are invalid.
    }
    directionsService.route({
        origin: origin,
        destination: destination,
        travelMode: 'DRIVING'
    }, (response, status) => {
        if (status === 'OK') {
            directionsRenderer.setDirections(response);
            const route = response.routes[0];
            for (let i = 0; i < route.legs.length; i++) {
                bounds.extend(route.legs[i].start_location);
                bounds.extend(route.legs[i].end_location);
            }
            map.fitBounds(bounds);
        } else {
            console.error('Directions request failed:', status, origin, destination, response);
        }
    });
}

function plotAllRoutes(data) {
    const directionsService = new google.maps.DirectionsService();
    const batchSize = 10;
    let batchIndex = 0;

    const plotBatch = () => {
        // Get the current batch to process
        const batchData = data.slice(batchIndex, batchIndex + batchSize);

        // Check if batchData is not empty and all entries are valid
        if (batchData.length === 0 || batchData.every(route => {
            return isNaN(parseFloat(route['Pickup Latitude'])) ||
                   isNaN(parseFloat(route['Pickup Longitude'])) ||
                   isNaN(parseFloat(route['Dropoff Latitude'])) ||
                   isNaN(parseFloat(route['Dropoff Longitude']));
        })) {
            console.log('No more valid route data to process.');
            return; // Exit the function if no valid data is left
        }

        batchData.forEach(route => {
            const directionsRenderer = new google.maps.DirectionsRenderer({
                map: map,
                suppressMarkers: true,
                preserveViewport: true
            });
            const origin = {
                lat: parseFloat(route['Pickup Latitude']), 
                lng: parseFloat(route['Pickup Longitude'])
            };
            const destination = {
                lat: parseFloat(route['Dropoff Latitude']), 
                lng: parseFloat(route['Dropoff Longitude'])
            };
            computeAndDisplayRoute(directionsService, directionsRenderer, origin, destination);
        });

        // Increment the batchIndex
        batchIndex += batchSize;
        if (batchIndex < data.length) {
            // Continue with the next batch after a delay
            setTimeout(plotBatch, 2000);
        }
    };
    
    // Start processing the first batch
    plotBatch();
}

function loadAndPlotRoutes() {
    d3.csv('../data/cleaned_data.csv', d3.autoType).then(function(data) {
        plotAllRoutes(data);
    }).catch(function(error) {
        console.error('Error loading the CSV data:', error);
    });
}
