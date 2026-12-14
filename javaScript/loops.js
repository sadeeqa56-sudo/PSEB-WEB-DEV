// print even and odd number using for loop (1-20)

// for(i=1; i<20; i++){
//     if(i%2===0){
//         console.log(`Even num as  ${i}`)
//     }
// }
//                 --------------------------------------------------------------------------------------------------------------------------------

// in now use while loop and print odd number ?

//  let i=0;
// while (i<20) {
//     if(i%2===1){
//         console.log("odd :", i)
//     }
//     i++;
// }

// ---------------------------------------------------------------------------------------------------------------------------------------------------

// Print the multiplicationtable of 5 , for loop ?

// for(let i=1; i<15; i++){
//      console.log(` ${i} * 5 = ${5 * i}`);
     
// }

//  -------------------------------------------------------------------------------------------------------------------------------------------------

// Find the sum of number from 1 to 100 using loop ?

// let sum=0;
// for(i=1 ; i<=100; i++){
//     sum +=i
// }
// console.log("sum as :"+ sum+i)

//  -------------------------------------------------------------------------------------------------------------------------------------------------

// print all number between 1 to 50 divisble by 3 ?

// for(let i=1; i<50 ; i++){
//     if(i%3===0){
//         console.log(`${i} is completely divided by 3`);
        
//     }
// }

//  -------------------------------------------------------------------------------------------------------------------------------------------------

// Ask the use for a number and print wether each number from 1 is that number are even or odd ?

// let num=prompt("Give a number ")

// for(i=1; i<=num ;i++){
//     if(i%2===0){
//         console.log(`${i} is even`);
        
//     }
//     else{
//         console.log(`${i} is odd`);
//     }
// }

// ------------------------------------------------------------------------------------------------------------------------------------------------------
// Count how many number are divisible by 3 and 5 using for loop .
for (let i = 15; i <= 101; i += 15) {
    console.log(i);
}

// ------------------------------------------------------------------------------------------------------------------------------------------------------

// let num = Number(prompt("Enter a number"));
// for (let i=1; i<=10; i++){
//     console.log(`${i} * ${num} =${num * i }`)
// }

// ------------------------------------------------------------------------------------------------------------------------------------------------------
// count how many number of even and odd ?
const limit = 20;
const even = Math.floor(limit / 2);
const odd = limit - even;

console.log("the even number is:", even);
console.log("the odd number is:", odd);

// ------------------------------------------------------------------------------------------------------------------------------------------------------
// let largest=0;

// for(let i=1; i<=20; i++){
//    if(i>largest){
//      largest=i;
//    }
// }
// console.log("the largest number :", largest)

// ------------------------------------------------------------------------------------------------------------------------------------------------------
// let factorial =1;
// for(let i=1; i<=5; i++){
//     factorial *=i
// }
// console.log(factorial)

// ------------------------------------------------------------------------------------------------------------------------------------------------------
 
        //       *
        //      **
        //     ***
        //   *****

// const pyramidRows = [];
// const pyramidSize = 5;

// for (let i = 1; i <= pyramidSize; i++) {
//     const spaces = "&nbsp;".repeat(pyramidSize - i);
//     pyramidRows.push(`${spaces}${"*".repeat(i)}`);
// }

// document.write(pyramidRows.join("<br>"));

//-------------------------------------------------------------------------------------------------------------------------------------------------------
       
// ------------------------------------------------------------------------------------------------------------------------------
//        let num = prompt("Enter nay number:");
//       num = Number(num);

//     if (num > 0) {
//     console.log("Positive :");
//     }
//     else if (num < 0) {
//     console.log("Negative :");
//     }
// else {
//     console.log("Zero :");
// }

//------------------------------------------------------------------------------------------------------------------------------

// let num = +prompt("Enter nay number:");
// while(num%5===0){
//    console.log("The number is divisible by 5")
// break;
// }
// if(num%5 !==0){
//    console.log("the number is not divivsible by 5")
// }

//------------------------------------------------------------------------------------------------------------------------------

// function checkNumber(num) {
//     let odd = 0;
//     let even = 0;

//     for(let i = 1; i <= num; i++) {
//         if(i % 2 === 0) {
//             even++;
//         }
//         else {
//             odd++;
//         }
//     }

//     console.log("Even numbers:", even);
//     console.log("Odd numbers:", odd);
// }

// checkNumber(10);

// -------------------------------------------------------------------------------------------------------------------------------

let choices = ["rock", "paper", "scissors"];

while (true) {
    let input = prompt("Choose rock, paper, or scissors:");

    if (input === null) {
        document.write("Game cancelled.");
        break;
    }

    let playerChoice = input.trim().toLowerCase();

    if (!choices.includes(playerChoice)) {
        document.write("Invalid choice. Enter rock, paper, or scissors.");
        continue;
    }

    let computerChoice = choices[Math.floor(Math.random() * choices.length)];
    let result;

    if (playerChoice === computerChoice) {
        result = "It's a tie!";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        result = "You win!";
    } else {
        result = "Computer wins!";
    }

    document.write(
        `You chose ${playerChoice}. Computer chose ${computerChoice}.</p><p>${result}`
    );
    break;
}
