const fruits = ['apple', 'banana', 'mango', 'orange','papaya','grapes'];

const [first, second , ...restFruits] = fruits;

console.log(first);       
console.log(second);      
console.log(restFruits);  
console.log(fruits);