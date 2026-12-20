// declare , redeclare , assign , reassign

var name = "payal";  
var name = "riya";
var name = "sneha";
var name = "priya";

console.log("this is my name: " + name); // Output: priya
var city = "delhi";
var city = "mumbai";
console.log("this is my city: " + city); // Output: mumbai

let age = 25;
age = 26;
let agee = 30;
let ageee = 35;
console.log("this is my age: " + age); // Output: 26
console.log("this is my agee: " + agee); // Output: 30
console.log("this is my ageee: " + ageee); // Output: 35

const country = "india";
const countryy = "usa";
// country = "usa"; // This would cause an error since country is a constant
console.log("this is my country: " + country); // Output: india
console.log("this is my country: " + countryy); // Output: usa