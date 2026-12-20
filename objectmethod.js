// object|

// let variableName = {
//     key1 : "value1",
//     key2 : "value2",
//     key3 : "value3"
// };

// object methods

let person = {
  firstName: "Payal",
  lastName: "Porwal",
  age: 25,
  address: {
    street: "123 Main St",
    houseNo: 45,
    pinCode: 452001,
    city: "Indore",
    state: "Madhya Pradesh",
    country: "India",
  },
  phoneNumbers: ["123-456-7890", "987-654-3210"],
  enrollmentnumber: "1234567890",
  qualification: {
    school: "ABC School",
    graduation_collage: "XYZ College",
    masters_collage: "LMN University",
  },
  skills: ["JavaScript", "HTML", "CSS", "React"],
  hobbies: ["Reading", "Traveling", "Cooking"],
  result: {
    subjects: {
      math: 90,
      science: 85,
    },
    total_score: 175,
  },
};


console.log(person);
console.log(person.firstName); // Output: Payal
console.log(person.lastName); // Output: Porwal
console.log(person.age); // Output: 25
console.log(person.address); // Output: { street: "123 Main St", houseNo: 45, pinCode: 452001, city: "Indore", state: "Madhya Pradesh", country: "India" }
console.log(person.address.city); // Output: Indore
console.log(person.phoneNumbers[0]); // Output: 123-456-7890
console.log(person.qualification.graduation_collage); // Output: XYZ College
console.log(person.result.total_score); // Output: 175


console.log("---------------------2. Adding, Updating, and Deleting Properties---------------------");
// 2. Adding, Updating, and Deleting Properties

// Object.assign(target, source)
let obj1 = { a: 1, b: 2, c: 4 };
let obj2 = { c: 3, d: 4, e: 5 };

Object.assign(obj1, obj2);
console.log(obj1); // Output: { a: 1, b: 2, c: 3, d: 4, e: 5 }


// Object.defineProperty(obj, prop, descriptor)

let car = {};
Object.defineProperty(car, "brand", {
  value: "Toyota",
  writable: true, // Cannot be modified
  enumerable: true // Can be enumerated
});

// let car = {
//     brand: "Toyota",
// };

// what is enumerated


console.log(car.brand); // Output: Toyota
car.brand = "Honda"; // No effect
console.log(car.brand); // Output: Toyota

car.brand = "bmw"; // Modifying the property

console.log(car.brand);



// delete obj.property - Removes a property from an object
let user = { name: "John", age: 30 };
delete user.age;

console.log(user); // Output: { name: "John" }


// 3. Retrieving Object Properties and Keys

// Object.keys(obj) - Returns an array of keys

let person1 = { name: "Alice", age: 25, city: "New York" , country: "USA", skills: ["JavaScript", "HTML", "CSS"]        };
let keys = Object.keys(person1);
console.log(keys); // Output: ["name", "age", "city", "country"]

// Object.values(obj) - Returns an array of values
let values = Object.values(person1);
console.log(values); // Output: ["Alice", 25, "New York", "USA"]

// Object.entries(obj) - Returns an array of key-value pairs
let entries = Object.entries(person1);
console.log(entries); // Output: [["name", "Alice"], ["age", 25], ["city", "New York"], ["country", "USA"]]



// 4. Checking Object Properties

// obj.hasOwnProperty(prop) - Checks if an object has a specific property
let person2 = { name: "Bob", age: 30 };
console.log(person2.hasOwnProperty("name")); // Output: true
console.log(person2.hasOwnProperty("gender")); // Output: false

// in operator - Checks if a property exists
console.log("name" in person2); // Output: true



// 5. Merging and Cloning Objects

// Object.assign() - Clones an object
let original = { a: 1, b: 2 };
let clone = Object.assign({}, original);

console.log(clone); // Output: { a: 1, b: 2 }


// 6. Freezing and Sealing Objects

// Object.freeze(obj) - Prevents modifications to an object
let frozenObj = { name: "Charlie", age: 35 };
frozenObj.name = "lata"; // No effect
console.log(frozenObj.name); // Output: Charlie
Object.freeze(frozenObj);
frozenObj.name = "muzammil"; // No effect
// frozenObj.age = 40; // No effect
console.log(frozenObj.age); // Output: 35


// Object.seal(obj) - Prevents adding or deleting properties but allows modifications

let sealedObj = { name: "David", age: 40 };
Object.seal(sealedObj);
sealedObj.name = "khushboo"; // Allowed
// sealedObj.gender = "Male"; // Not allowed
// delete sealedObj.age; // Not allowed

console.log(sealedObj.name); // Output: khushboo

sealedObj.dob = "25 aug 2000"; 
sealedObj.address = "123 Main St indore"; // Allowed

console.log(sealedObj); // Output: { name: "khushboo", age: 40, dob: "25 aug 2000", address: "123 Main St indore  " }