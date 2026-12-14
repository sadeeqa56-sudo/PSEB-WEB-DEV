// function add(a,b){
// document.write(`The valur of a is : ${a} the value be is ${b} and the sum ${a+b}`)
// }
// add(12,13)

// function add()--> function declaration
// add (c)--> is parameter
// add(12)---> argument
//                        <-------------------------------->


// function sum(x,y=20){}
// default parameter





//                         <--------------------------------->

// Arrow function
// let add = (a, b) => {      // -----> function expression
//   return a + b;
// };


//                         <-------------------------------->

// TASK :-> add, sub, div, multiplication, made a function. apply arithmatic opertor. 
// 2: input from user , when we press add ,div,multi, call add,div,multi function.



let num1=+prompt("Enter the 1st  number  🔢 : ")
let operator=prompt("Enter any arithmtaic opertor :")
let num2=+prompt("Enter the 2nd number 🔢:")

function add(num1,num2){
  return num1+num2;
}

function subtract(num1,num2){
  return num1-num2;
}

function multiply(num1,num2){
 return num1*num2;
}

function division(num1,num2){
  return num1/num2;
}

if(num1.trim()===" " || num2.trim()===" "){
    document.write("You not give space , spaces or not allowed")
}
else if(isNaN(num1) || isNaN(num2)){
document.write("Enter number")
}

else if(operator==="$"){
    document.write("Don not allowed reserved word")
}
else if(operator===" "){
    document.write("space not allowed")
}
else{
    document.write("try")
}
switch(operator){
  case "+":
  document.write("addition :", add(num1,num2) , "✔️")
  break;

  case"-":
  document.write("subtraction : ", subtract(num1,num2) , "👋")
  break;

  case"*":
  document.write("multiplication :", multiply(num1,num2),"🤹‍♂️")
  break;

  case"/":
  document.write("Division :", subtract(num1,num2), "👺")
  break;  

    case "$":
        alert("Reserved Word! Space and $ Not Allowed");
        break;
  default:
    document.write("Wrong opertor" + "😫")
}




//                             <-------------------------------------->

// let ageInput = prompt("Enter Your Age");
// function checkLicense(age) {
//     if (age < 18) {
//         return "You Are NOT Allowed! Age are less than 18";
//     } else {
//         return "You Are Eligible For License!";
//     }
// }
// document.write(checkLicense(ageInput))


//                            <------------------callback function----------------------->

function myDisplay(some) {
  document.write("HEllo")
}

function add(a,b,myCallback) {
   let sum=a+b;
  myCallback= sum()
}
add(10,20,myDisplay)

let person={
  name:"Sadeeq",
  age:34,
  sayHello:function(){
    return ()=>this.name

  }
}

//                            <------------------HOF(high order function----------------------->

//    HOF oo function hota hai jo return kary ek function yia per accept kary ek function apne parameter mai .

function abcd(){
  return function(){
    console.log("This is HOF");
    
  };
}
abcd();

//                            <------------------Clousures----------------------->
// Ek function jho return kary ek awr function awr return honey wala function hamesha use karyga function ka quei be varibale 

function clousur(){
  let a=56
  return function(){
      console.log(a);
      
  }
}


//                           <------------------IIFE(immediatly invoked function expression(create a private varibles) ----------------------->

(function(){

})();