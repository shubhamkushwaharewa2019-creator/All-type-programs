let numbers = [2, 5, 8, 11, 14];

let even = numbers.filter(function(num) {
  return num % 2 === 0;
});
console.log(numbers); 
console.log("even number is: ",even);

let odd = numbers.filter(function(num){
    return num % 2!==0;
});
console.log(numbers);
console.log("odd number is: ",odd);
