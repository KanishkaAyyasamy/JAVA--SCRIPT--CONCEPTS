console.log("This is console message on JS");
console.error("This is error message");
console.warn("Warrning Message!");
console.info("Information Message!!");
console.debud("Debugging details");


//objects
const students=[
    {smane:"Sonu",Grade:"A"},
    {sname:"Harsha",Grade:"B"},
];

console.table(students);
console.group("group message");
console.log("message-1");
console.log("message-2");
console.groupEnd();








console.group("Group Logs");
console.log("Message-1");
console.log("Message-2");
console.groupEnd();

console.groupCollapsed("Collapsed Group");
console.log("Message Inside collapsed group");
console.groupEnd();

let isAdult = false;
console.assert(isAdult, "This person is not an adult!...");