const student = {
  name: 'Subham',
  age: 21,
  course: 'B.Tech',
  city: 'Bhopal'
};

const { name, ...otherDetails } = student;

console.log(name); 
console.log(otherDetails);  
