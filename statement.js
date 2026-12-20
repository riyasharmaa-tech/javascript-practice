// if statement

let age = 28;
if (age >= 18) {
  console.log("You are eligible to vote.");
}

// if-else Statement

let aage = 16;
if (aage >= 18) {
  console.log("You are eligible to vote.");
} else {
  console.log("You are not eligible to vote.");
}

// example of if-else statement with multiple conditions

let score = 25;
if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
} else if (score >= 70) {
  console.log("Grade: C");
} else if (score >= 60) {
  console.log("Grade: D");
} else if (score >= 50) {
  console.log("Grade: E");
}else if (score >= 40) {
  console.log("Grade: F");
}
else if (score >= 30) {
  console.log("Grade: G");
}
else if (score >= 20) {
  console.log("Grade: H");
}
else {
  console.log("You are Failed ");
}


// example 4

let pizzaPrice = 10;
let burgerPrice = 50;
let totalPrice = pizzaPrice + burgerPrice;
let totalBudget = 45;

console.log("Total Price: $" + totalPrice);

if (totalPrice > totalBudget) {
  console.log("You have spent more than your budget.");
}       

else if (totalPrice === totalBudget) {
  console.log("You have spent exactly your budget.");
}
else if (totalPrice < totalBudget) {
  console.log("You have spent less than your budget.");
}

else {
  console.log("Invalid total price.");
}



// example 5

let number = 14;    

if (number % 2 === 0) {
  console.log(number + " is an even number.");
}   
else if (number % 2 !== 0) {
  console.log(number + " is an odd number.");
}
else {
  console.log("Invalid number.");
}

// for even number check we can also use ternary operator

let isEven = (number % 2 === 0) ? true : false;
console.log(number + " is an even number: " + isEven);


console.log( "---------------------switch statement-----------------------------",);
// switch statemnet
let day = 3;
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  default:
    console.log("Invalid Day");
}

// example 2

let fruit = "orange";
switch (fruit) {
  case "apple":
    console.log("This is an apple.");
    break;
  case "banana":
    console.log("This is a banana.");
    break;
  case "orange":
    console.log("This is an orange.");
    break;
  default:
    console.log("Unknown fruit.");
}

// example 3

let pincode = 456335;

switch (pincode) {
  case 456232:
    console.log("this is anushka address");
    console.log("this is ahmdabad gandhinagar pincode");
    break;

  case 903434:
    console.log("this is abhijit address");
    console.log("this is mahmdabad gandhinagar pincode");
    break;

  case 456335:
    console.log("this is payal address");
    console.log("anywhere in the world");
    break;
  case 466233:
    console.log("this is shubham address");
    console.log("anywhere in the world");
    break;
  case 349873:
    console.log("this is Riya address");
    console.log("anywhere in the world");
    break;

  default:
    console.log("this is tanvi address");
    console.log("anywhere in the world , i am default place");
}