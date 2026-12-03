var lines = input.split("\n");
var map = lines.map(l => l.split(""));

var result = 0;
for(var i=0; i<map.length; i++) {
  for(var j=0; j<map[0].length; j++) {
    if(map[i][j]=="#") {
      for(var ii=i; ii<map.length; ii++) {
        for(var jj=j+1; jj<map[0].length; jj++) {
          var a = ii-i;
          var b = jj-j;
          if(map[i][j]=="#"
             && map[i+a][j+b]=="#"
             && i+b<map.length && j-a>=0 && i+a+b<map.length && j-a+b<map[0].length
             && map[i+b][j-a]=="#"
             && map[i+a+b][j-a+b]=="#") {
            result++;
          }
        }
      }
    }
  }
}
log(`result: ${result}`);
