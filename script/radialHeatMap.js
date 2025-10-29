// -------------------------------------
//      References
// -------------------------------------
// Circular Bar Chart: https://d3-graph-gallery.com/graph/circular_barplot_basic.html
export function makeRadialHeatMap(startDate, endDate, startTime, endTime) {
  console.log("Making radial heat map...!");
  // Getting the svg dimensions
  var heatMapSvg = document.querySelector("#svg_timerad");
  const margin = { top: 10, right: 10, bottom: 10, left: 30 };
  const height = heatMapSvg.clientHeight;
  const width = heatMapSvg.clientWidth;
  const radius = Math.min(width, height) / 2;
  // Read the data from the CSV file
  d3.csv("../data/cleaned_data.csv").then(function (data) {
    data = filterDataDate(data, startDate, endDate, startTime, endTime);
    var speedHourCount = countSpeedTime(data);
    // Populating the data with some dummy values
    // Define the dimensions of the heat map
    // Remove elements
    var svg = d3
      .select("#heat-Map")
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr(
        "transform",
        `translate(${width / 2 + margin.left}, ${height / 2 + margin.top})`
      );

    // Define the color scale for the heat map
    var colorScale = d3
      .scaleSequential()
      .domain([0, 6])
      .interpolator(d3.interpolateGreens);
    var colorScale2 = d3
      .scaleSequential()
      .domain([0, 47])
      .interpolator(d3.interpolateGreens);

    // Create the SVG container for the heat map
    var svg = d3.select("#svg_timerad");
    console.log(svg);
    // Create the x-axis scale
    // Create the angle scale
    var angleScale = d3
      .scaleBand()
      .domain(d3.range(0, 24))
      .range([0, 2 * Math.PI])
      .padding(0);

    // Create the radius scale
    var radiusScale = d3
      .scaleBand()
      .domain([
        "0",
        "0-9km/hr",
        "10-19km/hr",
        "20-29km/hr",
        "30-39km/hr",
        "40-49km/hr",
        "50-59km/hr",
        ">60km/hr",
      ])
      .range([0, radius - 80])
      .padding(0);
    d3.select("#svg_timerad").selectAll("text").remove();
    d3.select("#svg_timerad").selectAll("g").remove();
    var exists = document.querySelectorAll(".radial-heat-map");

    // ----------------------------------
    // Adding Dummy values
    // ----------------------------------
    for (let speed = 10; speed <= 70; speed = speed + 10) {
      for (let time = 0; time < 24; time++) {
        var dummy = {};
        dummy["Trip Start Timestamp"] = "26-02-2024 " + time + ":30x  ";
        dummy["Speed km/h"] = speed - 5;

        data.push(dummy);
      }
    }
    if (exists.length == 0) {
      var labelsGroup = svg.append("g");
      var centroid = [width, height];

      // Create the heat map sectors
      svg
        .selectAll("path")
        .data(data)
        .enter()
        .append("path")
        .attr("class", "radial-heat-map")
        .attr("d", function (d) {
          var speed = d["Speed km/h"];
          var tripStartHour = d["Trip Start Timestamp"]
            .split(" ")[1]
            .split(":")[0];
          if (0 <= speed && speed <= 9) {
            var arcGenerator = d3
              .arc()
              .innerRadius(radiusScale("0-9km/hr"))
              .outerRadius(radiusScale("0-9km/hr") + radiusScale.bandwidth())
              .startAngle(angleScale(Number(tripStartHour)))
              .endAngle(
                angleScale(Number(tripStartHour)) + angleScale.bandwidth()
              );

            return arcGenerator();
            // return radiusScale("0-9km/hr") * Math.cos(angleScale(Number(tripStartHour)));
          } else if (9 < speed && speed <= 19) {
            var arcGenerator = d3
              .arc()
              .innerRadius(radiusScale("10-19km/hr"))
              .outerRadius(radiusScale("10-19km/hr") + radiusScale.bandwidth())
              .startAngle(angleScale(Number(tripStartHour)))
              .endAngle(
                angleScale(Number(tripStartHour)) + angleScale.bandwidth()
              );

            return arcGenerator();
            // return radiusScale("10-19km/hr") * Math.cos(angleScale(Number(tripStartHour)));
          } else if (19 < speed && speed <= 29) {
            var arcGenerator = d3
              .arc()
              .innerRadius(radiusScale("20-29km/hr"))
              .outerRadius(radiusScale("20-29km/hr") + radiusScale.bandwidth())
              .startAngle(angleScale(Number(tripStartHour)))
              .endAngle(
                angleScale(Number(tripStartHour)) + angleScale.bandwidth()
              );

            return arcGenerator();
            // return radiusScale("20-29km/hr") * Math.cos(angleScale(Number(tripStartHour)));
          } else if (29 < speed && speed <= 39) {
            var arcGenerator = d3
              .arc()
              .innerRadius(radiusScale("30-39km/hr"))
              .outerRadius(radiusScale("30-39km/hr") + radiusScale.bandwidth())
              .startAngle(angleScale(Number(tripStartHour)))
              .endAngle(
                angleScale(Number(tripStartHour)) + angleScale.bandwidth()
              );

            return arcGenerator();
            // return radiusScale("30-39km/hr") * Math.cos(angleScale(Number(tripStartHour)));
          } else if (39 < speed && speed <= 49) {
            var arcGenerator = d3
              .arc()
              .innerRadius(radiusScale("40-49km/hr"))
              .outerRadius(radiusScale("40-49km/hr") + radiusScale.bandwidth())
              .startAngle(angleScale(Number(tripStartHour)))
              .endAngle(
                angleScale(Number(tripStartHour)) + angleScale.bandwidth()
              );

            return arcGenerator();
            // return radiusScale("40-49km/hr") * Math.cos(angleScale(Number(tripStartHour)));
          } else if (49 < speed && speed <= 59) {
            var arcGenerator = d3
              .arc()
              .innerRadius(radiusScale("50-59km/hr"))
              .outerRadius(radiusScale("50-59km/hr") + radiusScale.bandwidth())
              .startAngle(angleScale(Number(tripStartHour)))
              .endAngle(
                angleScale(Number(tripStartHour)) + angleScale.bandwidth()
              );

            return arcGenerator();
            // return radiusScale("50-59km/hr") * Math.cos(angleScale(Number(tripStartHour)));
          } else if (speed > 59) {
            var arcGenerator = d3
              .arc()
              .innerRadius(radiusScale(">60km/hr"))
              .outerRadius(radiusScale(">60km/hr") + radiusScale.bandwidth())
              .startAngle(angleScale(Number(tripStartHour)))
              .endAngle(
                angleScale(Number(tripStartHour)) + angleScale.bandwidth()
              );

            return arcGenerator();
          }
        })
        // .attr("stroke", "white")
        // .attr("stroke-width", 0.1)
        .attr(
          "transform",
          `translate(${width / 2 + margin.left - 30}, ${
            height / 2 + margin.top - 10
          })`
        )
        .attr("fill", "#BBB")
        .attr("opacity", 0)
        .transition()
        .duration(500)
        .attr("opacity", 1)
        .transition()
        .duration(1000)
        .attr("fill", function (d) {
          var tripStartHour = String(
            Number(d["Trip Start Timestamp"].split(" ")[1].split(":")[0])
          );
          if (
            Number(tripStartHour) < Number(startTime.split(":")[0]) ||
            Number(tripStartHour) > Number(endTime.split(":")[0])
          ) {
            return "#BBB";
          } else {
            var speed = String(Number(Math.floor(d["Speed km/h"] / 10)));
            return colorScale2(Number(speedHourCount[tripStartHour][speed]));
          }
        });

      labelsGroup
        .selectAll("text")
        .data(angleScale.domain())
        .enter()
        .append("text")
        .attr("x", function (d) {
          var labelRadius = radiusScale.range()[1] + 12; // Distance from the outer radius of the heatmap
          var labelAngle = angleScale(d) - Math.PI / 2; // Position the labels outside the heatmap
          return labelRadius * Math.cos(labelAngle);
        })
        .attr("y", function (d) {
          var labelRadius = radiusScale.range()[1] + 14; // Distance from the outer radius of the heatmap
          var labelAngle = angleScale(d) - Math.PI / 2; // Position the labels outside the heatmap
          return labelRadius * Math.sin(labelAngle);
        })
        .attr("text-anchor", "end")
        .text(function (d) {
          return d;
        })
        .attr(
          "transform",
          `translate(${width / 2 + margin.left - 28}, ${
            height / 2 + margin.top - 8
          })`
        );
      // .attr("fill", "red");
      // .attr("transform", "translate("+(width/2 - )+")");

      // Add the x-axis
      // svg
      //   .append("g")
      //   .call(d3.axisBottom(angleScale))
      //   .attr(
      //     "transform",
      //     `translate(${width / 2 + margin.left - 30}, ${
      //       height / 2 + margin.top - 10
      //     })`
      //   );

      // Add the y-axis
      svg
        .append("g")
        .call(d3.axisLeft(radiusScale))
        .attr(
          "transform",
          `translate(${width / 2 + margin.left - 30}, ${
            height / 2 + margin.top - 10
          })`
        );
      // Style the axis label
      svg.selectAll(".tick text").style("fill", "orange");
    } else {
      var labelsGroup = svg.append("g");
      var centroid = [width, height];
      // svg.selectAll(".radial-heat-map").transition().duration(1000).attr("d", function(){
      //   var arcGenerator = d3
      //         .arc()
      //         .innerRadius(radiusScale("0-9km/hr"))
      //         .outerRadius(radiusScale("0-9km/hr") + radiusScale.bandwidth())
      //         .startAngle(angleScale(Number(tripStartHour)))
      //         .endAngle(
      //           angleScale(Number(tripStartHour)) + angleScale.bandwidth()
      //         );
      // }).remove();
      // Create the heat map sectors
      svg
        .selectAll(".radial-heat-map")
        // .data(data)
        // .enter()
        // .append("path")
        // .attr("class", "radial-heat-map")
        // .attr("d", function (d) {
        //   var speed = d["Speed km/h"];
        //   // console.log(d["Trip Start Timestamp"]);
        //   var tripStartHour = d["Trip Start Timestamp"]
        //     .split(" ")[1]
        //     .split(":")[0];
        //   // console.log(tripStartHour);
        //   if (0 <= speed && speed <= 9) {
        //     var arcGenerator = d3
        //       .arc()
        //       .innerRadius(radiusScale("0-9km/hr"))
        //       .outerRadius(radiusScale("0-9km/hr") + radiusScale.bandwidth())
        //       .startAngle(angleScale(Number(tripStartHour)))
        //       .endAngle(
        //         angleScale(Number(tripStartHour)) + angleScale.bandwidth()
        //       );

        //     return arcGenerator();
        //     // return radiusScale("0-9km/hr") * Math.cos(angleScale(Number(tripStartHour)));
        //   } else if (9 < speed && speed <= 19) {
        //     var arcGenerator = d3
        //       .arc()
        //       .innerRadius(radiusScale("10-19km/hr"))
        //       .outerRadius(radiusScale("10-19km/hr") + radiusScale.bandwidth())
        //       .startAngle(angleScale(Number(tripStartHour)))
        //       .endAngle(
        //         angleScale(Number(tripStartHour)) + angleScale.bandwidth()
        //       );

        //     return arcGenerator();
        //     // return radiusScale("10-19km/hr") * Math.cos(angleScale(Number(tripStartHour)));
        //   } else if (19 < speed && speed <= 29) {
        //     var arcGenerator = d3
        //       .arc()
        //       .innerRadius(radiusScale("20-29km/hr"))
        //       .outerRadius(radiusScale("20-29km/hr") + radiusScale.bandwidth())
        //       .startAngle(angleScale(Number(tripStartHour)))
        //       .endAngle(
        //         angleScale(Number(tripStartHour)) + angleScale.bandwidth()
        //       );

        //     // console.log(Number(tripStartHour));
        //     return arcGenerator();
        //     // return radiusScale("20-29km/hr") * Math.cos(angleScale(Number(tripStartHour)));
        //   } else if (29 < speed && speed <= 39) {
        //     var arcGenerator = d3
        //       .arc()
        //       .innerRadius(radiusScale("30-39km/hr"))
        //       .outerRadius(radiusScale("30-39km/hr") + radiusScale.bandwidth())
        //       .startAngle(angleScale(Number(tripStartHour)))
        //       .endAngle(
        //         angleScale(Number(tripStartHour)) + angleScale.bandwidth()
        //       );

        //     return arcGenerator();
        //     // return radiusScale("30-39km/hr") * Math.cos(angleScale(Number(tripStartHour)));
        //   } else if (39 < speed && speed <= 49) {
        //     var arcGenerator = d3
        //       .arc()
        //       .innerRadius(radiusScale("40-49km/hr"))
        //       .outerRadius(radiusScale("40-49km/hr") + radiusScale.bandwidth())
        //       .startAngle(angleScale(Number(tripStartHour)))
        //       .endAngle(
        //         angleScale(Number(tripStartHour)) + angleScale.bandwidth()
        //       );

        //     return arcGenerator();
        //     // return radiusScale("40-49km/hr") * Math.cos(angleScale(Number(tripStartHour)));
        //   } else if (49 < speed && speed <= 59) {
        //     var arcGenerator = d3
        //       .arc()
        //       .innerRadius(radiusScale("50-59km/hr"))
        //       .outerRadius(radiusScale("50-59km/hr") + radiusScale.bandwidth())
        //       .startAngle(angleScale(Number(tripStartHour)))
        //       .endAngle(
        //         angleScale(Number(tripStartHour)) + angleScale.bandwidth()
        //       );

        //     return arcGenerator();
        //     // return radiusScale("50-59km/hr") * Math.cos(angleScale(Number(tripStartHour)));
        //   } else if (speed > 59) {
        //     var arcGenerator = d3
        //       .arc()
        //       .innerRadius(radiusScale(">60km/hr"))
        //       .outerRadius(radiusScale(">60km/hr") + radiusScale.bandwidth())
        //       .startAngle(angleScale(Number(tripStartHour)))
        //       .endAngle(
        //         angleScale(Number(tripStartHour)) + angleScale.bandwidth()
        //       );

        //     return arcGenerator();
        //   }
        // })
        .transition()
        .duration(1500)
        .attr("fill", function (d) {
          var tripStartHour = String(
            Number(d["Trip Start Timestamp"].split(" ")[1].split(":")[0])
          );
          var endT =
            Number(endTime.split(":")[0]) == 0
              ? 24
              : Number(endTime.split(":")[0]);
          if (
            Number(tripStartHour) < Number(startTime.split(":")[0]) ||
            Number(tripStartHour) >= endT
          ) {
            return "#BBB";
          } else {
            var speed = String(Number(Math.floor(d["Speed km/h"] / 10)));
            return colorScale2(Number(speedHourCount[tripStartHour][speed]));
          }
        })
        // .attr("stroke", "white")
        // .attr("stroke-width", 0.1)
        .attr(
          "transform",
          `translate(${width / 2 + margin.left - 30}, ${
            height / 2 + margin.top - 10
          })`
        );

      labelsGroup
        .selectAll("text")
        .data(angleScale.domain())
        .enter()
        .append("text")
        .attr("x", function (d) {
          var labelRadius = radiusScale.range()[1] + 12; // Distance from the outer radius of the heatmap
          var labelAngle = angleScale(d) - Math.PI / 2; // Position the labels outside the heatmap
          return labelRadius * Math.cos(labelAngle);
        })
        .attr("y", function (d) {
          var labelRadius = radiusScale.range()[1] + 14; // Distance from the outer radius of the heatmap
          var labelAngle = angleScale(d) - Math.PI / 2; // Position the labels outside the heatmap
          return labelRadius * Math.sin(labelAngle);
        })
        .attr("text-anchor", "end")
        .text(function (d) {
          return d;
        })
        .attr(
          "transform",
          `translate(${width / 2 + margin.left - 28}, ${
            height / 2 + margin.top - 8
          })`
        );
      // .attr("fill", "red");
      // .attr("transform", "translate("+(width/2 - )+")");

      // Add the x-axis
      // svg
      //   .append("g")
      //   .call(d3.axisBottom(angleScale))
      //   .attr(
      //     "transform",
      //     `translate(${width / 2 + margin.left - 30}, ${
      //       height / 2 + margin.top - 10
      //     })`
      //   );

      // Add the y-axis
      svg
        .append("g")
        .call(d3.axisLeft(radiusScale))
        .attr(
          "transform",
          `translate(${width / 2 + margin.left - 30}, ${
            height / 2 + margin.top - 10
          })`
        );
      // Style the axis label
      svg.selectAll(".tick text").style("fill", "orange");
    }

    // Make the outer chart
    makeOuterRadialBarChart(
      data,
      startTime,
      endTime,
      margin,
      width,
      height,
      radius,
      radius + 50,
      svg
    );
  });
}
function filterDataDate(data, startDate, endDate, startTime, endTime) {
  const start = Number(startDate.split("-")[2]);
  const end = Number(endDate.split("-")[2]);
  const begin = Number(startTime.split(":")[0]);
  const finish =
    Number(endTime.split(":")[0]) == 0 ? 24 : Number(endTime.split(":")[0]);
  var returnable = [];
  for (let element of data) {
    var tripDate = Number(
      element["Trip Start Timestamp"].split(" ")[0].split("-")[0]
    );

    if (start <= tripDate && end >= tripDate) {
      var tripTime = element["Trip Start Timestamp"];
      tripTime = Number(tripTime.split(" ")[1].split(":")[0]);
      // console.log(tripTime);
      if (begin <= tripTime && finish >= tripTime) {
        returnable.push(element);
      }
    }
  }
  return returnable;
}
function countSpeedTime(data) {
  var returnable = {};
  for (var time = 0; time <= 23; time++) {
    returnable[String(time)];
    var speedCount = {};
    for (var speed = 0; speed <= 6; speed++) {
      speedCount[String(speed)] = 5;
    }
    returnable[String(time)] = speedCount;
  }
  for (let element of data) {
    var tripStartHour = String(
      Number(element["Trip Start Timestamp"].split(" ")[1].split(":")[0])
    );
    var speed = String(Number(Math.floor(element["Speed km/h"] / 10)));
    returnable[tripStartHour][speed]++;
  }

  return returnable;
}
function filterWithTime(data, startTime, endTime) {
  var start = Number(startTime.split(":")[0]);
  var end =
    Number(endTime.split(":")[0]) == 0 ? 24 : Number(endTime.split(":")[0]);

  var returnable = [];
  returnable.push(0);
  returnable.push(0);
  returnable.push(0);
  returnable.push(0);
  returnable.push(0);
  returnable.push(0);
  returnable.push(0);
  returnable.push(0);

  for (let element of data) {
    var hour = Number(
      element["Trip Start Timestamp"].split(" ")[1].split(":")[0]
    );
    // console.log(rideTime);
    if (hour >= start && hour < end) {
      if (hour >= 0 && hour < 3) {
        returnable[0]++;
      } else if (hour >= 3 && hour < 6) {
        returnable[1]++;
      } else if (hour >= 6 && hour < 9) {
        returnable[2]++;
      } else if (hour >= 9 && hour < 12) {
        returnable[3]++;
      } else if (hour >= 12 && hour < 15) {
        returnable[4]++;
      } else if (hour >= 15 && hour < 18) {
        returnable[5]++;
      } else if (hour >= 18 && hour < 21) {
        returnable[6]++;
      } else {
        returnable[7]++;
      }
    }
  }
  return returnable;
}
function makeOuterRadialBarChart(
  data,
  startTime,
  endTime,
  margin,
  width,
  height,
  innerRadius,
  outerRadius,
  svgElement
) {
  // Filter
  var usableData = filterWithTime(data, startTime, endTime);
  // Declarations
  // filterWithTime(data, startTime, endTime);
  // Chart
  // X scale
  var xScale = d3
    .scaleBand()
    .range([0, 2 * Math.PI])
    // .align(0)
    .domain(["0", "1", "2", "3", "4", "5", "6", "7"]);
  var yScale = d3
    .scaleRadial()
    .range([innerRadius - 50, outerRadius - 60])
    .domain([0, 300]);
  // .padding(0);

  // Add bars
  var exists = document.querySelectorAll(".circular-chart");
  if (exists.length == 0) {
    svgElement
      // .select("g")
      .selectAll(".circular-chart")
      .data(usableData)
      .enter()
      .append("path")
      .attr("class", "circular-chart")
      .attr("fill", (d, i) => {
        if (d == 0) {
          console.log(i);
          return "#BBB";
        } else {
          return "#FF4949";
        }
      })
      .attr("opacity", 0)
      .attr("d", (d, i) => {
        var arcGenerator = d3
          .arc()
          .innerRadius(innerRadius - 50)
          .outerRadius(function () {
            return yScale(d);
          })
          .startAngle(function () {
            return xScale(String(i));
          })
          .endAngle(function () {
            return xScale(String(i)) + xScale.bandwidth();
          })
          .padAngle(0.01)
          .padRadius(innerRadius);
        return arcGenerator();
      })
      .attr(
        "transform",
        `translate(${width / 2 + margin.left - 30}, ${
          height / 2 + margin.top - 10
        })`
      )
      .transition()
      .delay(500)
      .duration(1000)
      .attr("opacity", 0.5)
      .attr("stoke", "white")
      .attr("stroke-width", 2);

    svgElement
      // .select("g")
      .selectAll(".circular-chart-border")
      .data(usableData)
      .enter()
      .append("path")
      .attr("class", "circular-chart-border")
      .attr("fill", (d, i) => {
        if (d != 0) {
          return "#FF4949";
        } else {
          return "#BBB";
        }
      })
      .attr(
        "transform",
        `translate(${width / 2 + margin.left - 30}, ${
          height / 2 + margin.top - 10
        })`
      )
      .transition()
      .duration(1000)
      .attr("opacity", 1)
      .attr("d", (d, i) => {
        var arcGenerator = d3
          .arc()
          .innerRadius(innerRadius - 50 + (yScale(d) - (innerRadius - 50)))
          .outerRadius(function () {
            return yScale(d) + (yScale(20) - (innerRadius - 50));
          })
          .startAngle(function () {
            return xScale(String(i));
          })
          .endAngle(function () {
            return xScale(String(i)) + xScale.bandwidth();
          })
          .padAngle(0.01)
          .padRadius(innerRadius);
        return arcGenerator();
      })
      .attr("stoke", "white")
      .attr("stroke-width", 2);
  } else {
    svgElement
      // .select("g")
      .selectAll(".circular-chart-border")
      .data(usableData)
      // .enter()
      // .append("path")
      // .attr("class", "circular-chart-border")
      .attr("fill", (d, i) => {
        if (d != 0) {
          return "#FF4949";
        } else {
          return "#BBB";
        }
      })
      .attr("opacity", 1)
      .transition()
      .duration(1500)
      .attr("d", (d, i) => {
        var arcGenerator = d3
          .arc()
          .innerRadius(innerRadius - 50 + (yScale(d) - (innerRadius - 50)))
          .outerRadius(function () {
            return yScale(d) + (yScale(20) - (innerRadius - 50));
          })
          .startAngle(function () {
            return xScale(String(i));
          })
          .endAngle(function () {
            return xScale(String(i)) + xScale.bandwidth();
          })
          .padAngle(0.01)
          .padRadius(innerRadius);
        return arcGenerator();
      })
      .attr(
        "transform",
        `translate(${width / 2 + margin.left - 30}, ${
          height / 2 + margin.top - 10
        })`
      )
      .attr("stoke", "white")
      .attr("stroke-width", 2);

    svgElement
      // .select("g")
      .selectAll(".circular-chart")
      .data(usableData)
      // .enter()
      // .append("path")
      .attr("class", "circular-chart")
      .attr("fill", (d, i) => {
        if (d == 0) {
          return "#BBB";
        } else {
          return "#FF4949";
        }
      })
      .transition()
      .duration(500)
      .attr("opacity", 0)
      .transition()
      .delay(500)
      .attr(
        "transform",
        `translate(${width / 2 + margin.left - 30}, ${
          height / 2 + margin.top - 10
        })`
      )
      .attr("d", (d, i) => {
        var arcGenerator = d3
          .arc()
          .innerRadius(innerRadius - 50)
          .outerRadius(function () {
            return yScale(d);
          })
          .startAngle(function () {
            return xScale(String(i));
          })
          .endAngle(function () {
            return xScale(String(i)) + xScale.bandwidth();
          })
          .padAngle(0.01)
          .padRadius(innerRadius);
        return arcGenerator();
      })
      .transition()
      // .delay(500)
      .duration(500)
      .attr("opacity", 0.5)
      .attr("stoke", "white")
      .attr("stroke-width", 2);
  }
}
