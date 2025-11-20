
let numbers = { a: 10, b: 20 };

let ptr = numbers;

console.log("Number 1:", ptr.a); 
console.log("Number 2:", ptr.b); 

ptr.a = 30;
ptr.b = 40;

console.log("Updated Number 1:", numbers.a); 
console.log("Updated Number 2:", numbers.b);
