var lines = input.split("\n");
var map = lines.map(l => l.split(""));

var result = 0;
for(var i=0; i<map.length; i++) {
  for(var j=0; j<map[0].length; j++) {
    for(var ii=i+1; ii<map.length; ii++) {
      var jj = ii-i+j;
      if(map[i][j]=="#" && map[ii][j]=="#" && map[ii][jj]=="#" && map[i][jj]=="#") {
        result++;
      }
    }
  }
}
log(`result: ${result}`);
