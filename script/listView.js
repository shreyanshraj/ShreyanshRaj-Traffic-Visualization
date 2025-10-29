export function createListView(startDate, endDate, startTime, endTime) {
  // var start = startDate.split("-")[2];
  // var begin = endDate.split("-")[2];
  // var begin = endDate.split(":")[0];
  // var finish = endDate.split(":")[0];
  var table = document.querySelector(".list-view-table");
  if (table) {
    table.remove();
  }
  d3.csv("../data/cleaned_data.csv").then(function (data) {
    data = filterDataDate(data, startDate, endDate, startTime, endTime);
    // console.log(data);
    console.log("Making the list...");
    var count = 1;
    var table = document.createElement("table");
    table.className = "list-view-table";
    var row = document.createElement("tr");
    row.appendChild(
      setBorderBottom(
        setBorderRight(putTextcontent(document.createElement("th"), "S No."))
      )
    );
    row.appendChild(
      setBorderBottom(
        setBorderRight(
          putTextcontent(document.createElement("th"), "Pick Up Loc")
        )
      )
    );
    row.appendChild(
      setBorderBottom(
        setBorderRight(
          putTextcontent(document.createElement("th"), "Drop Off Loc")
        )
      )
    );
    row.appendChild(
      setBorderBottom(
        setBorderRight(
          putTextcontent(document.createElement("th"), "Pick Up Time")
        )
      )
    );
    row.appendChild(
      setBorderBottom(
        putTextcontent(document.createElement("th"), "Drop Off Time")
      )
    );
    table.appendChild(row);
    for (let element of data) {
      var newRow = document.createElement("tr");
      newRow.appendChild(
        setBorderRight(putTextcontent(document.createElement("th"), count))
      );
      newRow.appendChild(
        setBorderRight(
          putTextcontent(
            document.createElement("th"),
            element["Pickup Community Area"]
          )
        )
      );
      newRow.appendChild(
        setBorderRight(
          putTextcontent(
            document.createElement("th"),
            element["Dropoff Community Area"]
          )
        )
      );
      newRow.appendChild(
        setBorderRight(
          putTextcontent(
            document.createElement("th"),
            element["Trip Start Timestamp"].split(" ")[1]
          )
        )
      );
      newRow.appendChild(
        putTextcontent(
          document.createElement("th"),
          element["Trip End Timestamp"].split(" ")[1]
        )
      );
      table.appendChild(newRow);
      count++;
    }
    var tableDiv = document.querySelector(".list-view-div");
    // console.log(tableDiv);
    // table.style.marginLeft = "20px";
    tableDiv.appendChild(table);
  });
}
function filterDataDate(data, startDate, endDate, startTime, endTime) {
  var start = Number(startDate.split("-")[2]);
  var end = Number(endDate.split("-")[2]);
  var begin =
    parseFloat(startTime.split(":")[0]) +
    parseFloat(startTime.split(":")[0]) / 100;
  var finish =
    parseFloat(endTime.split(":")[0]) + parseFloat(endTime.split(":")[0]) / 100;
  finish = finish == 0.0 ? 24.0 : finish;
  var returnable = [];
  for (let element of data) {
    var tripDate = Number(
      element["Trip Start Timestamp"].split(" ")[0].split("-")[0]
    );
    // console.log(start);
    // tripDate = parseFloat(tripDate.split(" ")[0]);
    // console.log(tripDate);
    if (start <= tripDate && end >= tripDate) {
      var tripTime = element["Trip Start Timestamp"];
      tripTime =
        parseFloat(tripTime.split(" ")[1].split(":")[0]) +
        parseFloat(tripTime.split(" ")[1].split(":")[1]) / 100;
      // console.log(tripTime);
      if (begin <= tripTime && finish >= tripTime) {
        returnable.push(element);
      }
    }
  }
  // console.log(returnable);
  return returnable;
}
function putTextcontent(element, content) {
  element.textContent = String(content);
  return element;
}
function setBorderBottom(element) {
  element.style.borderBottom = "1px solid red";
  return element;
}
function setBorderRight(element) {
  element.style.borderRight = "1px solid red";
  return element;
}
