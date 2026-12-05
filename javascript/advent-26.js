let inputs =[]

const count = new Map();
for (const id of inputs) {
	count.set(id, (count.get(id) || 0) + 1);
}
// console.log(count)
const top = [...count.entries()].sort((a, b) => a[1] - b[1]).slice(0, 3);
const product = top.reduce((prod, [id]) => prod * id, 1);
// console.log(product);

/***************day2***********************/
let day2Input = "vbgyor";
// let totalDistance=0
// let curr = 0

// for(const color of day2Input) {
// let target = colorCode[color]
//     let step = ((target - curr +6) % 6) || 6

// totalDistance +=step    
// curr = target
// }
// console.log(totalDistance)

const COLORS = ["r", "o", "y", "g", "b", "v"];
const COLOR_INDEX = { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 };

function getMaxRearrangedDistance(program) {
  const remaining = { r: 0, o: 0, y: 0, g: 0, b: 0, v: 0 };
  let totalInstructions = 0;

  for (const ch of program.trim()) {
    if (ch in remaining) {
      remaining[ch] += 1;
      totalInstructions += 1;
    }
  }

  let currentIndex = 0; // starts at red ('r')
  let totalDistance = 0;

  for (let i = 0; i < totalInstructions; i++) {
    let bestColor = null;
    let bestStep = -1;

    for (const color of COLORS) {
      if (remaining[color] === 0) continue;

      const targetIndex = COLOR_INDEX[color];
      const step = ((targetIndex - currentIndex + 6) % 6) || 6;

      // Strict '>' preserves earlier color in COLORS ('roygbv') on ties
      if (step > bestStep) {
        bestStep = step;
        bestColor = color;
      }
    }

    totalDistance += bestStep;
    currentIndex = COLOR_INDEX[bestColor];
    remaining[bestColor] -= 1;
  }

  return totalDistance;
}

// Part Two examples:
console.log(getMaxRearrangedDistance("rybryb"));                     // 32
console.log(getMaxRearrangedDistance("vrvbvg"));                     // 33
console.log(getMaxRearrangedDistance("groovyyoyo"));                 // 55
console.log(
	getMaxRearrangedDistance(
		"bvbbobyyvvrbbbyvoyrvoyrybrvyrrryrbyyyvbbyvyvyyvbvvrvyyyyvrvyyvvvyoobyovyyyrvoyorbrbvvoobbbrvbbroovvovrrorbyryybbvorbbbyrryrrybvrvrvyrrvyrvbbrrobvrybovvvrrvyrybbroyrvrvovyvbororrbrybvyyvvvoybbvvybrbvvvryyrvrvbrvbybobyroyovroovyvrvbyvbobryvoybvvvoobbbrvbovyobvobyvvvybyrvvbrrbbvyryobboybrovvrvyvvybbvrrvyyvrbvyyvvyvbovobbyyyvyvvbbybrvvyrrbbbbyyyvbbbyvyobybvvvrybrbvbvvyvyobybbvooovvrbvrbrrbvvoborroorvybyvvvvvryvovovoyvbvbyvobrvvyoyvbrrbvvryyybybybvvrbrbvyoyvovrbyvyrrbybyorvybbovyrybvybrvbobvryooyrbbobrybovvvbbvvvbrrrvyvyrrvrrrrryvryvbbrrvbrbrrobrvyybvbovbrbvvrybybbvvbvbbybvoyovrvrvvbrovbrvyovobvvroboyyvyvvyvooboyyryvyvoyvyvobvoorvbybyovvybbyvyryvyvvvrbbvvrryrvyrbvybvbvyvoobvvrvvvyyorovbyvrvrvorovbrrovbyvvrryvyovrovoyyrryyyvoyrvybbvroyyyvvybyvbvovooyvvyybooovvobyoyvyobyovrrbvbbybrbvyybvrvbovvvvvbrvvvvvbrbvvorvvbbbvvboryvvvbvvybovyvbvyrbryyvrvrvryobvbvororvvvrovyyrvybobbvrrobbyrvbbvoyyrbyyrvvryvroybr",
	),
);         // 103

