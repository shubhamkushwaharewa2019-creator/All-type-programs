let numbers = [10, 20, 30, 40];
let sum = numbers.reduce(function(acc, num) {
  return acc + num;
}, 0);
console.log("the sum of array numbers is: ",sum); 