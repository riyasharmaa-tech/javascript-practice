// length property - Returns the length of a string

let username = "tanvibairagi";
console.log(username.length); // 12

let password = "tanvi@123";
console.log(password.length); // 9


// toUpperCase()

let namme = "tanVi";
console.log(namme.toUpperCase()); // Output: TANVI

// toLowerCase()

let namee = "TAnVI";
console.log(namee.toLowerCase()); // Output: tanvi

//  includes()

let str = "Hello, welcome to the world of JavaScript.";
console.log(str.includes("wel")); // Output: true
console.log(str.includes("Java")); // Output: true

// startsWith()
console.log(str.startsWith("Hello")); // Output: true

// endsWith()
console.log(str.endsWith("JavaScript.")); // Output: true

let img = "profile.jpg";
console.log(img.endsWith(".jg")); // true

// indexOf()

let str2 = "eHllo,  welcome to the world of JavaScript.";
console.log(str2.indexOf("welcome")); // Output: 8

let email = "user@mail.com";
console.log(email.indexOf("@")); // 4

// slice()

let str3 = "Hello, welcome to the world of JavaScript.";
console.log(str3.slice(7, 14)); // Output: welcome
console.log(str3.slice(0, 5)); // Output: Hello

let text = "JavaScript";
console.log(text.slice(0, 4)); // Output: Java

// replace()
let str4 = "Hello, welcome to the world of JavaScript.";
console.log(str4.replace("welcome", "goodbye")); // Output: Hello, goodby to the world of JavaScript.

// trim()
let str5 = "             Hello, welcome to the world of JavaScript.   ";  
console.log(str5.trim()); // Output: Hello, welcome to the world of JavaScript.

let emaill = "   user@mail.com        ";
console.log(emaill.trim()); // user@mail.com

// substring()
let nameee = "riya is a good girl";
console.log(nameee.substring(0, 7)); // riya

let nameeee = "riya is a good girl";
console.log(nameeee.substring(8, 10)); // is

let fruit = "Apple, Banana, Mango";
console.log(fruit.substring(7, 13)); // Banana

let fruit1 = "Apple, Banana, Mango";
console.log(fruit1.substring(7, 13)); // Banana, Mango

let fruit2 = "Apple, Banana, Mango";
console.log(fruit2.substring(7, 13)); // Banana

let fruit3 = "Apple, Banana, Mango";
console.log(fruit3.substring(7, 11)); // Banana, Mango

// charAt(index)

let str8 = "Hello, welcome to the world of JavaScript.";
console.log(str8.charAt(0)); // Output: H

let str9 = "Hello, welcome to the world of JavaScript.";
console.log(str9.charAt(7)); // Output: w

let str10 = "Hello, welcome to the world of JavaScript.";
console.log(str10.charAt(20)); // Output: o


// repeat()

let str11 = "SORRY FOR THE INCONVENIENCE 😂 ";
console.log(str11.repeat(10)); // Output: SORRY FOR THE INCONVENIENCE 😂 SORRY FOR THE INCONVENIENCE 😂

let frnds = "riya and tanvi are best friends,  ";
console.log(frnds.repeat(3)); // Output: riya and tanvi are best friends,  riya and tanvi are best friends,  riya and tanvi are best friends,  

// padStart()

let invoice = "25";
console.log(invoice.padStart(5, "6")); // 66625

// padEnd()

let invoice1 = "25";
console.log(invoice1.padEnd(5, "6")); // 25666


// search()
let emmaill = "user@gmail.com";
console.log(emmaill.search(/@/)); // 4

let word = "helloWorld";
console.log(word.search(/[A-Z]/)); // 5