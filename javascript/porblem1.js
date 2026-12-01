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

/* 
Given a string S and a maximum length K, shorten the string to fit within K characters without cutting off any words. 
If a word would be split,it must be removed entirely along with any trailing spaces.

function shorten (s, k) {
    if(s.length == k) return s.trim();
    let words = s.split(' ');
    let result = [];
    let currLenght = 0

    for(let word of words){
        let space = result.length > 0 ? 1 : 0;

        if(currLenght + space +word.length <= k){
            result.push(word)
            // console.log('result', result)
            currLenght += space + word.length;
        }else {
            break;
        }
    }
    return result.join(' ');
}
console.log(shorten("Safaricom is the best for interns", 20));
*/

/**
 * Given an array of 
 integers, return the smallest positive integer (greater than 0) that does not occur in the array
 */
// function spi(arr) {
//   const set = new Set(arr)

//   let i =1;
//   while(set.has(i)) {
//     i++
//   }
//   return i;
// }

// function transaction(arr){
//     let total = 0;

//     for(let num of arr) {
//         if(total+ num >= 0) {
//      total+= num
//         }
//     }
//     return total;

// }

function addAge(age) {
    age = age + 1
}

let myAge = 10 // primitive
addAge(myAge);
console.log(myAge);

//using object type
function incrementAge(user) {
    user.age = user.age +1
}

let me = {age: 10}
incrementAge(me)
console.log(me)