var lines = input.split("\n");

var counters = {};
lines.forEach(l => counters[l] = (counters[l] || 0) + 1);

var ordered = Object.entries(counters).sort((a, b) => a[1]-b[1]);

var result = 1;
for(var i=0; i<3; i++) {
  result *= (ordered[i][0]-0);
}

log(`result: ${result}`);
