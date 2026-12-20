//array method
 let arr = ["priya", "abhijeet", "riya", "tanvi", "diya","priya"];
console.log(arr);
let arr1 = arr.pop(); //pop
console.log(arr1); 

let arr2 = ["jiya","pooja","riya","tanvi","diya"];
let arr3 =arr2.push("jiya");  //push
console.log(arr3);


console.log("HELLO------------------");
console.log("HELLO------------------");


console.log(arr2.shift());
// let arr6 = arr2.shift();  //shift
// console.log(arr6);

let arr4 = arr2.unshift("priya");  //unshift
console.log(arr4);

let colors = ["Red", "Green", "Blue", "Yellow", "Orange", "Purple"];
colors.splice(1, 5, "Black" , "White", "Pink");   //splice
console.log(colors);

let colors2 = colors.slice(1, 4);  //slice
console.log(colors2);

const fruits = ["Apple", "Banana", "Cherry", "Date"];
const newfruits = [ "Elderberry", "Fig", "Grape"];
const combinedFruits = fruits.concat(newfruits);  //concat
console.log(combinedFruits);

let index = [10,20,30,40,50];
let index1 = index.indexOf(30);  //indexof
console.log(index1);

let index2 = index.lastIndexOf(20);  //lastindexof
console.log(index2);

let numbers = [1, 2, 3, 4, 5];
let reversedNumbers = numbers.reverse();  //reverse
console.log(reversedNumbers);

let numbers1 = [5, 2, 9, 1, 8, 6 , 3, 7, 4];
let sortNumbers = numbers1.sort();  //sort
console.log(sortNumbers);

let letters = ["b", "a", "d", "c" , "e" ,"f", "g" ,"h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "s", "t", "u", "v", "w", "x", "y", "z"];
console.log(letters.includes("m"));  //includes
console.log(letters.includes("r"));

let letters2 = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];
console.log(letters2.find(element => element === "e"));  //find
console.log(letters2.find(element => element === "k"));

let series = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let filteredSeries = series.filter(element => element > 5);  //filter
console.log(filteredSeries);

let num = [1, 2, 3, 4, 5];
let mapNumbers = num.map(element => element * 2);  //map
console.log(mapNumbers);

let sum = [10, 20, 30, 40, 50];
sum.forEach(element => console.log(element));  //forEach

let array = [1, 2,[ 6, 7 ], 3, 4, 5];
let result = array.flat();  //flat
console.log(result);

let array2 = [1, 2, 3, 4, 5];
let result2 = array2.flatMap(element => [element * 2]);  //flatMap
console.log(result2);


//function method

// 1.Function Declaration
function calculateMarks(name, subject, marks, lastdate) {
console.log(`${name} scored ${marks} marks in ${subject} result last date ${lastdate}.`);
}

calculateMarks("Riya", "JavaScript", 85, "2024-06-30");


//2.Function Expression
const login = function(username, password, emailId) {
  console.log(`Welcome ${username}!`);
  console.log("Login successful.");
};

login("riya", "12345", "riya@example.com");

//3.Arrow Function
const shopping = (price, quantity, discount) => {
  const total = price * quantity;
  return total - (total * discount);
};

const total = shopping(200, 3, 0.1);
console.log(`Total shopping bill is Rs. ${total}.`);


// 4. callback Function:
function greet(name, place, callback) {
  console.log("hello", name);
  console.log("You are in", place);
  callback();
}

function sayBye() {
  console.log("Bye!");
}
greet("priya ", "New York", sayBye);




