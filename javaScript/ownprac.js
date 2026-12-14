

function outer(){
    let count=0;
    return function(){
          count++;
          console.log(count);
          
    }
}
let counter=outer();
counter();
counter();


// function bmi(width, height){
//     return width /(height * height)
// }
// console.log(bmi(89,1.23).toFixed(2));



// function goodbye(name){
//     console.log("Goodbye "+ name);
    
// }

// function process(callback){
// callback("sadeeq")
// }

// process(goodbye)

// function pass() {
//     console.log("You are Passed");
// }

// function fail() {
//     console.log("You are Failed");
// }

// function checkMarks(marks,passCallback,failCallback){
//     if(marks > 50){
//         passCallback()
//     }
//     else{
//         failCallback()
//     }
// }
// checkMarks(15,pass,fail)
// checkMarks(75,pass,fail)

// function wellcome(name){
//     console.log("wellcome :"+name);
    
// }
// function goodbye(name){
//     console.log("goodbye :"+name);
    
// }
// function message(name,callback){
      
//     callback(name)
 
// }

// message("sadeeq ",wellcome)
// message("ahmad ",goodbye)


// function add(a,b){
//     return a+b;
// }
// function subtract(a,b){
//     return a-b;
// }

// function multiply(a,b){
//     return a*b;
// }

// function calculator(a,b,callback){
//     console.log( callback(a,b));
    
// }

// calculator(12,10,add);
// calculator(12,10,subtract);
// calculator(12,10,multiply);

// function discount(price) {
//     return price - (price * 10 / 100);
// }

// function noDiscount(price) {
//     return price;
// }

// function shopping(price, callback) {

//     if (price >= 5000) {
//         return callback(price);
//     }
//     else {
//         return callback(price);
//     }
// }

// console.log(shopping(6000, discount));
// console.log(shopping(3000, noDiscount));

// let username = prompt("Enter name");

// function welcome(name) {
//     document.write("Welcome " + name);
// }

// function login(name, callback) {

//     if (name === "") {
//         document.write("Please enter your name");
//     }
//     else {
//         callback(name);
//     }
// }

// login(username, welcome);

// function calculateDiscount(price) {
//     if (price >= 5000) {
//         let finalPrice = price - (price * 20 / 100);
//         return "Your 20% discount = " + finalPrice;
//     }
//     else if (price >= 3000) {
//         let finalPrice = price - (price * 10 / 100);
//         return "Your 10% discount = " + finalPrice;
//     }
//     else if (price >= 1000) {
//         let finalPrice = price - (price * 5 / 100);
//         return "Your 5% discount = " + finalPrice;
//     }
//     else {
//         return "No discount";
//     }
// }

// let result = calculateDiscount(5000);
// console.log(result);




// function discount(price){
         
//   return  price*10 /100
// }

// function shopping(callback,price){
//    let discoutnAmount=callback(price)
//    let finalprice=price-discoutnAmount
//    return finalprice
// }

// console.log(shopping(discount,3000));

//  let calculateTotal=(price,quantity)=>{
//        return price*quantity
// }

// console.log(calculateTotal(100,3))


// function addition(a,b){
//   return a+b
// }
// function calculator(callback,a,b){
//      return callback(a,b)
// }

// console.log(calculator(addition,10,20));



// iscount(price) — returns 15% discount.
// shopping(callback, price) — subtracts discount from original price.
// Display the final price.

//  function calculatrBonus(salary){
//  if(salary > 50000){
//   let result = salary*10 /100
//    return  result
//  }
//  else{
//       let result2=salary*5 /100
//       return result2
//  }

// }

// function finalsalary(callback,salary){
//   let bonus=callback(salary)
//   let resultBonus=bonus+salary;
//   return resultBonus;
// }

// console.log(finalsalary(calculatrBonus,40000));

// let a=100;
// let b=String(a);
// console.log(typeof(b))


// function  success(name){
//   return "Welcome Sadiq, Login Successful"
// }
// function error(){
//   return "Incorect password"
// }

// function checkLogin(username,password,successCallback,errorCallback){
//   if(username==="sadiq" && password==="12345"){
//     return successCallback()
//   }
// else{
//   return errorCallback()
// }
// }

// console.log(checkLogin("sadiq", "12345", success, error));
// console.log(checkLogin("sadiq", "1111", success, error));

function withdraw(balance, amount){
  if(amount > balance){
    return "Insufficient Balance"
  }
  else if(amount <=0){
    return "Invalid amount"
  }
  else{
    let sub=amount-balance
    return sub
  }
}

console.log(withdraw(5000, 2000));
console.log(withdraw(5000, 6000)); 
console.log(withdraw(5000, 0));    