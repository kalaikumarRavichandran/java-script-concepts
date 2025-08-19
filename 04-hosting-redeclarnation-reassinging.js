/**
 * Why use or Avoid var?
 * var is considered less safe than let or const due
 * to its function scope and re-declaration ability.
 * 
 */

//Redeclaration and Re-assigning
var data;//declaration
data="info1";//assigning
var data;//Redeclaration
data="info2";//reassigning
console.log(data);


let a;//declaration
// let a;//redeclaration
a = 12;//assigning
a = 98;//reassigning
console.log(a);

const PI=3.14;
//const PI=3.14;

//Hoisting 
console.log(name1);
var name1;
console.log(name1);

let name2="Alan";
console.log(name2);

const PI1=3.14;

//Hoisting with Function
greet();
function greet(){
    console.log("Hello");
}

//Hoisting with Function Expressions
//sayHello(); // Uncaught TypeError: sayHello is not a function
var sayHello = function(){
    console.log("Function Expression");
}
sayHello();

//Real-Time Example for Hoisting
function processDate(){
    if(true){
        console.log(data);
        var data = "Data Loaded";
        console.log(data);
    }
}
processDate();

//Re-Declaration with Function Scope
function test(){
    var data1 = 25;
    var data1 = 35; //Allowed
    console.log(data1); //35
}
test();

//Re-Declaration in Different Scope
let num1 = 10;
{
    let num1 = 20;
    console.log(num1);
}
console.log(num1);//10

//Reassinging in array using const
const arr=[1,2,3];
arr[0] = 10;
console.log(arr);//[10,2,3]

//Reassinging properties in const Obejects 
const obj = {name: "Adam",age:23};
obj.age = 30;
console.log(obj);

//Reassinging in loops
let sum = 0;
for(i = 1; i<=5; i++){
    sum+=i; //reassign sum in each iteration
}
console.log(sum);//15


