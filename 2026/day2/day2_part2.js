var lines = input.split("\n");
var stops = lines[0].split("");
var order = "roygbv";

var current = 0;
var distance = 0;
var counts = new Array(order.length).fill(0);
var totalStops = stops.length;

for(var i=0; i<stops.length; i++) {
  var nextStop = stops[i];
  var next = order.indexOf(nextStop);
  counts[next]++;
}

for(var i=0; i<stops.length; i++) {
  for(var j=order.length; j>0; j--) {
    if(counts[(current+j)%order.length] > 0) {
      distance += j;
      counts[(current+j)%order.length]--;
      current = (current+j)%order.length;
      break;
    }
  }
}

log(`result: ${distance}`);
