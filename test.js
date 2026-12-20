// 1.Arithmetic operators //

let a = 5, b = 2;
console.log(a + b);  // 7
console.log(a - b);  // 3
console.log(a * b);  // 10
console.log(a / b);  // 2.5
console.log(a % b);  // 1
console.log(a ** b); // 25

var x = 4;
var y = 6;
var z = 9;
var sum1 = (x + y ) - (z * 4 / 2) + (10 * 2 - 4 / 5) ;
var sum2 = (x + y + z - 5 * 4 / 2)  + (10 * 4 - 5 / 5) ;
console.log("Sum1:", sum1); // Output: Sum1: 11.2
console.log("Sum2:", sum2); // Output: Sum2: 48


// 2.Assignment Operators //

var x = 10;
x += 7; 
x -= 4; 
x *= 6; 
x /= 8; 
x %= 3;
console.log("X:", x);// output: 0.75

// 3.comparison operators //

console.log(4 == '5');   //false
console.log(5 === '5');  //false
console.log(7 > 5);     //true
console.log(9 < 5);     //false
console.log(9!== 10);   //true

// 4.string operators //

let num1 = "44";
let num2 = "54";
let num3 = "this is JS";
let num4 = num1 + " " + num2 + " " + num3;
console.log("num3:", num4); // Output: 44 54 this is JS

// 5.logical operaters //

console.log(true && false);  // false
console.log(false || true);  // true
console.log(!true);          // false
console.log(!false && true); // true
console.log(true || true);   //true
console.log(true || false || true); //true

console.log("----------------6. Ternary Operator----------------------------");
// syntax : (condition) ? expressionIfTrue : expressionIfFalse;


let age = 38;
let canVote = (age >= 18) ? "Yes, you can vote." : "No, you cannot vote.";
console.log(canVote); // Output: Yes, you can vote.

let edu = "Graduate";
let canApply = (edu === "post-Graduate") ? "You are eligible to apply." : "You are not eligible to apply.";
console.log(canApply); // Output: You are not eligible to apply.


console.log("----------------7. Type Operators----------------------------");

let num = 42;   
console.log(typeof num); // Output: number
console.log(typeof "Hello"); // Output: string
console.log(typeof edu); // Output: string
console.log(typeof true); // Output: boolean
console.log(typeof undefined); // Output: undefined
console.log(typeof null); // Output: object (this is a known quirk in JavaScript)
