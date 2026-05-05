const { of, concat, from } = require("rxjs");
const {
	map,
	toArray,
	mergeMap,
	bufferCount,
	retry,
	tap,
} = require("rxjs/operators");

class MediumRXJS {
	function1(input$) {
		return input$.pipe(
			toArray(),
			map((arr) => arr.slice(0, -5).sort((a, b) => b - a)),
			mergeMap((arr) => from(arr)),
		);
	}

	function2(input1$, input2$) {
		const upper$ = input1$.pipe(map((s) => s.toUpperCase()));
		const lower$ = input2$.pipe(map((s) => s.toLowerCase()));
		return concat(upper$, lower$);
	}

	function3(input$) {
		return input$.pipe(bufferCount(2));
	}

	function4(input$) {
		return input$.pipe(
			tap((val) => console.log("Incoming to Func 4:", val)),
			bufferCount(3, 1),
			retry(1),
		);
	}
}

// --- TESTING SECTION ---
const tester = new MediumRXJS();

// console.log("--- Running Function 1 Test ---");
// tester
// 	.function1(of(1, 2, 3, 4, 5, 6, 7, 8, 9))
// 	.subscribe((val) => console.log("Func 1:", val));

// console.log("\n--- Running Function 2 Test ---");
// tester
// 	.function2(of("abc", "aaaaa", "aaaab"), of("XYZ", "Codility"))
// 	.subscribe((val) => console.log("Func 2:", val));

// console.log("\n--- Running Function 3 Test ---");
// tester
// 	.function3(of(1, 2, 3, 4, 5, 6))
// 	.subscribe((val) => console.log("Func 3:", val));

// console.log("\n--- Running Function 4 Test ---");
tester
	.function4(of(1, 2, 3, 4, 5, 6, 7))
	.subscribe((val) => console.log("Func 4:", val));
