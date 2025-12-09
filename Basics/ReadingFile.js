//reading external file.

//importing module to read file
const fs = require('fs');

//using file system module reading file and converting it as per utf-8 
const data = fs.readFileSync("Hello.txt", "utf-8");

//printing content of file
console.log(data);