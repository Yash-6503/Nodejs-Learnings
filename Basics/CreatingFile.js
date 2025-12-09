//Creating external files using code

//importing require module i.e filesystem
const fs = require('fs');

//creating file and writing content in file.
fs.writeFileSync("Hello.txt", "Hello Everyone!!! Welcome to Nodejs Learnings");
