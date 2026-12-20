//looping test 


const students = [{ name: "Rahul", attendance: 85, feesPaid: true },  
    { name: "Priya", attendance: 65, feesPaid: true },    
    { name: "Aman", attendance: 75, feesPaid: false },   
    { name: "Neha", attendance: 90, feesPaid: true },    
    { name: "Rohit", attendance: 70, feesPaid: false }];

    for (let i = 0; i < students.length; i++) {
        const student = students[i];
        if (student.attendance >= 75 && student.feesPaid) {
            console.log(`${student.name}: Eligible for certificate`);
        } else {
            console.log(`${student.name}: Not eligible for certificate`);
        } 
    }


    // task2
    