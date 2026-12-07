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
// console.log(getMaxRearrangedDistance("rybryb"));                     // 32
// console.log(getMaxRearrangedDistance("vrvbvg"));                     // 33
// console.log(getMaxRearrangedDistance("groovyyoyo"));                 // 55
// console.log(
// 	getMaxRearrangedDistance(
// 		"bvbbobyyvvrbbbyvoyrvoyrybrvyrrryrbyyyvbbyvyvyyvbvvrvyyyyvrvyyvvvyoobyovyyyrvoyorbrbvvoobbbrvbbroovvovrrorbyryybbvorbbbyrryrrybvrvrvyrrvyrvbbrrobvrybovvvrrvyrybbroyrvrvovyvbororrbrybvyyvvvoybbvvybrbvvvryyrvrvbrvbybobyroyovroovyvrvbyvbobryvoybvvvoobbbrvbovyobvobyvvvybyrvvbrrbbvyryobboybrovvrvyvvybbvrrvyyvrbvyyvvyvbovobbyyyvyvvbbybrvvyrrbbbbyyyvbbbyvyobybvvvrybrbvbvvyvyobybbvooovvrbvrbrrbvvoborroorvybyvvvvvryvovovoyvbvbyvobrvvyoyvbrrbvvryyybybybvvrbrbvyoyvovrbyvyrrbybyorvybbovyrybvybrvbobvryooyrbbobrybovvvbbvvvbrrrvyvyrrvrrrrryvryvbbrrvbrbrrobrvyybvbovbrbvvrybybbvvbvbbybvoyovrvrvvbrovbrvyovobvvroboyyvyvvyvooboyyryvyvoyvyvobvoorvbybyovvybbyvyryvyvvvrbbvvrryrvyrbvybvbvyvoobvvrvvvyyorovbyvrvrvorovbrrovbyvvrryvyovrovoyyrryyyvoyrvybbvroyyyvvybyvbvovooyvvyybooovvobyoyvyobyovrrbvbbybrbvyybvrvbovvvvvbrvvvvvbrbvvorvvbbbvvboryvvvbvvybovyvbvyrbryyvrvrvryobvbvororvvvrovyyrvybobbvrrobbyrvbbvoyyrbyyrvvryvroybr",
// 	),
// );         // 103

/***************day3***********************/
function getNumberOfSquares(puzzle) {
  const rows = puzzle.trim().split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const numRows = rows.length
  const numCols = numRows > 0?rows[0].length : 0;
  const treeSet = new Set();
  const trees = [];

  for(let r = 0; r<numRows; r++) {
    for(let c = 0; c< numCols; c++) {
      if (rows[r][c] === "#") {
        treeSet.add(`${r},${c}`);
        trees.push({r,c})
      }
    }
  }
  let count = 0;
  for (const {r,c} of trees) {
    const maxOffset = Math.min(numRows - 1 - r, numCols - 1 - c)
    for(let d = 1; d <= maxOffset; d++) {
      if (
				treeSet.has(`${r},${c + d}`) &&
				treeSet.has(`${r + d},${c}`) &&
				treeSet.has(`${r + d},${c + d}`)
			) {
				count +=1 ;
			}
    }
  }
  return count;
}
// console.log(getNumberOfSquares(sampleC))

function countAllSquares(mapText) {
  const rows = mapText
    .trim()
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const numRows = rows.length;
  const numCols = numRows > 0 ? rows[0].length : 0;

  const treeSet = new Set();
  const trees = [];

  for (let r = 0; r < numRows; r++) {
    for (let c = 0; c < numCols; c++) {
      if (rows[r][c] === "#") {
        treeSet.add(`${r},${c}`);
        trees.push({ r, c });
      }
    }
  }

  let directedCornerMatches = 0;

  for (const { r: r1, c: c1 } of trees) {
    for (let dr = -numRows; dr <= numRows; dr++) {
      for (let dc = -numCols; dc <= numCols; dc++) {
        if (dr === 0 && dc === 0) continue;

        const r2 = r1 + dr;
        const c2 = c1 + dc;
        if (r2 < 0 || r2 >= numRows || c2 < 0 || c2 >= numCols) continue;
        if (!treeSet.has(`${r2},${c2}`)) continue;

        const r3 = r2 + dc;
        const c3 = c2 - dr;
        if (r3 < 0 || r3 >= numRows || c3 < 0 || c3 >= numCols) continue;
        if (!treeSet.has(`${r3},${c3}`)) continue;

        const r4 = r1 + dc;
        const c4 = c1 - dr;
        if (r4 < 0 || r4 >= numRows || c4 < 0 || c4 >= numCols) continue;
        if (!treeSet.has(`${r4},${c4}`)) continue;

        directedCornerMatches++;
      }
    }
  }

  return directedCornerMatches / 4;
}

// Quick test on a diamond (45-degree rotated square) inside a 5x5 grid:
const diamondGrid = ```;

console.log(countAllSquares(diamondGrid)); // 1 (the tilted square)
