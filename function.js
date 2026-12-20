// Types of Functions in JavaScript
// 1. Function Declaration (Normal Way)


// function functionName(parameter1, parameter2, ...) {
//   // Code to be executed
// }


function sayHello(name,surname, city,age) {
  console.log(`Hello, ${name} ${surname} from ${city}!, his age is ${age}`);
}

function sayHellllo(name,surname, city) {
  console.log(`Hello, ${name} ${surname} frommmmm ${city}!`);
}

sayHello("payal","porwal","nagda","22");
sayHello("ashish","jain","ujjain","25");
sayHellllo("sachin","sharma","Bhopal");


// food order ke liye fucntion bnate he 

foodOrder("Pizza", 2, 10);

function foodOrder(item, quantity, price) {
  console.log(`You have ordered ${quantity} ${item}(s) for a total price of $${quantity * price}.`);
}   


// 2. Function Expression : 

const sayGoodbye = function(name, friendName, surname) {
  console.log(`Goodbye, ${name}! his friend name is ${friendName} and his surname is ${surname}`);
};


sayGoodbye("Shubham","shabbir","sharma");



const calculateArea = function(length, width) {
  return length * width;
}

const area = calculateArea(5, 10); // Returns 50
console.log(area);

// 3. Arrow Function (ES6 Feature)


const multiply = (a, b) => {
  return a * b;
}   
const result = multiply(5, 20); // Returns 50
console.log(result);


// 4. callback Function: A callback function is a function that is passed as an argument to another function and is executed after some operation has been completed. It allows for asynchronous programming and helps in handling tasks that take time to complete, such as API calls or file operations.


function greet(name, callback) {
  console.log("Hi", name);
  callback();
}

function sayBye() {
  console.log("Bye!");
}

greet("Payal", sayBye);

// Output:
// Hi Payal
// Bye!



function addToCart(item, callback) {
  console.log(`${item} added to cart.`);
  callback();
}

addToCart("Shampoo", () => {
  console.log("Cart updated successfully!");
});



function cleanRoom(done) {
  console.log("Cleaning the room...");
  done(); // callback
}

cleanRoom(function() {
  console.log("Room is clean now!");
});



// TO DO LIST APP EXAMPLE ONLY IN js
console.log("----------------------TO DO LIST APP EXAMPLE ONLY IN js--------------------");

const tasks = [];
let taskIdCounter = 1;
function addTask(name, priority) {
  const task = {
    id: taskIdCounter++,
    name,
    priority,
    createdAt: new Date().toLocaleString()
  };
  tasks.push(task);
  return "Task added successfully!";
}

addTask("Buy groceries", "High");
addTask("Buy groceries3", "medium");
addTask("Buy groceries4", "High");
addTask("Buy groceries5", "High");
addTask("Buy groceries6", "High");
addTask("Buy groceries7", "High");
addTask("Buy groceries8", "High");

console.log(tasks);

tasks.forEach(task => {
  console.log(`Task: ${task.name}, Priority: ${task.priority}, Created At: ${task.createdAt}`);
});

// 2. IIFE (Immediately Invoked Function Expression)
// (function() {
//   console.log("I am IIFE!");
// })();


(function() {
  console.log("This runs immediately!");
})();


const counter = (function() {
  let count = 0;
  return function() {
    count++;
    return count;
  };
})();

console.log(counter);
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
console.log(counter()); // 4



// example 3

// IIFE with parameters
(function(name) {
  console.log(`Hello, ${name}!`);
})("Payal");



// Higher-Order Functions (HOF)



// medium example of HOF
const numbers = [1, 2, 3, 4, 5];
const squaredNumbers = numbers.map(num => num * num);
console.log(squaredNumbers); // Output: [1, 4, 9, 16, 25]

// Toughest example of HOF
const students = [  
  { name: "Alice", grades: [85, 90, 78] },
  { name: "Bob", grades: [92, 88, 95] },
  { name: "Charlie", grades: [76, 82, 89] }
];

// Using a combination of HOFs to calculate average grades
const studentAverages = students.map(student => {
  const average = student.grades.reduce((sum, grade) => sum + grade, 0) / student.grades.length;
  return { name: student.name, average };
});
console.log(studentAverages);