// alert("This is me")
// document.writeln("sadeeq")

// alert("Welcome!");



// let result = confirm("Are you sure ?");


   let name="sadeeq";
   let age=23;
   let isStudent=true;

console.log("isStudent : "+isStudent);
console.log("age : "+age);
console.log("name : "+name);

let str="100";
let num=Number(str)
console.log(num);



let num1=Number(prompt("Enter number : "))
let num2=Number(prompt("Enter second number : "))

function add(a,b){
 return a+b
};

function subtract(a,b){
    return a-b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}

alert("Addition: " + add(num1, num2));
alert("Subtraction: " + subtract(num1, num2));
alert("Multiplication: " + multiply(num1, num2));
alert("Division: " + divide(num1, num2));


let value1 = prompt("Enter first value (true / false):") === "true";
let value2 = prompt("Enter second value (true / false):") === "true";


let andResult = value1 && value2;
let orResult = value1 || value2;
let notResult1 = !value1;
let notResult2 = !value2;


alert("AND (&&): " + andResult);
alert("OR (||): " + orResult);
alert("NOT (!) first value: " + notResult1);
alert("NOT (!) second value: " + notResult2);

console.log("AND:", andResult);
console.log("OR:", orResult);