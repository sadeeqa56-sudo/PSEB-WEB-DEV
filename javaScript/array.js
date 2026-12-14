// Write a function that takes an array of numbers and counts:
// 1. How many numbers are even?
// 2. How many numbers are odd?
// 3. How many numbers are positive?
// Use a for loop and if-else conditions.

function countNumber(number){
  let even=0;
  let odd=0;
  let positive=0;
  for(let i=0; i<number.length; i++){
     if(number[i]%2===0){
      even+=1;
     }
     else if(number[i]%2 !==0){
      odd+=1;
     }
     if(number[i]>0){
      positive+=1
     }
  }
  return {
    even:even,
    odd:odd,
    positive:positive
  }
}
let result=countNumber([1,20,33,44,57,90,87])
console.log(result);
