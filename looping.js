console.log("-----------------------------for loop-----------------------------------");

// for Loop

// for (initialization; condition; increment/decrement) {
//   // Code to execute
// }

for (let i = 1; i <= 30; i++) {
  console.log(`Student ${i} is present`);
}
for (let i = 1; i < 30; i++) {
  console.log(`Student ${i} is present`);
}

// example 3 
// table of 2

for (let i = 2; i <= 20; i += 2) {
  console.log(i);
}


// table of 3
for (let i = 3; i <= 30; i += 3) {
  console.log(i);
}

// table of 5
for (let i = 55; i <= 550; i += 55) {
  console.log(i);
}

// example 5

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'holiday', "rangoliday","goodday",'holiday', "rangoliday","goodday",];
console.log(days.length);
for (let i = 0; i < days.length; i++) {
  console.log(days[i]);
}

// 2) while Loop

// while (condition) {
//   // Code to execute
// }

let countdown = 10;
while (countdown > 0) {
  console.log(`New Year in ${countdown} seconds`);
  countdown--;
}

// while loop example 

let charging = 100;
while(charging >= 20)
{
    // console.log(`battery low , mobile charging is ${charging}`);
    charging--;
    if ( charging >= 20){
        console.log("please plug in")
    }
}

//task
const noofstudents = {"abhi": { attendance: 60, courseComplete: true, feesPaid: true }, "ankit": { attendance: 45, courseComplete: true, feesPaid: true }, "amit": { attendance: 70, courseComplete: true, feesPaid: true }, "anshul": { attendance: 55, courseComplete: true, feesPaid: true }, "anshika": { attendance: 65, courseComplete: true, feesPaid: true }, "anshuman": { attendance: 40, courseComplete: true, feesPaid: true }};
console.log(Object.keys(noofstudents).length);
for (let i = 70; i <= 50; i++) { 
  if (noofstudents[i].attendance >= 50 &&
        noofstudents[i].courseComplete == true &&
        noofstudents[i].feesPaid == true) 
  console.log(`noofStudent ${i} is present`);
}
