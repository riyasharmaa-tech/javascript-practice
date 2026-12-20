// Adding and Removing Elements

// push(), pop(), unshift(), shift(), splice(), slice(), concat()


let arr = ["payal", "abhijeet", "vidhyya", "tanvi", "sneha","muzammil"];
console.log(arr);

let arr1 = arr.pop(); // Removes the last element from the array
console.log(arr1); // Output: "muzammil"
console.log(arr); // Output: ["payal", "abhijeet", "vidhyya", "tanvi", "sneha"]

let arr2 = arr.pop();
let arr3 = arr.pop();l
let arr4 = arr.pop();
console.log(arr2, arr3, arr4); // Output: "sneha" "tanvi" "vidhyya"
console.log(arr); // Output: ["payal", "abhijeet"]

let arr5 = arr.push("muzammil"); // Adds a new element to the end of the array

console.log(arr); // Output: ["payal", "abhijeet", "vidhyya", "tanvi", "sneha", "muzammil"]

let arr6 = arr.push("riya");
let arr7 = arr.push("nandani");

console.log(arr); // Output: ["payal", "abhijeet", "vidhyya",

// shift and unshift are used to add and remove elements from the beginning of an array.


let arr8 = arr.shift(); // Removes the first element from the array
console.log(arr8); // Output: "payal"
console.log(arr); // Output: ["abhijeet", "vidhyya", "tanvi",

let arr9 = arr.unshift("muzammil"); // Adds a new element to the beginning of the array
console.log(arr); // Output: ["muzammil", "abhijeet", "vidhyya", "tanvi", "sneha", "riya", "nandani"]


// splice() method is used to add or remove elements from an array at a specific index.

// splice(index, number of elements to remove, element1, element2, ...);

let colors = ["Red", "Green", "Blue", "Yellow", "Orange", "Purple"];
colors.splice(1, 5, "Black" , "White", "Pink");  // Remove 5 elements at index 1 and insert "Black" and "White"
console.log(colors); // Output: ["Red", "Black", "White", "Pink"]

console.log(colors.splice(1, 2,)); // Insert "White" at index 1 without removing any elements
console.log("this is spilice mehtods", colors); // Output: ["Red", "White", "Black", "White", "Pink", "Purple"]

// slice() method is used to create a new array by extracting a portion of an existing array.
// slice(startIndex, endIndex) - Extracts elements from startIndex to endIndex (not including endIndex) and returns a new array.;


let fruits = ["Apple", "Banana", "Cherry", "Date", "Elderberry", "Fig", "Grape"];
let slicedFruits = fruits.slice(1, 4);
console.log(slicedFruits); // Output: ["Banana", "Cherry", "Date"]

let slicedFruits2 = fruits.slice(2); // Extracts elements from index 2 to the end of the array
console.log(slicedFruits2); // Output: ["Cherry", "Date", "Elderberry"] 
console.log(fruits); // Output: ["Apple", "Banana", "Cherry", "Date", "Elderberry"]



// concat() method is used to merge two or more arrays into a new array.

const array1 = [1, 2, 3];
const array2 = [4, 5, 6];
const array3 = [7, 8, 9];
const array4 = [10, 11, 12];
const array5 = [13, 14, 15];

const mergedArray = array1.concat(array2, array3, array4, array5);
console.log(mergedArray); // Output: [1, 2, 3, 4, 5, 6, 7, 8, 9]

const array6 = ["a", "b", "c"];
const array7 = ["d", "e", "f"];
const mergedArray2 = array6.concat(array7);
console.log(mergedArray2); // Output: ["a", "b", "c", "d", "e", "f"]



// 3. Searching and Finding Elements :
// indexOf()
let numbers = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200];
console.log(numbers.indexOf(160)); // Output: 15
console.log(numbers.indexOf(130)); // Output: 12
console.log(numbers.indexOf(200)); // Output: 19


// lastIndexOf()

let numbers2 = [10, 20, 160, 40, 50, 60, 70, 80, 190, 100, 110, 120, 130, 160, 150, 160, 170, 160, 190, 200];
console.log(numbers2.lastIndexOf(160)); // Output: 17
console.log(numbers2.lastIndexOf(190)); // Output: 18

