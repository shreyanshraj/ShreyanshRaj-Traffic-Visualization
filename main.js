// -----------------------------------------------------------
// --------------------MAIN.JS--------------------------------
// -----------------------------------------------------------
import * as heat from "./script/radialHeatMap.js";
import * as svgMap from "./script/svgMap.js";
import * as topicBar from "./script/topicBarGraph.js";
import * as leaf from "./script/LeafletMapPlot.js";
import * as ml from "./script/mlplot.js";
import * as list from "./script/listView.js";

function combinedInitMap() {
  svgMap.initMap(); // Initialize SVG map
  topicBar.initMap(); // Initialize Topic Bar Graph
}

document.addEventListener("DOMContentLoaded", process);

function process() {
  // -----------------------------------------
  // Getting the inputs from the control panel
  // -----------------------------------------
  var datesArray = [];
  var startDate = "2024-02-14",
    endDate = "2024-02-14";
  var startTime = "00:00",
    endTime = "23:00";
  var predictionDate = "2024-02-15";
  var slider = document.getElementById("slider");
  const sliderValue = document.getElementById("sliderValue");
  const threeDaysAfterEndDate1 = getNextDates(endDate, 1);
  const threeDaysAfterEndDate2 = getNextDates(endDate, 2);
  const threeDaysAfterEndDate3 = getNextDates(endDate, 3);
  endDate = "2024-02-14";
  datesArray = [
    threeDaysAfterEndDate1,
    threeDaysAfterEndDate2,
    threeDaysAfterEndDate3,
  ];
  console.log(datesArray[slider.value]);
  sliderValue.innerHTML = "";
  sliderValue.innerHTML += `${datesArray.map((d, i) => {
    return `<p>${d}</p>`;
  })}`;

  heat.makeRadialHeatMap(startDate, endDate, startTime, endTime);
  ml.initMap(predictionDate);
  leaf.initMap(startDate, endDate);

  list.createListView(startDate, endDate, startTime, endTime);

  // -----------------------------------------
  // Event Listeners for the Control Panel
  // -----------------------------------------
  var dateInput = document.querySelectorAll(".the-date");

  dateInput.forEach((element) => {
    element.addEventListener("input", function (event) {
      const selectedValue = event.target.value;
      if (event.target.id == "start-time") {
        startTime = selectedValue;
      } else if (event.target.id == "end-time") {
        endTime = selectedValue;
      } else if (event.target.id == "start-date") {
        startDate = selectedValue;
      } else if (event.target.id == "slider") {
        // ml.initMap(datesArray[event.target.value]);
        // console.log(event.target.value);
        predictionDate = datesArray[event.target.value];
        console.log(datesArray[event.target.value]);
      } else {
        endDate = selectedValue;
        slider.value = 0;
        var threeDaysAfterEndDate1 = getNextDates(endDate, 1);
        var threeDaysAfterEndDate2 = getNextDates(endDate, 2);
        var threeDaysAfterEndDate3 = getNextDates(endDate, 3);
        sliderValue.innerHTML = "";
        predictionDate = threeDaysAfterEndDate1;
        datesArray = [
          threeDaysAfterEndDate1,
          threeDaysAfterEndDate2,
          threeDaysAfterEndDate3,
        ];
        sliderValue.innerHTML = `${datesArray.map((d, i) => {
          console.log(d);
          return `<p class="slider-dates">${d}</p>`;
        })}`;
      }

      if (
        startDate != undefined &&
        endDate != undefined &&
        startTime != undefined &&
        endTime != undefined
      ) {
        // console.log("Waiting for more input...!");
        // console.log("Date/Time:");
        // console.log(startDate);
        // console.log(endDate);
        // console.log(startTime);
        // console.log(endTime);
        // console.log("also here");
        heat.makeRadialHeatMap(startDate, endDate, startTime, endTime);
        // console.log("also here")
        leaf.initMap(startDate, endDate);
        ml.initMap(predictionDate);
        list.createListView(startDate, endDate, startTime, endTime);
      }
    });
  });

  function getNextDates(currentDate, noOfDays) {
    // Split the date string into year, month, and day components
    var dateComponents = currentDate.split("-");

    // Create a new Date object with the given date components
    var date = new Date(
      parseInt(dateComponents[0]),
      parseInt(dateComponents[1]) - 1,
      parseInt(dateComponents[2])
    );

    // Increment the date by one day
    date.setDate(date.getDate() + noOfDays);

    // Get the year, month, and day of the next date
    var nextYear = date.getFullYear();
    var nextMonth = String(date.getMonth() + 1).padStart(2, "0"); // Months are zero-based, so add 1
    var nextDay = String(date.getDate()).padStart(0, "0");
    nextDay = Number(nextDay) >= 10 ? nextDay : "0" + nextDay;
    // Format the next date as "yyyy-mm-dd"
    var nextDate = nextYear + "-" + nextMonth + "-" + nextDay;
    return nextDate;
  }

  //Initial svgMap loading
  window.initMap = svgMap.initMap;
  window.initMap = combinedInitMap;
}
