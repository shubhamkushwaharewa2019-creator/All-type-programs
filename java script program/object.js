
let student = {   //using object
  name: "Subham",
  age: 20,
  course: "B.Tech",
  marks: 85
};
student.age=23;
student.phone=7489914177;
console.log(student.age);
console.log(student.phone);
console.log(student)
console.log(student["age"]);
console.log(Object.freeze(student));
student.age=50;
console.log(student.age);
console.log(Object.keys(student));

console.log(Object.values(student));

