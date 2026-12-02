var lines = input.split("\n");
var stops = lines[0].split("");
var order = "roygbv";

var current = 0;
var distance = 0;

for(var i=0; i<stops.length; i++) {
  var nextStop = stops[i];
  var next = order.indexOf(nextStop);
  var nextStopDistance = (next - current) % order.length;
  if(nextStopDistance <= 0) {
    nextStopDistance += order.length;
  }
  distance += nextStopDistance;
  current = next;
}

log(`result: ${distance}`);