// includes()

let numbers3 = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
console.log(numbers3.includes(50)); // Output: true
console.log(numbers3.includes(150)); // Output: false

// sort()
let letters = ["d", "b", "a", "c","z","y","x","w","v","u","t","s","r","q","p","o","n","m","l","k","j","i","h","g","f","e"];
letters.sort();
console.log(letters); // Output: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"]


// reverse()
letters.reverse();
console.log("Reversed letters:", letters); // Output: ["z", "y", "x", "w", "v", "u", "t", "s", "r", "q", "p", "o", "n", "m", "l", "k", "j", "i", "h", "g", "f", "e", "d", "c", "b", "a"]

let fruits2 = ["Banana", "Apple", "Mango", "Cherry", "Grapes", "Orange", "Pineapple", "Strawberry", "Watermelon", "Blueberry", "Raspberry", "Blackberry", "Kiwi", "Papaya", "Guava", "Lemon", "Lime", "Coconut", "Avocado", "Pomegranate"]; 
fruits2.sort();
console.log(fruits2); // Output: ["Apple", "Banana", "Cherry", "Grapes", "Mango"]


// join()
let fruits3 = ["Apple", "Banana", "Cherry"];
let joinedFruits = fruits3.join(",");
console.log(joinedFruits); // Output: "Apple, Banana, Cherry"

let numbers4 = [1, 2, 3, 4, 5];
let joinedNumbers = numbers4.join(" - ");
console.log(joinedNumbers); // Output: "1 - 2 - 3 - 4 - 5"

let joinedNumbers2 = numbers4.join("+");
console.log(joinedNumbers2); // Output: "1+2+3+4+5"

// toString()

let fruits4 = ["Apple", "Banana", "Cherry"];
let fruitsString = fruits4.toString();
console.log(fruitsString); // Output: "Apple,Banana,Cherry"


// flat()
let nested = [1, [2, [3,[4,[7,[8],9],5], 6]]];
console.log(nested.flat(5)); // Output: [1, 2, 3, 4, 5, 6]



// arrow functions are a more concise way to write functions in JavaScript. They are often used for callbacks and array methods like map, filter, and reduce.

// arrow functions have a shorter syntax compared to traditional function expressions and do not have their own this, arguments, super, or new.target bindings. They are best suited for non-method functions.

// Example of arrow function

// syntax:
// const functionName = (parameters) => {
//   // function body
// };

// functionName();

const add = (a, b, c ,t,e ,f) => { return a + b + c * (t + e + f); };
console.log(add(2, 3, 7, 9, 2, 5)); // Output: 12

// find();
let numbers5 = [40, 20, 30, 40, 50];
let found = numbers5.find((num) => num > 25);
console.log(found); // Output: 30

let found2 = numbers5.find((num) => num < 25);
console.log(found2); // Output: 20

// findIndex()
let numbers6 = [10, 20, 30, 40, 50];
let foundIndex = numbers6.findIndex((num) => num > 25);
console.log(foundIndex); // Output: 2


// array length

let numbers7 = [10, 20, 30, 40, 50,90,80 ,70,60,50,40,30,20,10];
console.log(numbers7.length); // Output: 14
 console.log("---------------------------------------------");
// foreach() method executes a provided function once for each array element.

let numbers8 = [10, 20, 30, 40, 50 , 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];


console.log("---------------------foreach------------------------");
numbers8.forEach(num => console.log(num * 2));
numbers8.forEach((num, index) => {
    console.log(`Element at index ${index} is ${num}`);
})       


console.log("---------------------map------------------------");
let doubled = numbers8.map(num => num * 2);
console.log(doubled); // Output: [20, 40, 60, 80]

console.log("---------------------filter------------------------");
let filtered = numbers8.filter(num => num > 20);
console.log(filtered); // Output: [30, 40]

// let numbers8 = [10, 20, 30, 40, 50 , 2];
console.log("---------------------reduce------------------------");
let reduced = numbers8.reduce((acc, num) => acc + num, 0);
console.log(reduced); // Output: 152