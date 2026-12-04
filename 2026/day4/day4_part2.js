var lines = [input.split("\n").join("")];

var result = lines.map(l => {
  var barcode = l.split("");
  
  for(var i=1; i<barcode.length; i++) {
    var match = true;
    var instructions = new Array(i);
    for(var j=0; j<barcode.length; j++) {
      if(barcode[j]!="?") {
        if(instructions[j%i] && instructions[j%i]!=barcode[j]) {
          match = false;
          break;
        } else {
          instructions[j%i] = barcode[j];
        }
      }
    }
    if(match) {
      return i;
    }
  }
  return barcode.length;
}).reduce((a, b) => a+b, 0);

log(`result: ${result}`);
