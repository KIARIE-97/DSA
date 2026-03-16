// function greet(name, func) {
// 	func(name)
// }
// function sayHi(name) {
// 	console.log(`hello ${name}`)
// }

// greet("sara", sayHi);

// function myReduce (array, callback, initVal) {
// 	let acc = initVal

// 	for (let i=0; i<array.length; i++) {
// 		acc = callback(acc, array[i], i, array)
// 	}
// 	console.log(acc)
// 	return acc;
// }
// function callback(acc, curr) {
// 	return acc + curr
// }

// function myMap(input, func){
// 	let result = []
// 	for(let i = 0; i<input.length; i++){
		
// 		result.push(func(input[i]));
// 	}
// }

// value=0;
// arr = [1,2,3]

// myReduce(arr, callback, value)

/**
 * Given a string s, return true if the s can be a palindrome after deleting at most one character from it.
 * A palindrome is a sequence or word that reads backwards as forwards **/ 

// function palindrome_after_delete(s) { 
//         lp=0;
//         rp= s.length -1
//          while (lp < rp) {
//             if(s[lp] !== s[rp]) {
//                 return ispalindrome(s, lp+1, rp) || ispalindrome(s, lp, rp- 1);
//             }
//             lp ++;
//             rp --
//         }
//         return true;
//     }
// function ispalindrome(s, low, high) {
//     while(low < high) {
//         if(s[low] !== s[high]) return false
//         low ++;
//         high --;
//     }
//     return true;
// }    
// console.log(palindrome_after_delete("abccbax"));

