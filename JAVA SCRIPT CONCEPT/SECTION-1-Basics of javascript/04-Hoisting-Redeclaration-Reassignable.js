/**
 * Why Use or Avoid var?
 * var is considered less safe than let or const due to function scope and redeclaration ability...
 * 
 */
//Redeclaration and Re-assingning
var data;//declaration
data = "info1";//assigning
var data;//Redeclaration
data = "info2";//reassigning
console.log(data);

let a;//declaration
// let a; //redeclaration
a = 12;//assigning
a = 98;//reassigning
console.log(a);


const PI = 3.14;
//const PI = 3.14;


//Hoisting
console.log(name1);//undefined
var name1="kanish";
console.log(name1);


let name2 = "kan";
console.log(name2);

const PI1 = 3.14;

//Function scope and block scope
/**
 * Function scope:
 * Syntax:
 * function function_name()
 * {
 *         statement;
 * }
 * function_name();-->function call
 * 
 * 
 * Block Scope:
 * function function_name(){
 *      if(condition)
 *     {
 *          statement;--->block scope
 *      }
 *                          }
 */


//Hoisting with Function
greet();
function greet(){
        console.log("Hello!!!");

}


//Hoisting with Function Expresion
//sayHello(); // Uncaught TypeError: sayHello is not a function
var sayHello = function (){
    console.log("Function Expression");
}
sayHello();

//Real-Time Example for Hoisting
function processData(){
    if(true){
        console.log(data);//undefinrd
        var data = "Data Loaded";
        console.log(data);//Data Loaded
    }
}
processData();

//Re-Declaration with Function Scope
function test(){
    var data1 = 25;
    var data2 = 35; //Allowed
    console.log(data1); //35
}
test();

//Re-declaration in Different Scope
var num1 = 10;
{
    let num1 = 20;
    console.log(num1);//20
}
console.log(num1);//10

//Reassigning in array using const
const arr = [1,2,3];
arr[0] = 10;
console.log(arr); //[10,2,3]

//Reassigning properties in const objects
const obj = {name: "Kani" , age:18};
obj.age = 30;
console.log(obj);

//Reassinging in loops
let sum = 0;
for(i = 1; i<=5; i++){
    sum+=i; //reassign sum in each iteration
}
console.log(sum);

