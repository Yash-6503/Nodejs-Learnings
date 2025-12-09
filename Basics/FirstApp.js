// First Nodejs App

//displaying message on console
console.log("Welcome to Nodejs Learnings!!!");

//add two numbers
console.log("\nAddtion of 10 + 20 : " + (10 + 20));

//function
console.log("\nSum of 50 + 50 : " + sum(50, 50));
function sum(a,b) {
    return a + b;
}

//taking input from user (console)
const readLine = require('readline');
const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('\nEnter number to find square : ', (num) => {
    console.log("Square of " + num + " is : " + (num * num));
    rl.close();
});



/* OUTPUT : 
Welcome to Nodejs Learnings!!!

Addtion of 10 + 20 : 30

Sum of 50 + 50 : 100

Enter number to find square : 5
Square of 5 is : 25
*/