# Traffic Visualization

## Description  
This project presents an interactive web-based visualization of traffic and cab route trajectories in a city, using real mobility data to reveal patterns of route popularity, congestion, and time-based usage. It blends route data, map integration and visual design to assist city planners, transport analysts and data-enthusiasts in spotting key traffic dynamics at a glance.

## Key Features  
- Visual mapping of cab/vehicle trajectory data overlaid on city roads  
- Interactive filtering by time of day, day of week, or route segment (if available)  
- Uses D3.js (and possibly Leaflet or Google Maps API) for dynamic rendering and map layers  
- Enables “heat-map” or “flow” style views to identify high-traffic corridors, pickup/drop-off hotspots and temporal trends  
- Lightweight web deployment with HTML, CSS and JavaScript (no heavy frameworks required)  

## Why It’s Useful  
- **For city planners & transport engineers**: Quickly visualise where traffic density is highest or which routes are most frequently used, helping inform infrastructure planning or optimization.  
- **For researchers & analysts**: Serves as a practical example of mapping spatio-temporal data, cleaning trajectory logs, and building intuitive visual interfaces for mobility data.  
- **For developers & students**: Demonstrates how to integrate map APIs with custom visuals (D3/JS), handle large trajectory data sets, and build interactive web dashboards.

## Dataset & Methodology  
- Trajectory data: Cab/vehicle GPS (or sampled location) logs, including pickup/drop time stamps, route segments, and coordinates.  
- Map data: City road network and map base layer (via Google Maps Directions API or tile provider).  
- Processing steps:  
  1. Clean raw trajectory logs: filter invalid points, segment routes, assign timestamps.  
  2. Aggregate data by route, time-bin (e.g., hour, weekday/weekend), and location (road segment or zone).  
  3. Merge with map geometry and overlay on the map layer.  
  4. Visualise: render trajectories, colour-code by usage or time, allow interactive filtering and zoom/pan.  
- Built using HTML/CSS/JavaScript; uses D3.js for visualization and the Google Maps Directions API (or similar) for route plotting.

## Usage  
1. Clone the repository:  
   ```bash
   git clone https://github.com/shreyanshraj/ShreyanshRaj-Traffic-Visualization.git


TrafficViz
IMPORTANT:-
index.html:- You need to populate google the API with secret key.
In line 19, please replace YOUR_KEY_HERE with google maps secret API key
