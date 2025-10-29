export { initMap,loadAndComputeRoads };

const roadFrequencies = new Map();
function initMap() {
    console.log("initMap called");
    loadAndComputeRoads();
}
// Function to process the Google Directions API response to extract road names
function processDirectionsResult(result) {
    const roadNames = [];
    result.routes[0].legs.forEach(leg => {
      leg.steps.forEach(step => {
        // Extracting road name from the HTML instructions
        const div = document.createElement('div');
        div.innerHTML = step.instructions;
        let roadName = div.textContent || div.innerText || "";
        roadName = roadName.split(" onto ")[1];
        if (roadName) {
          roadNames.push(roadName);
        }
      });
    });
    return roadNames;
  }
  
  // Updating roadFrequencies
function updateRoadFrequencies(roadNames) {
    roadNames.forEach(name => {
      if (name) {
        roadFrequencies.set(name, (roadFrequencies.get(name) || 0) + 1);
      }
    });
}
  
function computeRoadFrequencies(data, callback) {
    const directionsService = new google.maps.DirectionsService();

    let activeRequests = 0;
    const MAX_CONCURRENT_REQUESTS = 20; // Adjust this value after pulling the code, high number concurrent requests may crash your lappy based on your computing power
  
    function processNextBatch(startIndex) {
      if (startIndex >= data.length && activeRequests === 0) {
        callback(roadFrequencies);
        return;
      }
  
      //A batch of concurrent requests
      for (let i = startIndex; i < Math.min(startIndex + MAX_CONCURRENT_REQUESTS, data.length); i++) {
        makeDirectionsCall(i);
      }
    }
  
    function makeDirectionsCall(index) {
      if (index >= data.length) {
        return;
      }
    
      let trip = data[index];
      const request = {
        origin: new google.maps.LatLng(trip['Pickup Latitude'], trip['Pickup Longitude']),
        destination: new google.maps.LatLng(trip['Dropoff Latitude'], trip['Dropoff Longitude']),
        travelMode: google.maps.TravelMode.DRIVING
      };
    
      activeRequests++;
      directionsService.route(request, (response, status) => {
        activeRequests--;
        if (status === google.maps.DirectionsStatus.OK) {
          const roadNames = processDirectionsResult(response);
          updateRoadFrequencies(roadNames); // Update frequencies with new road names
        } else {
          console.error('Directions request failed due to', status);
        }
  
        //process the next item
        if (activeRequests < MAX_CONCURRENT_REQUESTS) {
          processNextBatch(index + 1);
        }
      });
    }
    // Start processing from the first trip
    processNextBatch(0); 
  }


function plotTopRoads(roadFrequencies) {
    // removing Loading text
    d3.select("#loadingText").remove();
    // Convert the Map to an array and sort it by frequency in descending order
    const sortedRoads = Array.from(roadFrequencies.entries()).sort((a, b) => b[1] - a[1]);
    const topTenRoads = sortedRoads.slice(0, 10);

    const margin = { top: 10, right: 150, bottom: 70, left: 40 },
        width = 380 - margin.left - margin.right,
        height = 240 - margin.top - margin.bottom;

    // Clear previous svg content
    d3.select("#svg4").selectAll("*").remove();

    // Define the color scale
    const color = d3.scaleOrdinal()
        .domain(topTenRoads.map(d => d[0]))
        .range(d3.schemeCategory10);

    // Create the svg element
    const svg = d3.select("#svg4")
        .attr("width", width + margin.left + margin.right)
        .attr("height", height + margin.top + margin.bottom)
        .append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    // X axis
    const x = d3.scaleBand()
        .range([0, width])
        .domain(topTenRoads.map(d => d[0]))
        .padding(0.1);
    svg.append("g")
        .attr("transform", `translate(0,${height})`)
        .call(d3.axisBottom(x))
        .selectAll("text")
        .attr("transform", "translate(-10,0)rotate(-45)")
        .style("text-anchor", "end")
        .text(d => d.substring(0, 3));

    // Y axis
    const y = d3.scaleLinear()
        .domain([0, d3.max(topTenRoads, d => d[1])])
        .range([height, 0]);
    svg.append("g")
        .call(d3.axisLeft(y));

    // Bars
    svg.selectAll(".bar")
        .data(topTenRoads)
        .enter()
        .append("rect")
        .attr("class", "bar")
        .attr("x", d => x(d[0]))
        .attr("y", d => y(d[1]))
        .attr("width", x.bandwidth())
        .attr("height", d => height - y(d[1]))
        .attr("fill", d => color(d[0]));

    // Legend
    const legend = svg.append("g")
        .attr("class", "legend")
        .attr("transform", `translate(${width + margin.left}, 0)`)
        .selectAll("g")
        .data(topTenRoads.map(d => d[0]))
        .enter()
        .append("g");

    // Legend rectangles
    legend.append("rect")
        .attr("y", (d, i) => i * 20 -9)
        .attr("width", 10)
        .attr("height", 10)
        .attr("fill", d => color(d));

    // Legend text
    legend.append("text")
        .attr("x", 20)
        .attr("y", (d, i) => i * 20)
        .text(d => d)
        .style("font-size", "10px");
}

  
  
  // Loads the CSV and starts the processing
  function loadAndComputeRoads() {
    // Adding a simple loading text
    d3.select("#svg4").append("text")
        .attr("id", "loadingText")
        .attr("x", "50%")
        .attr("y", "50%")
        .attr("text-anchor", "middle")
        .text("Loading...");

    d3.csv('../data/cleaned_data.csv', d3.autoType).then(data => {
        computeRoadFrequencies(data, roadFrequencies => {
            plotTopRoads(roadFrequencies);
        });
    }).catch(error => {
        console.error('Error loading the CSV data:', error);
    });
}

  
