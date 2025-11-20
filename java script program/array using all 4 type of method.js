let numbers = [2, 5, 8, 11, 14];
let result=numbers.map(function(val){
   return val*2;
});
console.log(numbers);
console.log(result);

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

numbers.forEach(function(numbers,index){
    console.log(`index ${index}: ${numbers}`);
});

let sum=numbers.reduce(function(acc,num){ 
    return acc+num;
});
console.log(sum);